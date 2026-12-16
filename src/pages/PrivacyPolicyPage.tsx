import { usePageMeta } from '../hooks/usePageMeta';

export function PrivacyPolicyPage() {
  usePageMeta(
    'Privacy Policy',
    'Privacy Policy and confidentiality standards for Prime Pitch Consulting.'
  );

  return (
    <>
      <section className="bg-[#202735] py-20 text-white">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#FF5C07] uppercase">
            Legal & Governance
          </p>
          <h1 className="mt-3 font-display text-4xl font-medium text-white sm:text-5xl">
            Privacy Policy
          </h1>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-4xl space-y-8 px-6 text-sm leading-relaxed text-[#202735]/80 sm:text-base lg:px-8">
          <div>
            <h2 className="font-heading text-xl font-semibold text-[#202735]">
              1. Commitment to Confidentiality
            </h2>
            <p className="mt-3">
              Prime Pitch Consulting respects your privacy and handles all business enquiries and
              personal contact details with professional discretion. Information submitted through
              our Contact Us form is used solely to review your enquiry and determine appropriate
              next steps.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-xl font-semibold text-[#202735]">
              2. Information Collected
            </h2>
            <p className="mt-3">
              When you submit an enquiry, we collect only the details you voluntarily provide:
              full name, business email, contact number, company or organisation name, designation,
              area of interest and description of requirement.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-xl font-semibold text-[#202735]">
              3. Use & Protection of Information
            </h2>
            <p className="mt-3">
              We do not sell, rent or trade your contact information to third parties. Submitted
              information is accessed only by authorised personnel for responding to your request.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
