interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  className = '',
}: SectionHeadingProps) {
  const isDark = theme === 'dark';
  const alignClasses =
    align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex max-w-3xl flex-col ${alignClasses} ${className}`}>
      {eyebrow && (
        <div className="mb-4 flex items-center gap-3">
          <span className="h-[2px] w-8 bg-[#C5A36A]" aria-hidden="true" />
          <span
            className={`text-[11px] font-semibold tracking-[0.22em] uppercase ${
              isDark ? 'text-[#C5A36A]' : 'text-[#203D65]'
            }`}
          >
            {eyebrow}
          </span>
        </div>
      )}
      <h2
        className={`font-heading text-3xl leading-[1.16] font-semibold sm:text-4xl lg:text-[42px] ${
          isDark ? 'text-white' : 'text-[#101D35]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed font-normal sm:text-[17px] ${
            isDark ? 'text-white/80' : 'text-[#101D35]/70'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
