"use client";

import { UserRound } from "lucide-react";
import type { ComponentProps } from "react";

import { InputField } from "@/shared/components/fields/input-field";
import { cn } from "@/shared/lib/cn";

import { SectionTitle } from "./section-title";

type Field = {
  name: keyof ResumeData["info"];
  label: string;
  /** Ocupa as duas colunas. */
  wide?: boolean;
} & Pick<ComponentProps<"input">, "type" | "placeholder" | "autoComplete">;

// Organizados em pares: cada linha agrupa campos relacionados.
const fields: Field[] = [
  {
    name: "fullName",
    label: "Nome completo",
    placeholder: "Ex.: Maria Oliveira",
    autoComplete: "name",
  },
  {
    name: "headline",
    label: "Título profissional",
    placeholder: "Ex.: Dev Front-end",
  },
  {
    name: "email",
    label: "E-mail",
    type: "email",
    placeholder: "Ex.: maria@email.com",
    autoComplete: "email",
  },
  {
    name: "phone",
    label: "Telefone",
    type: "tel",
    placeholder: "Ex.: (11) 98765-4321",
    autoComplete: "tel",
  },
  {
    name: "linkedin",
    label: "LinkedIn",
    placeholder: "linkedin.com/in/maria",
    autoComplete: "url",
  },
  {
    name: "portfolio",
    label: "Portfólio",
    placeholder: "Ex.: maria.dev",
    autoComplete: "url",
  },
  {
    name: "address",
    label: "Endereço",
    placeholder: "Ex.: São Paulo, SP",
    autoComplete: "address-level2",
    wide: true,
  },
];

export const ResumeBasicInfos = () => {
  return (
    <section aria-labelledby="basic-infos-title">
      <SectionTitle
        id="basic-infos-title"
        title="Informações básicas"
        icon={UserRound}
      />

      <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-4">
        {fields.map(({ name, wide, ...inputProps }) => (
          <InputField<ResumeData>
            key={name}
            name={`info.${name}`}
            className={cn("min-w-0", wide && "col-span-2")}
            {...inputProps}
          />
        ))}
      </div>
    </section>
  );
};
