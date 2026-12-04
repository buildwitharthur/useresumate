import { eq } from "drizzle-orm";
import { z } from "zod";

import { plans } from "@/shared/constants/credit-plans";
import type { CurrentUser } from "@/shared/data-access/get-current-user";
import { db } from "@/shared/db";
import { users } from "@/shared/db/schema";
import { getOrThrowSession } from "@/shared/guards/get-or-throw-session";
import { env } from "@/shared/lib/env";
import { stripe } from "@/shared/lib/stripe";

const checkoutSchema = z.object({
  credits: z.number().int().positive(),
});

const RETURN_URL = `${env.NEXT_PUBLIC_SITE_URL}/dashboard/resumes`;

/** Cria o checkout de um pacote de créditos e devolve a URL de pagamento. */
export const POST = async (request: Request) => {
  const user = await getOrThrowSession().catch(() => null);
  if (!user) {
    return Response.json(
      { error: "Faça login para continuar." },
      { status: 401 },
    );
  }

  const body = checkoutSchema.safeParse(await request.json().catch(() => null));
  const plan = body.success
    ? plans.find(({ credits }) => credits === body.data.credits)
    : undefined;
  if (!plan) {
    return Response.json({ error: "Pacote inválido." }, { status: 400 });
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    customer: await ensureCustomerId(user),
    locale: "pt-BR",
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "brl",
          unit_amount: plan.price,
          product_data: { name: `${plan.credits} crédito(s)` },
        },
      },
    ],
    // Lido pelo webhook para creditar o usuário.
    metadata: { userId: user.id, credits: String(plan.credits) },
    success_url: RETURN_URL,
    cancel_url: RETURN_URL,
  });

  return Response.json({ url: session.url });
};

/** Id do cliente no Stripe; cria e salva na primeira compra. */
const ensureCustomerId = async (user: CurrentUser) => {
  const [row] = await db
    .select({ customerId: users.stripeCustomerId })
    .from(users)
    .where(eq(users.id, user.id));
  if (row?.customerId) return row.customerId;

  const customer = await stripe.customers.create(
    {
      email: user.email ?? undefined,
      name: user.name ?? undefined,
      metadata: { userId: user.id },
    },
    { idempotencyKey: `customer-${user.id}` },
  );

  await db
    .update(users)
    .set({ stripeCustomerId: customer.id })
    .where(eq(users.id, user.id));

  return customer.id;
};
