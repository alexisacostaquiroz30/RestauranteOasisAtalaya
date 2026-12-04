import { useState } from 'react';
import { CUSTOMER_REVIEWS } from '../data/oasisData';

type ReviewFilter = 'todas' | 'local-guides' | 'cenas';

export function ReviewsSection() {
  const [filter, setFilter] = useState<ReviewFilter>('todas');

  const filteredReviews = CUSTOMER_REVIEWS.filter((review) => {
    if (filter === 'local-guides') return review.isLocalGuide;
    if (filter === 'cenas') {
      return (
        review.visitDetails.some((d) => d.includes('Cena') || d.includes('Eventos')) ||
        review.dishesMentioned.length >= 2
      );
    }
    return true;
  });

  return (
    <section id="resenas" className="py-12 sm:py-16 border-t border-[#E5DDD1] bg-[#F2ECE3]/65">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#137A73] mb-2">
              03. Testimonios reales de clientes
            </p>
            <h2
              className="font-display text-2xl sm:text-4xl font-semibold text-[#0B2B1C] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Cinco reseñas con pleno de 5/5 que inspiraron cada palabra de esta página
            </h2>
            <p className="mt-2 text-sm text-[#4E5D53]">
              ¿Ya nos has visitado? Como en nuestra carta: escanea o busca Restaurante Oasis
              Atalaya y déjanos tu reseña.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar reseñas de clientes"
            className="flex flex-wrap items-center gap-1 p-1 bg-white rounded-xl border border-[#E5DDD1]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'todas'}
              onClick={() => setFilter('todas')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                filter === 'todas'
                  ? 'bg-[#0B2B1C] text-[#FAF6F0]'
                  : 'text-[#4E5D53] hover:text-[#0B2B1C]'
              }`}
            >
              Todas (5)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'local-guides'}
              onClick={() => setFilter('local-guides')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                filter === 'local-guides'
                  ? 'bg-[#0B2B1C] text-[#FAF6F0]'
                  : 'text-[#4E5D53] hover:text-[#0B2B1C]'
              }`}
            >
              Local Guides (3)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'cenas'}
              onClick={() => setFilter('cenas')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                filter === 'cenas'
                  ? 'bg-[#0B2B1C] text-[#FAF6F0]'
                  : 'text-[#4E5D53] hover:text-[#0B2B1C]'
              }`}
            >
              Con detalles de visita
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {filteredReviews.map((review, index) => {
            const desktopSpanClass =
              filteredReviews.length === 5 && index < 2
                ? 'lg:col-span-3'
                : 'lg:col-span-2';

            return (
              <article
                key={review.id}
                className={`${desktopSpanClass} rounded-2xl border border-[#E5DDD1] bg-white p-6 sm:p-7 flex flex-col justify-between`}
              >
                <div>
                  {/* Clean unboxed header metadata */}
                  <div className="mb-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-[#0B2B1C]">
                        {review.author}
                      </h3>
                      <span className="text-xs font-semibold text-[#C8460B] tabular-nums whitespace-nowrap shrink-0">
                        5,0 / 5,0
                      </span>
                    </div>
                    <p className="text-xs text-[#4E5D53] mt-1">{review.profileMeta}</p>
                    <p className="text-xs font-medium text-[#0B2B1C]/80 mt-1 tabular-nums">
                      {review.ratingsSummary}
                    </p>
                  </div>

                  {/* Original quote without thick left border */}
                  <blockquote className="text-sm sm:text-base text-[#233329] leading-relaxed mb-5">
                    «{review.quote}»
                  </blockquote>
                </div>

                <div className="pt-4 border-t border-[#EFE9DF] space-y-2 text-xs text-[#4E5D53]">
                  <p className="text-[#0B2B1C] font-medium leading-snug">
                    {review.highlight}
                  </p>
                  <p className="leading-relaxed">
                    <span className="font-semibold text-[#137A73]">Platos:</span>{' '}
                    {review.dishesMentioned.join(' · ')}
                  </p>
                  <p className="leading-relaxed">
                    <span className="font-semibold text-[#35463B]">Visita:</span>{' '}
                    {review.visitDetails.join(' · ')}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
