import { ArrowRight } from 'lucide-react';

export default function SocialCard({
  kicker,
  title,
  description,
  buttonLabel,
  url,
  icon: Icon,
  headerBandClass,
  iconRingClass,
  hoverCardClass,
}) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${title} — ${buttonLabel}`}
      className={`group relative flex h-full w-full max-w-[400px] min-[481px]:w-[calc(50%-0.5rem)] min-[481px]:max-w-[380px] min-[1025px]:w-full min-[1025px]:max-w-none cursor-pointer flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-[#E5E7EE] bg-white p-1.5 sm:p-2 shadow-[0_6px_22px_-6px_rgba(16,15,15,0.07),0_1px_3px_rgba(16,15,15,0.04)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-12px_rgba(16,15,15,0.14),0_4px_14px_-2px_rgba(199,22,32,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C71620] ${hoverCardClass}`}
    >
      {/* Soft tinted pill-top header band with crisp icon ring */}
      <div
        className={`flex items-center justify-between gap-2.5 sm:gap-3 rounded-xl sm:rounded-2xl px-3.5 py-2 sm:px-4.5 sm:py-4 transition-colors duration-300 ${headerBandClass}`}
      >
        <div className="min-w-0">
          <span className="hidden sm:block text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
            {kicker}
          </span>
          <h2 className="font-display text-sm sm:mt-0.5 sm:text-lg font-bold tracking-tight text-[#111113]">
            {title}
          </h2>
        </div>

        <span
          className={`flex h-8.5 w-8.5 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full shadow-xs transition-transform duration-300 ease-out group-hover:scale-105 ${iconRingClass}`}
        >
          <Icon className="h-4 w-4 sm:h-5 sm:w-5 stroke-[2]" aria-hidden="true" />
        </span>
      </div>

      {/* Body + minimal borderless footer link */}
      <div className="flex flex-1 flex-col px-3.5 pt-2.5 pb-2.5 sm:px-4.5 sm:pt-4 sm:pb-3.5">
        <p className="flex-1 text-xs leading-snug sm:text-sm sm:leading-relaxed text-[#52525B]">
          {description}
        </p>

        <div className="mt-2 sm:mt-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1E3A5F] transition-colors duration-200 group-hover:text-[#0F2942]">
            <span>{buttonLabel}</span>
            <ArrowRight
              className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-200 ease-out group-hover:translate-x-1.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </a>
  );
}
