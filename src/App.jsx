import Hero from './components/Hero';
import SocialCard from './components/SocialCard';
import { socialLinks } from './data/socialLinks';

export default function App() {
  return (
    <div className="studio-backdrop relative w-full overflow-x-hidden flex flex-col">
      {/* 4px fixed top brand gradient bar */}
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-50 h-[4px] bg-gradient-to-r from-[#C71620] to-[#141416]"
      />

      {/* Full-viewport seamless black line-art food doodle background pattern */}
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full text-[#141416]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="buckeez-food-doodle-bg"
            width="280"
            height="280"
            patternUnits="userSpaceOnUse"
          >
            {/* Burger 1 (top-left, slight tilt) */}
            <g transform="translate(18,16) rotate(-14 24 20)" fill="none" stroke="currentColor" strokeOpacity="0.07" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 18C6 9 14 5 24 5C34 5 42 9 42 18Z" />
              <circle cx="16" cy="11" r="0.8" /><circle cx="24" cy="9" r="0.8" /><circle cx="31" cy="12" r="0.8" />
              <path d="M4 21C8 24 12 19 16 22C20 25 25 19 29 22C33 25 38 19 44 22" />
              <rect x="6" y="25" width="36" height="5" rx="2.5" />
              <path d="M8 30C8 35 14 37 24 37C34 37 40 35 40 30Z" />
            </g>

            {/* Fries Cup (top-center) */}
            <g transform="translate(118,14) rotate(8 20 24)" fill="none" stroke="currentColor" strokeOpacity="0.07" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 18L11 42H29L32 18C27 21 13 21 8 18Z" />
              <path d="M11 18L9 7H14L15 18M16 18L17 4H22L21 18M23 18L25 6H30L28 18" />
              <path d="M14 28H26" />
            </g>

            {/* Crispy Drumstick (top-right) */}
            <g transform="translate(206,18) rotate(22 24 22)" fill="none" stroke="currentColor" strokeOpacity="0.07" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M28 8C22 6 15 9 13 15C11 19 13 24 16 27L9 34C7 36 8 39 10 40C11 41 13 40 14 40C14 42 16 43 18 42C20 40 20 38 19 37L26 30C29 33 34 34 38 31C43 27 44 20 40 15C37 11 32 9 28 8Z" />
              <path d="M21 15C23 14 25 14 27 16" />
            </g>

            {/* Tomato Slice (left-mid-top) */}
            <g transform="translate(76,74)" fill="none" stroke="currentColor" strokeOpacity="0.065" strokeWidth="1.5" strokeLinecap="round">
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="12" r="7" />
              <path d="M12 5V9M12 15V19M5 12H9M15 12H19" />
            </g>

            {/* Chili Pepper (center-right-top) */}
            <g transform="translate(178,76) rotate(-18 16 14)" fill="none" stroke="currentColor" strokeOpacity="0.065" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 18C12 20 22 16 26 7C23 8 18 8 15 11C11 14 8 16 6 18Z" />
              <path d="M26 7C27 4 29 3 31 3" />
            </g>

            {/* Sauce Bottle (mid-left) */}
            <g transform="translate(18,116) rotate(-20 18 26)" fill="none" stroke="currentColor" strokeOpacity="0.07" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 4L18 11H12L15 4Z" />
              <rect x="10" y="11" width="10" height="5" rx="1.5" />
              <rect x="8" y="16" width="14" height="28" rx="4" />
              <path d="M11 23H19M11 35H19" />
            </g>

            {/* Double Crispy Burger (center) */}
            <g transform="translate(110,118) rotate(10 26 24)" fill="none" stroke="currentColor" strokeOpacity="0.075" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 19C6 9 15 4 26 4C37 4 46 9 46 19Z" />
              <circle cx="17" cy="10" r="0.8" /><circle cx="26" cy="8" r="0.8" /><circle cx="35" cy="11" r="0.8" />
              <path d="M5 22C9 25 14 20 19 23C24 26 29 20 34 23C39 26 43 21 47 23" />
              <path d="M8 26L26 32L44 26" />
              <rect x="6" y="30" width="40" height="6" rx="3" />
              <path d="M9 36C9 41 16 43 26 43C36 43 43 41 43 36Z" />
            </g>

            {/* Chicken Bucket (mid-right) */}
            <g transform="translate(212,118) rotate(-10 22 24)" fill="none" stroke="currentColor" strokeOpacity="0.07" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 19H35L31 42H13L9 19Z" />
              <path d="M8 19C8 15 12 13 15 14C17 10 23 9 26 12C29 10 34 12 35 15C37 15 38 17 37 19" />
              <path d="M17 19L18 42M27 19L26 42" />
            </g>

            {/* Cheese Wedge (lower-left-center) */}
            <g transform="translate(74,186) rotate(12 16 14)" fill="none" stroke="currentColor" strokeOpacity="0.065" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 16L26 6L28 22H4V16Z" />
              <circle cx="14" cy="17" r="1.8" /><circle cx="22" cy="15" r="2.2" />
            </g>

            {/* Burger 3 (bottom-left) */}
            <g transform="translate(14,208) rotate(6 24 20)" fill="none" stroke="currentColor" strokeOpacity="0.07" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 18C6 9 14 5 24 5C34 5 42 9 42 18Z" />
              <circle cx="15" cy="11" r="0.8" /><circle cx="25" cy="10" r="0.8" /><circle cx="33" cy="12" r="0.8" />
              <path d="M5 22C9 24 14 20 19 22C24 24 29 20 34 22C38 24 41 21 43 22" />
              <rect x="6" y="25" width="36" height="5" rx="2.5" />
              <path d="M8 30C8 35 14 37 24 37C34 37 40 35 40 30Z" />
            </g>

            {/* Loaded Fries Boat (bottom-center) */}
            <g transform="translate(124,206) rotate(-8 24 20)" fill="none" stroke="currentColor" strokeOpacity="0.07" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 22L12 36H36L42 22L36 19H12L6 22Z" />
              <path d="M12 19L10 10H15L16 19M18 19L19 7H24L23 19M26 19L28 8H33L30 19M33 19L37 12L40 15L36 19" />
              <path d="M13 21C16 25 21 24 24 20C27 25 32 24 35 20" />
            </g>

            {/* Onion Ring / Tomato (bottom-right) */}
            <g transform="translate(216,204)" fill="none" stroke="currentColor" strokeOpacity="0.065" strokeWidth="1.5" strokeLinecap="round">
              <circle cx="14" cy="14" r="10" />
              <circle cx="14" cy="14" r="5" />
            </g>

            {/* Subtle crunch / sesame accent dots */}
            <circle cx="88" cy="36" r="1.4" fill="currentColor" fillOpacity="0.06" />
            <circle cx="256" cy="84" r="1.4" fill="currentColor" fillOpacity="0.06" />
            <circle cx="176" cy="176" r="1.4" fill="currentColor" fillOpacity="0.06" />
            <circle cx="194" cy="256" r="1.4" fill="currentColor" fillOpacity="0.06" />
            <circle cx="76" cy="150" r="1.2" fill="currentColor" fillOpacity="0.055" />
          </pattern>

          {/* Smoothly fade out doodle pattern before the footer so footer illustrations sit on clean background */}
          <linearGradient id="doodle-fade-bottom" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="64%" stopColor="#FFFFFF" />
            <stop offset="78%" stopColor="#707070" />
            <stop offset="88%" stopColor="#000000" />
            <stop offset="100%" stopColor="#000000" />
          </linearGradient>
          <mask id="doodle-pattern-mask">
            <rect width="100%" height="100%" fill="url(#doodle-fade-bottom)" />
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="url(#buckeez-food-doodle-bg)"
          mask="url(#doodle-pattern-mask)"
        />
      </svg>

      {/* Soft center spotlight behind Hero logo so wordmark stays crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_56%_36%_at_50%_18%,rgba(255,255,255,0.88)_0%,rgba(255,255,255,0)_100%)]"
      />

      {/* Main single-screen content (centered inside remaining height above pinned footer) */}
      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-2 sm:px-6 sm:py-4 lg:px-8">
        <Hero />

        <section
          aria-label="Explore Buckeez Online"
          className="mt-1 sm:mt-2 flex flex-col items-center gap-3 sm:gap-4 min-[481px]:flex-row min-[481px]:flex-wrap min-[481px]:justify-center min-[1025px]:grid min-[1025px]:grid-cols-3 min-[1025px]:items-stretch min-[1025px]:gap-6"
        >
          {socialLinks.map((item) => (
            <SocialCard key={item.id} {...item} />
          ))}
        </section>
      </main>

      {/* Clean line-art food watermark designs pinned at the bottom (explicit CSS widths for iOS Safari) */}
      <footer
        aria-hidden="true"
        className="pointer-events-none relative z-10 mx-auto flex w-full max-w-6xl shrink-0 items-end justify-between px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:px-8 sm:pt-3 sm:pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:px-12 lg:pb-4"
      >
        {/* 1. Crispy Chicken Burger */}
        <svg
          width="180"
          height="144"
          className="h-16 w-[80px] sm:h-28 sm:w-[140px] lg:h-36 lg:w-[180px] shrink-0 text-[#141416]/[0.24] -rotate-6"
          viewBox="0 0 180 144"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M24 56C24 27 52 14 90 14C128 14 156 27 156 56C156 62 149 65 138 65H42C31 65 24 62 24 56Z"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M44 59H78M104 59H136" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="52" cy="36" rx="4" ry="2.2" transform="rotate(-22 52 36)" stroke="currentColor" strokeWidth="2" />
          <ellipse cx="68" cy="28" rx="4" ry="2.2" transform="rotate(-10 68 28)" stroke="currentColor" strokeWidth="2" />
          <ellipse cx="90" cy="24" rx="4" ry="2.2" stroke="currentColor" strokeWidth="2" />
          <ellipse cx="112" cy="28" rx="4" ry="2.2" transform="rotate(14 112 28)" stroke="currentColor" strokeWidth="2" />
          <ellipse cx="130" cy="37" rx="4" ry="2.2" transform="rotate(24 130 37)" stroke="currentColor" strokeWidth="2" />
          <ellipse cx="78" cy="40" rx="3.8" ry="2" transform="rotate(12 78 40)" stroke="currentColor" strokeWidth="2" />
          <ellipse cx="103" cy="39" rx="3.8" ry="2" transform="rotate(-16 103 39)" stroke="currentColor" strokeWidth="2" />
          <path
            d="M22 65C15 68 17 75 25 74C30 79 39 79 44 74C52 80 62 79 68 74C75 81 87 80 93 74C101 80 112 80 119 74C126 79 136 79 143 74C151 77 162 72 158 65"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M32 76C30 82 36 87 48 87H78C83 87 86 84 87 80M96 80C97 84 100 87 106 87H134C144 87 150 82 148 76"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M24 89L92 104L156 88L135 84L92 94L45 84Z"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M27 91C18 93 17 105 26 108C25 113 33 116 42 115H138C147 116 155 113 154 108C163 105 162 93 153 91"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M36 102C40 100 44 104 48 102M64 106C68 103 73 107 77 104M106 104C110 101 114 105 119 103M132 102C136 100 140 103 144 101"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M24 114C20 120 28 124 36 121C44 126 54 125 60 121C68 126 78 125 86 121C94 126 106 125 114 121C122 126 132 125 140 121C148 124 158 120 154 114"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M30 121C30 132 45 137 90 137C135 137 150 132 150 121"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>

        {/* 2. Crispy Fried Chicken Drumstick */}
        <svg
          width="64"
          height="64"
          className="hidden md:block h-24 w-24 lg:h-28 lg:w-28 shrink-0 text-[#141416]/[0.20] -rotate-12"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M39.5 11.5C32.5 8.5 23.5 11.5 19.5 18.5C16.8 23.2 17.5 28.8 20.8 32.8L11.5 42.1C9.8 43.8 9.8 46.5 11.5 48.2C12.3 49 13.4 49.4 14.5 49.4C14.7 50.6 15.2 51.7 16.1 52.6C17.8 54.3 20.5 54.3 22.2 52.6L31.5 43.3C35.5 46.6 41.1 47.3 45.8 44.6C52.8 40.6 55.8 31.6 52.8 24.6C50.7 19.7 44.4 13.6 39.5 11.5Z"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M27 21C29 19 32 19 34 21M36 27C37.5 28.5 37.5 31 36 32.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>

        {/* 3. Combo Meal Tray (uploaded line-art image) */}
        <img
          src="/footer-combo.png"
          alt=""
          width="504"
          height="459"
          draggable={false}
          className="h-18 w-[79px] sm:h-32 sm:w-[141px] lg:h-40 lg:w-[176px] shrink-0 select-none object-contain opacity-[0.24]"
        />

        {/* 4. Fried Chicken Bucket */}
        <svg
          width="64"
          height="64"
          className="hidden md:block h-24 w-24 lg:h-28 lg:w-28 shrink-0 text-[#141416]/[0.20] rotate-6"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M17 25H47L43 52H21L17 25Z"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M15 25C15 21 19 18 23 19C25 14 31 13 35 16C39 14 45 16 46 20C49 20 50 22.5 49 25"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M26 25L27.5 52M38 25L36.5 52" stroke="currentColor" strokeWidth="2.2" />
        </svg>

        {/* 5. Loaded Fries Boat */}
        <svg
          width="180"
          height="144"
          className="h-16 w-[80px] sm:h-28 sm:w-[140px] lg:h-36 lg:w-[180px] shrink-0 text-[#141416]/[0.24] rotate-6"
          viewBox="0 0 180 144"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M24 84L44 128H136L156 84L140 78H40L24 84Z"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M24 84C54 95 126 95 156 84"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M42 78L34 48L46 45L53 78M56 78L52 38L64 36L67 78M70 78L72 30L84 31L81 78M104 78L108 32L120 34L115 78M118 78L128 40L139 44L129 78M131 78L144 52L153 57L141 78"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M62 58C56 53 58 43 66 42C70 35 81 35 85 41C92 37 102 41 102 48C110 47 116 54 112 61C116 66 111 74 103 73C97 77 87 76 82 72C75 76 64 73 62 66C57 65 57 60 62 58Z"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M42 78C50 86 58 84 64 76C71 88 80 86 86 77C94 89 104 87 110 77C118 85 128 84 136 77"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M72 52C76 49 80 54 85 51M91 56C95 53 99 58 103 55"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </footer>
    </div>
  );
}
