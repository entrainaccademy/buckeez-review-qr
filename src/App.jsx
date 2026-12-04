import Hero from './components/Hero';
import SocialCard from './components/SocialCard';
import { socialLinks } from './data/socialLinks';

export default function App() {
  return (
    <div className="studio-backdrop relative min-h-screen w-full overflow-x-hidden flex flex-col justify-start sm:justify-center">
      {/* 4px fixed top brand gradient bar */}
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-50 h-[4px] bg-gradient-to-r from-[#C71620] to-[#141416]"
      />

      {/* Organic curved waves & cool ice-slate studio bokeh */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        {/* Soft studio bokeh glows */}
        <div className="absolute -top-24 -right-20 h-80 w-80 sm:h-[28rem] sm:w-[28rem] rounded-full bg-[#C71620]/[0.06] blur-3xl" />
        <div className="absolute top-1/4 -left-24 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-[#64748B]/[0.08] blur-3xl" />
        <div className="absolute -bottom-24 right-1/4 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-[#94A3B8]/[0.10] blur-3xl" />

        {/* Top organic curved wave silhouettes */}
        <svg
          className="absolute top-0 left-0 h-44 sm:h-64 w-full"
          viewBox="0 0 1440 260"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="top-wave-slate" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#94A3B8" stopOpacity="0.12" />
              <stop offset="55%" stopColor="#CBD5E1" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#C71620" stopOpacity="0.07" />
            </linearGradient>
            <linearGradient id="top-wave-soft" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#E2E8F0" stopOpacity="0.38" />
            </linearGradient>
          </defs>
          <path
            d="M0,0 L1440,0 L1440,128 C1220,185 1010,72 740,108 C470,144 260,52 0,118 Z"
            fill="url(#top-wave-slate)"
          />
          <path
            d="M0,0 L1440,0 L1440,86 C1180,142 940,36 660,78 C390,118 200,32 0,76 Z"
            fill="url(#top-wave-soft)"
          />
        </svg>

        {/* Bottom layered organic wave silhouettes */}
        <svg
          className="absolute bottom-0 left-0 h-52 sm:h-72 lg:h-80 w-full"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="bottom-wave-back" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#CBD5E1" stopOpacity="0.48" />
              <stop offset="55%" stopColor="#94A3B8" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#64748B" stopOpacity="0.14" />
            </linearGradient>
            <linearGradient id="bottom-wave-front" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#DDE4EE" stopOpacity="0.62" />
              <stop offset="60%" stopColor="#CBD5E1" stopOpacity="0.54" />
              <stop offset="100%" stopColor="#C71620" stopOpacity="0.07" />
            </linearGradient>
          </defs>
          <path
            d="M0,196 C260,112 520,248 800,176 C1060,108 1260,164 1440,116 L1440,320 L0,320 Z"
            fill="url(#bottom-wave-back)"
          />
          <path
            d="M0,242 C320,178 580,282 900,214 C1140,162 1300,224 1440,186 L1440,320 L0,320 Z"
            fill="url(#bottom-wave-front)"
          />
        </svg>
      </div>

      {/* Main single-screen content */}
      <main className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-3 pb-4 sm:px-6 sm:pt-2 sm:pb-12 lg:px-8 lg:pb-16">
        <Hero />

        <section
          aria-label="Explore Buckeez Online"
          className="mt-1 sm:mt-2 flex flex-col items-center gap-4 min-[481px]:flex-row min-[481px]:flex-wrap min-[481px]:justify-center min-[1025px]:grid min-[1025px]:grid-cols-3 min-[1025px]:items-stretch min-[1025px]:gap-6"
        >
          {socialLinks.map((item) => (
            <SocialCard key={item.id} {...item} />
          ))}
        </section>
      </main>
    </div>
  );
}
