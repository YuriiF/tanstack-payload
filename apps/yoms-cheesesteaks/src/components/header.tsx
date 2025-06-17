export function Header() {
  return (
    <div className="relative mt-16">
      <div className="absolute -top-16 left-50 z-[60]">
        <img
          src="/logo.png"
          alt="Yoms Cheesesteaks"
          className="h-32 w-32 hover:scale-105 transition-transform duration-200"
        />
      </div>
      <header className="sticky top-0 z-50 bg-gray-800/95 backdrop-blur-md shadow-2xl shadow-black/50 rounded-xl">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center">
            <div className="w-28"></div> {/* Spacer for logo */}
            <h1 className="text-4xl font-semibold tracking-wide text-yellow-400 font-['Playfair_Display'] leading-none">
              Yoms Cheesesteaks
            </h1>
          </div>
        </div>
      </header>
    </div>
  );
}
