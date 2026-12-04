export function Footer() {
  return (
    <footer className="border-t border-[#E5DDD1] bg-[#0B2B1C] text-[#FAF6F0]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 py-10 sm:py-12">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 border-b border-white/15">
          <div className="space-y-1.5 max-w-md">
            <p className="font-display text-xl font-semibold text-[#FAF6F0] tracking-tight">
              Restaurante Oasis Atalaya
            </p>
            <p className="text-sm text-[#DCE4DD] leading-relaxed">
              ¡Tu terraza, tu momento, tu Oasis!
            </p>
            <p className="text-xs sm:text-sm text-[#C7D4C9]">
              Parrilla &amp; Tapas con acento andaluz ·{' '}
              <span className="text-[#F2B441] font-medium">Copas &amp; Buen Rollo</span>
            </p>
          </div>

          <nav
            aria-label="Enlaces del pie de página"
            className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-8 gap-y-1 text-sm text-[#DCE4DD]"
          >
            <a
              href="#inicio"
              className="py-2 hover:text-[#F2B441] transition-colors whitespace-nowrap"
            >
              Inicio
            </a>
            <a
              href="#bento"
              className="py-2 hover:text-[#F2B441] transition-colors whitespace-nowrap"
            >
              El Lugar
            </a>
            <a
              href="#carta"
              className="py-2 hover:text-[#F2B441] transition-colors whitespace-nowrap"
            >
              La Carta
            </a>
            <a
              href="#resenas"
              className="py-2 hover:text-[#F2B441] transition-colors whitespace-nowrap"
            >
              Reseñas
            </a>
            <a
              href="#visitanos"
              className="py-2 hover:text-[#F2B441] transition-colors whitespace-nowrap"
            >
              Reservar
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#B7C7BA]">
          <p>© {new Date().getFullYear()} Restaurante Oasis Atalaya</p>
          <p>Comedor interior · Zona de bar · Patio exterior</p>
        </div>
      </div>
    </footer>
  );
}
