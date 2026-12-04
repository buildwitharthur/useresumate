import { FAQ } from "@/features/landing/constants/faq";

import { AtsReader } from "../ui/ats-reader";
import { Faq } from "../ui/faq";
import { FinalCta } from "../ui/final-cta";
import { Hero } from "../ui/hero";
import { HowItWorks } from "../ui/how-it-works";
import { LandingFooter } from "../ui/landing-footer";
import { LandingHeader } from "../ui/landing-header";
import { Pricing } from "../ui/pricing";
import { PromiseStrip } from "../ui/promise-strip";
import { SingleModel } from "../ui/single-model";
import { StickyCta } from "../ui/sticky-cta";

/** FAQ em schema.org para aparecer nos resultados do Google e em respostas de IA. */
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

const LandingPage = () => {
  return (
    <>
      <LandingHeader />
      <main>
        <Hero />
        <PromiseStrip />
        <AtsReader />
        <SingleModel />
        <HowItWorks />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <LandingFooter />
      <StickyCta />
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON estático gerado no servidor
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
};

export default LandingPage;
