import { usePageMeta } from '../hooks/usePageMeta';

export function TermsOfUsePage() {
  usePageMeta('Terms of Use', 'Terms of Use for the Prime Pitch Consulting website.');

  return (
    <>
      <section className="bg-[#202735] py-20 text-white">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#FF5C07] uppercase">
            Legal & Governance
          </p>
          <h1 className="mt-3 font-display text-4xl font-medium text-white sm:text-5xl">
            Terms of Use
          </h1>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-4xl space-y-8 px-6 text-sm leading-relaxed text-[#202735]/80 sm:text-base lg:px-8">
          <div>
            <h2 className="font-heading text-xl font-semibold text-[#202735]">
              1. Informational Purpose
            </h2>
            <p className="mt-3">
              The content provided on the Prime Pitch Consulting website is for general
              informational purposes only and does not constitute binding financial, legal,
              technical or investment advice.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-xl font-semibold text-[#202735]">
              2. Intellectual Property
            </h2>
            <p className="mt-3">
              All brand names, copy, visual layouts and materials published on this website belong
              to Prime Pitch Consulting and may not be reproduced without prior written consent.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-xl font-semibold text-[#202735]">
              3. Client Engagements
            </h2>
            <p className="mt-3">
              Formal consulting engagements are governed solely by mutually executed engagement
              letters and confidentiality agreements.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
