import { HOUSE_SAUCES, MENU_ITEMS, MenuCategory } from '../data/oasisData';

interface MenuSectionProps {
  activeCategory: MenuCategory;
  onCategoryChange: (cat: MenuCategory) => void;
}

const CATEGORIES: MenuCategory[] = [
  'Todos',
  'Comenzamos...',
  'Pescaíto Frito',
  'En Pan...',
  'Carnes Ibéricas',
  'Sugerencias del Chef',
  'Para los Niños',
  'Postres',
];

export function MenuSection({ activeCategory, onCategoryChange }: MenuSectionProps) {
  const filteredItems =
    activeCategory === 'Todos'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="carta" className="py-12 sm:py-16 border-t border-[#E5DDD1]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#137A73] mb-2">
              02. Parrilla &amp; Tapas · La Carta Completa
            </p>
            <h2
              className="font-display text-2xl sm:text-4xl font-semibold text-[#0B2B1C] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Tapas, pescaíto frito, carnes ibéricas y pan artesanal
            </h2>
            <p className="mt-2 text-sm text-[#4E5D53]">
              Precios por tapa / ración o plato completo según formato indicado en carta.
            </p>
          </div>

          {/* Interactive Filter Segmented Control */}
          <div
            role="tablist"
            aria-label="Filtrar secciones de la carta"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F2ECE3] rounded-xl border border-[#E5DDD1] w-full lg:w-fit"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => onCategoryChange(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0B2B1C] ${
                    isActive
                      ? 'bg-[#0B2B1C] text-[#FAF6F0] shadow-xs'
                      : 'text-[#4E5D53] hover:text-[#0B2B1C]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width 3-Column Menu Grid (Calculadora de mesa removed) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-[#E5DDD1] bg-white p-5 sm:p-6 flex flex-col justify-between transition-colors duration-150 hover:border-[#C8BCAE]"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <span className="text-xs font-medium text-[#4E5D53]">{item.category}</span>
                  <span className="font-display text-base sm:text-lg font-semibold text-[#C8460B] tabular-nums whitespace-nowrap shrink-0">
                    {item.priceDisplay}
                  </span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-semibold text-[#0B2B1C] mb-1.5">
                  {item.name}
                </h3>

                {item.description && (
                  <p className="text-sm text-[#35463B] leading-relaxed">{item.description}</p>
                )}
              </div>

              {item.reviewNote && (
                <div className="mt-4 pt-3 border-t border-[#EFE9DF]">
                  <span className="text-xs text-[#137A73] font-medium">{item.reviewNote}</span>
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Salsas de la Casa & Extras Strip (Clean Unboxed Typography) */}
        <div className="mt-8 rounded-2xl border border-[#E5DDD1] bg-[#F2ECE3] p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <h3 className="font-display text-lg font-semibold text-[#0B2B1C]">
              Salsas de la casa y complementos
            </h3>
            <p className="text-sm text-[#35463B] leading-relaxed">
              {HOUSE_SAUCES.join(' · ')}
            </p>
          </div>
          <div className="lg:text-right shrink-0 space-y-1">
            <p className="text-sm font-semibold text-[#0B2B1C] tabular-nums">
              Pan, picos o salsa extra: 0,70 €
            </p>
            <p className="text-xs text-[#137A73] font-medium">
              ¡Pregunta por nuestros postres caseros!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
