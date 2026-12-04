import { ArrowRight } from 'lucide-react';

export default function SocialCard({
  title,
  description,
  buttonLabel,
  url,
  icon: Icon,
  accentStrip,
  iconBoxClass,
  watermarkClass,
  hoverCardClass,
}) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${title} — ${buttonLabel}`}
      className={`group relative flex h-full w-full max-w-[400px] min-[481px]:w-[calc(50%-0.5rem)] min-[481px]:max-w-[380px] min-[1025px]:w-full min-[1025px]:max-w-none cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E2E5EC] bg-white p-3.5 sm:p-6 shadow-[0_4px_18px_-4px_rgba(16,15,15,0.07),0_1px_3px_rgba(16,15,15,0.04)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_18px_36px_-10px_rgba(16,15,15,0.14),0_4px_12px_-2px_rgba(199,22,32,0.09)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C71620] ${hoverCardClass}`}
    >
      {/* Top 3px color-coded gradient accent strip */}
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-[3px] opacity-85 transition-opacity duration-300 group-hover:opacity-100 ${accentStrip}`}
      />

      {/* Faded corner watermark icon */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -right-3 -bottom-3 opacity-55 transition-transform duration-300 ease-out group-hover:scale-105 ${watermarkClass}`}
      >
        <Icon className="h-24 w-24 sm:h-28 sm:w-28 stroke-[1.25]" />
      </span>

      {/* Top row: Icon container + Title */}
      <div className="relative z-10 flex items-center gap-3 sm:gap-3.5">
        <span
          className={`flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 ease-out group-hover:scale-105 ${iconBoxClass}`}
        >
          <Icon className="h-4.5 w-4.5 sm:h-5 sm:w-5 stroke-[2]" aria-hidden="true" />
        </span>

        <h2 className="font-display text-base sm:text-lg font-bold tracking-tight text-[#111113]">
          {title}
        </h2>
      </div>

      {/* Description */}
      <p className="relative z-10 mt-2.5 sm:mt-3.5 flex-1 text-xs leading-snug sm:text-sm sm:leading-relaxed text-[#52525B]">
        {description}
      </p>

      {/* Uniform standard light metallic silver-platinum CTA pill */}
      <div className="relative z-10 mt-3.5 sm:mt-5">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#EBECEF] px-4 py-2 text-xs sm:text-sm font-semibold text-[#1E3A5F] transition-colors duration-200 group-hover:bg-[#E2E4E9] group-hover:text-[#0F2942]">
          <span>{buttonLabel}</span>
          <ArrowRight
            className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>
    </a>
  );
}
