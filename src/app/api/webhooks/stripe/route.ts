import { eq, sql } from "drizzle-orm";
import type Stripe from "stripe";

import { db } from "@/shared/db";
import { creditPurchases, users } from "@/shared/db/schema";
import { env } from "@/shared/lib/env";
import { stripe } from "@/shared/lib/stripe";

/** Credita o usuário quando o pagamento do checkout é confirmado. */
export const POST = async (request: Request) => {
  const event = await stripe.webhooks
    .constructEventAsync(
      await request.text(),
      request.headers.get("stripe-signature") ?? "",
      env.STRIPE_WEBHOOK_SECRET,
    )
    .catch(() => null);

  if (!event) {
    return Response.json({ error: "Assinatura inválida." }, { status: 400 });
  }

  // Cartão confirma na hora; Pix confirma depois.
  const paid =
    (event.type === "checkout.session.completed" ||
      event.type === "checkout.session.async_payment_succeeded") &&
    event.data.object.payment_status === "paid";

  if (paid) await addCredits(event.data.object);

  return Response.json({ received: true });
};

/** Registra a compra e soma os créditos. Evento repetido não credita de novo. */
const addCredits = async ({
  id,
  metadata,
  amount_total,
}: Stripe.Checkout.Session): Promise<void> => {
  const userId = metadata?.userId;
  const credits = Number(metadata?.credits);
  if (!userId || !credits) return;

  await db.transaction(async (tx) => {
    const [purchase] = await tx
      .insert(creditPurchases)
      .values({
        userId,
        credits,
        stripeSessionId: id,
        amount: amount_total ?? 0,
      })
      .onConflictDoNothing()
      .returning();

    if (!purchase) return;

    await tx
      .update(users)
      .set({ credits: sql`${users.credits} + ${credits}` })
      .where(eq(users.id, userId));
  });
};
