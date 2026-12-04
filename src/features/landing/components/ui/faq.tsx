import { ChevronDown } from "lucide-react";

import { FAQ } from "@/features/landing/constants/faq";

export const Faq = () => (
  <section
    id="duvidas"
    aria-labelledby="duvidas-title"
    className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-20 sm:px-8 md:grid-cols-[1fr_1.6fr] md:gap-16 md:py-28"
  >
    <h2
      id="duvidas-title"
      className="font-heading text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl"
    >
      Dúvidas frequentes
    </h2>

    <div className="divide-y border-y">
      {FAQ.map(({ question, answer }) => (
        <details key={question} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-sm py-5 font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
            {question}
            <ChevronDown
              aria-hidden
              className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
            />
          </summary>
          <p className="pb-5 leading-relaxed text-pretty text-muted-foreground">
            {answer}
          </p>
        </details>
      ))}
    </div>
  </section>
);
