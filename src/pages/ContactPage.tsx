import { CalendarClock, Mail, MapPin, Phone, Shield } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { CONTACT_CONFIG, SITE_CONFIG } from '../config/siteConfig';
import { AREA_OF_INTEREST_OPTIONS } from '../data/services';
import { usePageMeta } from '../hooks/usePageMeta';
import { ContactForm } from '../components/contact/ContactForm';
import { Button } from '../components/ui/Button';
import { GeometricWaveBg } from '../components/ui/GeometricWaveBg';

export function ContactPage() {
  usePageMeta(
    'Contact Us',
    'Share a brief overview of your business objectives or challenges with Prime Pitch Consulting. All enquiries are handled with professional discretion.'
  );

  const [searchParams] = useSearchParams();
  const interestParam = searchParams.get('interest') ?? '';
  const defaultAreaOfInterest = AREA_OF_INTEREST_OPTIONS.includes(interestParam)
    ? interestParam
    : '';

  return (
    <>
      {/* Distinctive Editorial Navy Header */}
      <section className="bg-architectural-grid relative overflow-hidden bg-[#101D35] py-20 text-white lg:py-28">
        <GeometricWaveBg variant="dark" position="full" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#C5A36A]" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#C5A36A] uppercase">
                Contact Us
              </span>
            </div>
            <h1 className="text-4xl leading-[1.1] font-medium text-white sm:text-5xl lg:text-[56px]">
              Let&apos;s Start with the Right Conversation.
            </h1>
            <p className="mt-6 text-base leading-relaxed font-light text-[#D9D9D9] sm:text-lg">
              Whether you are exploring a funding opportunity, planning a technology
              transformation, strengthening your organisation or developing an infrastructure
              project, we welcome the opportunity to understand your requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="bg-[#F5F4F0] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left: Contact Form */}
            <div className="border border-[#101D35]/15 bg-white p-8 sm:p-11 lg:col-span-8">
              <div className="mb-9 border-b border-[#101D35]/15 pb-6">
                <h2 className="text-3xl font-medium text-[#101D35]">
                  Tell Us About Your Business Requirement
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#101D35]/75 sm:text-base">
                  Share a brief overview of your objectives or challenges. Our team will review
                  your enquiry and determine the appropriate next steps.
                </p>
              </div>

              <ContactForm defaultAreaOfInterest={defaultAreaOfInterest} />
            </div>

            {/* Right: Configurable Consultation & Contact Details */}
            <aside className="space-y-6 lg:col-span-4">
              {/* Executive Consultation Booking Box */}
              <div
                id="consultation-booking-info"
                className="border-t-4 border-[#C5A36A] bg-[#101D35] p-8 text-white"
              >
                <div className="flex items-center gap-3">
                  <CalendarClock className="h-5 w-5 text-[#C5A36A]" aria-hidden="true" />
                  <h3 className="font-[var(--font-heading)] text-xl font-medium">
                    Executive Consultation
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#D9D9D9]">
                  Begin a focused conversation about your strategic priorities, capital
                  requirements or operational roadmap.
                </p>

                {CONTACT_CONFIG.consultationBookingUrl ? (
                  <div className="mt-6">
                    <Button
                      href={CONTACT_CONFIG.consultationBookingUrl}
                      variant="primary"
                      size="md"
                      fullWidth
                    >
                      Schedule an Executive Consultation
                    </Button>
                  </div>
                ) : (
                  <div className="mt-5 border border-[#C5A36A]/30 bg-white/5 p-4 text-xs leading-relaxed text-[#C5A36A]">
                    Direct consultation scheduling link is pending client approval
                    (VITE_CONSULTATION_BOOKING_URL). Please submit your requirement using the
                    enquiry form and our team will coordinate a suitable time.
                  </div>
                )}
              </div>

              {/* Official Contact Information (Configurable) */}
              <div className="border border-[#101D35]/15 bg-white p-8">
                <h3 className="font-[var(--font-body)] text-[11px] font-semibold tracking-[0.22em] text-[#203D65] uppercase">
                  Official Contact Details
                </h3>

                <dl className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A36A]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold tracking-[0.1em] text-[#101D35] uppercase">
                        Business Email
                      </dt>
                      <dd className="mt-1 text-[#101D35]/80">
                        {CONTACT_CONFIG.email ? (
                          <a
                            href={`mailto:${CONTACT_CONFIG.email}`}
                            className="hover:text-[#C5A36A]"
                          >
                            {CONTACT_CONFIG.email}
                          </a>
                        ) : (
                          <span className="text-xs text-[#203D65]">
                            Pending official confirmation
                          </span>
                        )}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A36A]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold tracking-[0.1em] text-[#101D35] uppercase">
                        Official Phone
                      </dt>
                      <dd className="mt-1 text-[#101D35]/80">
                        {CONTACT_CONFIG.phone ? (
                          CONTACT_CONFIG.phone
                        ) : (
                          <span className="text-xs text-[#203D65]">
                            Pending official confirmation
                          </span>
                        )}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A36A]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold tracking-[0.1em] text-[#101D35] uppercase">
                        Office Address
                      </dt>
                      <dd className="mt-1 text-[#101D35]/80">
                        {CONTACT_CONFIG.officeAddress ? (
                          CONTACT_CONFIG.officeAddress
                        ) : (
                          <span className="text-xs text-[#203D65]">
                            Pending official confirmation
                          </span>
                        )}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              {/* Confidentiality Assurance */}
              <div className="border-l-4 border-[#203D65] bg-white p-6">
                <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] text-[#101D35] uppercase">
                  <Shield className="h-4 w-4 text-[#203D65]" aria-hidden="true" />
                  <span>Confidentiality</span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#101D35]/80">
                  {SITE_CONFIG.confidentialityStatement}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
