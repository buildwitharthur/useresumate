"use client";

import type { ReactElement } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui/dialog";
import { PLANS } from "@/shared/constants/credit-plans";
import { cn } from "@/shared/lib/cn";
import { formatPrice } from "@/shared/utils/format-price";
import { getPricePerCredit } from "@/shared/utils/get-price-per-credit";

type BuyCreditsDialogProps = {
  /** Elemento que abre o dialog (botão ou link). */
  trigger: ReactElement;
};

export const BuyCreditsDialog = ({ trigger }: BuyCreditsDialogProps) => {
  const handleBuy = (_plan: Plan) => {
    // TODO: iniciar o pagamento (Pix ou cartão) do pacote escolhido.
  };

  return (
    <Dialog>
      <DialogTrigger render={trigger} />

      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">
            Comprar créditos
          </DialogTitle>
          <DialogDescription>
            Cada crédito gera um PDF. Os créditos não expiram.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-2">
          {PLANS.map((plan) => (
            <PlanButton
              key={plan.credits}
              plan={plan}
              onClick={() => handleBuy(plan)}
            />
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};

type PlanButtonProps = {
  plan: Plan;
  onClick: () => void;
};

const PlanButton = ({ plan, onClick }: PlanButtonProps) => {
  const { credits, price, recommended } = plan;
  const label = credits === 1 ? "1 crédito" : `${credits} créditos`;
  const detail =
    credits === 1
      ? "1 currículo"
      : `${formatPrice(getPricePerCredit(plan))} por currículo`;

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex items-center justify-between gap-4 rounded-lg border px-4 py-3 text-left outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50",
        recommended
          ? "border-primary bg-accent/40 hover:bg-accent/70"
          : "hover:bg-muted",
      )}
    >
      <span className="min-w-0">
        <span className="flex items-center gap-2 font-medium">
          {label}
          {recommended && (
            <span className="rounded-full bg-primary px-2 py-0.5 text-[0.7rem] font-medium text-primary-foreground">
              Recomendado
            </span>
          )}
        </span>
        <span className="block text-xs text-muted-foreground">{detail}</span>
      </span>
      <span className="font-heading text-lg font-semibold tabular-nums">
        {formatPrice(price)}
      </span>
    </button>
  );
};
