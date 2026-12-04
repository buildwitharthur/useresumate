import { z } from "zod";

import { PLANS } from "@/shared/constants/credit-plans";
import { getOrThrowSession } from "@/shared/guards/get-or-throw-session";
import { env } from "@/shared/lib/env";
import { stripe } from "@/shared/lib/stripe";
import { ensureStripeCustomerId } from "@/shared/utils/ensure-stripe-customer-id";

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
    ? PLANS.find(({ credits }) => credits === body.data.credits)
    : undefined;
  if (!plan) {
    return Response.json({ error: "Pacote inválido." }, { status: 400 });
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    customer: await ensureStripeCustomerId(user),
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
