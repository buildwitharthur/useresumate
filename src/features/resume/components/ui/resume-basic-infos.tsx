"use client";

import { UserRound } from "lucide-react";
import type { ComponentProps } from "react";

import { InputField } from "@/shared/components/fields/input-field";
import { cn } from "@/shared/lib/cn";

import { SectionTitle } from "./section-title";

type Field = {
  name: keyof ResumeData["info"];
  label: string;
  /** Ocupa as duas colunas quando o editor está largo. */
  wide?: boolean;
} & Pick<ComponentProps<"input">, "type" | "placeholder" | "autoComplete">;

const fields: Field[] = [
  {
    name: "fullName",
    label: "Nome completo",
    placeholder: "Ex.: Maria Oliveira",
    autoComplete: "name",
    wide: true,
  },
  {
    name: "headline",
    label: "Título profissional",
    placeholder: "Ex.: Desenvolvedor Front-end",
    wide: true,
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
    name: "address",
    label: "Endereço",
    placeholder: "Ex.: São Paulo, SP",
    wide: true,
  },
];

export const ResumeBasicInfos = () => {
  return (
    <section aria-labelledby="basic-infos-title" className="@container">
      <SectionTitle
        id="basic-infos-title"
        title="Informações básicas"
        icon={UserRound}
      />

      <div className="mt-4 grid gap-4 @md:grid-cols-2">
        {fields.map(({ name, wide, ...inputProps }) => (
          <InputField<ResumeData>
            key={name}
            name={`info.${name}`}
            className={cn(wide && "@md:col-span-2")}
            {...inputProps}
          />
        ))}
      </div>
    </section>
  );
};
