interface BrandMarkProps {
  variant?: 'light' | 'dark';
  showDescriptor?: boolean;
}

export function BrandMark({ variant = 'light', showDescriptor = false }: BrandMarkProps) {
  const isLightText = variant === 'light';

  return (
    <div className="flex items-center gap-3">
      <div
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center border ${
          isLightText
            ? 'border-[#C5A36A]/45 bg-[#101D35]'
            : 'border-[#101D35] bg-[#101D35]'
        }`}
        aria-hidden="true"
      >
        <span className="font-display text-lg font-semibold tracking-wider text-white">PP</span>
        <span className="absolute right-0 bottom-0 h-2 w-2 bg-[#C5A36A]" />
      </div>
      <div className="flex flex-col">
        <span
          className={`font-heading text-base font-semibold tracking-[0.14em] uppercase sm:text-lg ${
            isLightText ? 'text-white' : 'text-[#101D35]'
          }`}
        >
          Prime Pitch
        </span>
        <span
          className={`text-[10px] tracking-[0.22em] uppercase ${
            isLightText ? 'text-[#C5A36A]' : 'text-[#203D65]'
          }`}
        >
          {showDescriptor ? 'Management Consulting | Strategic Advisory | Execution' : 'Consulting'}
        </span>
      </div>
    </div>
  );
}
