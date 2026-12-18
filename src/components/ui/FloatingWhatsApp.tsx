import { SOCIAL_CONFIG } from '../../config/siteConfig';

export function FloatingWhatsApp() {
  const href = SOCIAL_CONFIG.whatsapp || 'https://wa.me/';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Prime Pitch Consulting on WhatsApp"
      className="group fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-full bg-[#25D366] p-3.5 text-white shadow-lg shadow-black/25 transition-all duration-200 hover:scale-105 hover:bg-[#1ebe5d] sm:right-7 sm:bottom-7"
    >
      <svg
        viewBox="0 0 32 32"
        fill="currentColor"
        className="h-6 w-6 shrink-0"
        aria-hidden="true"
      >
        <path d="M16.002 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 28.8l6.58-1.72c1.88 1.02 4 1.56 6.32 1.56 7.06 0 12.8-5.74 12.8-12.8s-5.74-12.64-12.8-12.64zm0 23.28c-1.98 0-3.92-.53-5.6-1.53l-.4-.24-3.9 1.02 1.04-3.8-.26-.41a10.63 10.63 0 0 1-1.63-5.68c0-5.88 4.78-10.66 10.67-10.66 2.85 0 5.53 1.11 7.54 3.13a10.6 10.6 0 0 1 3.12 7.53c0 5.88-4.78 10.64-10.58 10.64zm5.85-7.98c-.32-.16-1.9-.94-2.19-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.58-1.59-.95-.85-1.6-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.76.24 1.46.21 2.01.13.61-.09 1.9-.78 2.17-1.53.27-.75.27-1.39.19-1.53-.08-.14-.29-.21-.61-.37z" />
      </svg>
      <span className="hidden pr-1.5 text-xs font-semibold tracking-wide sm:group-hover:inline">
        WhatsApp Us
      </span>
    </a>
  );
}
