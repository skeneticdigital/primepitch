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
  const alignClasses = align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex max-w-3xl flex-col ${alignClasses} ${className}`}>
      {eyebrow && (
        <div className="mb-3 flex items-center gap-3">
          <span className="h-[2px] w-7 bg-[#FF5C07]" aria-hidden="true" />
          <span
            className={`text-xs font-semibold tracking-[0.2em] uppercase ${
              isDark ? 'text-[#9DA8CF]' : 'text-[#5366A8]'
            }`}
          >
            {eyebrow}
          </span>
        </div>
      )}
      <h2
        className={`text-2xl leading-tight font-semibold sm:text-3xl lg:text-4xl ${
          isDark ? 'text-white' : 'text-[#202735]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? 'text-[#D9D9D9]' : 'text-[#202735]/80'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
