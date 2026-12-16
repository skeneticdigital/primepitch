import { ArrowRight } from 'lucide-react';
import { Button } from './Button';
import { GeometricWaveBg } from './GeometricWaveBg';

interface CtaSectionProps {
  eyebrow?: string;
  heading: string;
  description: string;
  ctaLabel: string;
  ctaTo?: string;
  ctaHref?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export function CtaSection({
  eyebrow = 'Begin the Conversation',
  heading,
  description,
  ctaLabel,
  ctaTo = '/contact',
  ctaHref,
  secondaryLabel,
  secondaryTo,
}: CtaSectionProps) {
  return (
    <section className="bg-architectural-grid relative overflow-hidden border-t border-[#FF5C07]/25 bg-[#5366A8] py-20 text-white lg:py-24">
      <GeometricWaveBg variant="dark" position="full" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#FF5C07]" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#FF5C07] uppercase">
                {eyebrow}
              </span>
            </div>
            <h2 className="font-display text-3xl leading-[1.15] font-medium text-white sm:text-4xl lg:text-[44px]">
              {heading}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-[17px]">
              {description}
            </p>
          </div>
          <div className="flex flex-col gap-3.5 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
            {ctaHref ? (
              <Button href={ctaHref} variant="primary" size="lg" className="w-full sm:w-auto">
                <span>{ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button to={ctaTo} variant="primary" size="lg" className="w-full sm:w-auto">
                <span>{ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            )}
            {secondaryLabel && secondaryTo && (
              <Button
                to={secondaryTo}
                variant="outline-light"
                size="lg"
                className="w-full sm:w-auto"
              >
                {secondaryLabel}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
