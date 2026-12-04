import Stripe from "stripe";

import { env } from "./env";

/**
 * Cliente do Stripe para o servidor. Sem `apiVersion`, usa a versão fixada
 * pelo SDK instalado: atualizar o pacote é o que muda a versão da API.
 */
export const stripe = new Stripe(env.STRIPE_SECRET_KEY, {
  appInfo: { name: "Resumate", url: env.NEXT_PUBLIC_SITE_URL },
});
