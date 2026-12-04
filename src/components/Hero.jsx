export default function Hero() {
  return (
    <header className="flex flex-col items-center text-center pt-5 pb-4 sm:pt-2 sm:pb-6 lg:pt-2 lg:pb-8">
      <img
        src="/logo.png"
        alt="Buckeez"
        className="h-16 sm:h-20 lg:h-24 w-auto select-none object-contain"
        draggable={false}
      />

      <h1 className="font-display mt-3 sm:mt-4 text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#111113]">
        Explore Us Online
      </h1>

      <p className="mt-1 sm:mt-2 text-sm sm:text-base font-medium text-[#52525B]">
        Stay connected with Buckeez.
      </p>

      <div
        aria-hidden="true"
        className="mt-2.5 sm:mt-3 h-[2px] w-22 rounded-full bg-gradient-to-r from-[#C71620] to-[#141416]"
      />
    </header>
  );
}
