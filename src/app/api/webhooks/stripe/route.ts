import { env } from "@/shared/lib/env";
import { stripe } from "@/shared/lib/stripe";
import { addPurchasedCredits } from "@/shared/utils/add-purchased-credits";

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

  if (paid) await addPurchasedCredits(event.data.object);

  return Response.json({ received: true });
};
