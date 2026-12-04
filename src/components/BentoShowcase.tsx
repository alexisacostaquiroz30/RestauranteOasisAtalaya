import { ArrowUpRight } from 'lucide-react';
import {
  ALMEJAS_IMAGE,
  INTERIOR_BAR_IMAGE,
  MenuCategory,
  RETINTO_IMAGE,
  SERRANITO_BRAVAS_IMAGE,
} from '../data/oasisData';
import { ResilientImage } from './ResilientImage';

interface BentoShowcaseProps {
  onSelectDishFilter: (category: MenuCategory) => void;
}

export function BentoShowcase({ onSelectDishFilter }: BentoShowcaseProps) {
  const handleGoToCategory = (category: MenuCategory) => {
    onSelectDishFilter(category);
    const el = document.getElementById('carta');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="bento" className="py-12 sm:py-16 border-t border-[#E5DDD1]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#137A73] mb-2">
              01. Parrilla, tapas y acento andaluz
            </p>
            <h2
              className="font-display text-2xl sm:text-4xl font-semibold text-[#0B2B1C] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Sabores concretos, espacios tranquilos y comodidad desde la llegada
            </h2>
          </div>
          <p className="text-sm text-[#4E5D53] max-w-sm leading-relaxed">
            Cada detalle de este mosaico nace de las recomendaciones reales de quienes ya nos han
            elegido para cenar en familia o disfrutar de unas tapas y copas.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Card 1: Retinto Burger (col-span-7) */}
          <article className="md:col-span-7 group relative overflow-hidden rounded-2xl border border-[#E5DDD1] bg-white flex flex-col">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F2ECE3]">
              <ResilientImage
                src={RETINTO_IMAGE}
                alt="Hamburguesa artesanal de carne de retinto en brioche"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                fallbackTitle="Hamburguesa de Retinto"
              />
            </div>
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#4E5D53] mb-2">
                  En Pan... · Recomendada por Miguel Borrero y Eloy AA
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#0B2B1C] mb-2">
                  Hamburguesa de Retinto
                </h3>
                <p className="text-sm sm:text-base text-[#35463B] leading-relaxed">
                  Uno de los platos estrella más repetidos en las reseñas: carne de retinto jugosa a
                  la parrilla en versión completa o simple, perfecta para disfrutar sin prisas en la
                  terraza.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#EFE9DF] flex items-center justify-between">
                <span className="text-sm font-semibold text-[#0B2B1C] tabular-nums">
                  Completa 12 € · Simple 8 €
                </span>
                <button
                  type="button"
                  onClick={() => handleGoToCategory('En Pan...')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C8460B] hover:text-[#0B2B1C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C8460B]"
                >
                  <span>Ver en la carta</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </article>

          {/* Card 2: Almejas al Ajillo (col-span-5) */}
          <article className="md:col-span-5 group relative overflow-hidden rounded-2xl border border-[#E5DDD1] bg-white flex flex-col">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2ECE3]">
              <ResilientImage
                src={ALMEJAS_IMAGE}
                alt="Cazuela de almejas al ajillo recién hechas con perejil y pan"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                fallbackTitle="Almejas al Ajillo"
              />
            </div>
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#4E5D53] mb-2">
                  Sugerencias del Chef · Valoración 10/10 (Eloy AA)
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#0B2B1C] mb-2">
                  Almejas y Langostinos al Ajillo
                </h3>
                <p className="text-sm sm:text-base text-[#35463B] leading-relaxed">
                  Salteados al momento en cazuela con ajo dorado, aceite de oliva y vino blanco,
                  servidos bien calientes junto a nuestras sugerencias del chef.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#EFE9DF] flex items-center justify-between">
                <span className="text-sm font-semibold text-[#0B2B1C] tabular-nums">
                  Sugerencias desde 5 €
                </span>
                <button
                  type="button"
                  onClick={() => handleGoToCategory('Sugerencias del Chef')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C8460B] hover:text-[#0B2B1C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C8460B]"
                >
                  <span>Ver sugerencias</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </article>

          {/* Card 3: Serranito, Bravas y Lagrimitas (col-span-5) */}
          <article className="md:col-span-5 group relative overflow-hidden rounded-2xl border border-[#E5DDD1] bg-white flex flex-col">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2ECE3]">
              <ResilientImage
                src={SERRANITO_BRAVAS_IMAGE}
                alt="Serranito clásico andaluz junto a patatas bravas caseras"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                fallbackTitle="Serranito y Papas Bravas"
              />
            </div>
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#4E5D53] mb-2">
                  Clásicos para compartir · Inma Diaz y Miguel Borrero
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#0B2B1C] mb-2">
                  Serranito, Papas Bravas y Lagrimitas
                </h3>
                <p className="text-sm sm:text-base text-[#35463B] leading-relaxed">
                  Cenas completas a buen precio para toda la familia: serranito de cerdo o pollo,
                  papas bravas al centro y lagrimitas caseras para los más pequeños.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#EFE9DF] flex items-center justify-between">
                <span className="text-sm font-semibold text-[#0B2B1C] tabular-nums">
                  Desde 4,50 €
                </span>
                <button
                  type="button"
                  onClick={() => handleGoToCategory('Para los Niños')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C8460B] hover:text-[#0B2B1C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C8460B]"
                >
                  <span>Ver para los niños</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </article>

          {/* Card 4: Comedor Interior, Barra y Patio (col-span-7) */}
          <article className="md:col-span-7 group relative overflow-hidden rounded-2xl border border-[#E5DDD1] bg-white flex flex-col">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F2ECE3]">
              <ResilientImage
                src={INTERIOR_BAR_IMAGE}
                alt="Comedor interior acogedor y zona de bar de Restaurante Oasis Atalaya"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                fallbackTitle="Comedor Interior y Zona de Bar"
              />
            </div>
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#4E5D53] mb-2">
                  Tres ambientes · Copas &amp; Buen Rollo · Ruido bajo
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#0B2B1C] mb-2">
                  Comedor interior, zona de bar y patio exterior
                </h3>
                <p className="text-sm sm:text-base text-[#35463B] leading-relaxed">
                  Tanto si vienes a tapear en barra por 1–10 € como si organizas una cena tranquila
                  o evento especial en nuestro patio exterior al fresquito, el ambiente es acogedor y
                  familiar.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#EFE9DF] flex items-center justify-between">
                <span className="text-sm text-[#137A73] font-medium">
                  Eventos especiales bajo consulta
                </span>
                <a
                  href="#visitanos"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C8460B] hover:text-[#0B2B1C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C8460B]"
                >
                  <span>Consultar disponibilidad</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </article>

          {/* Card 5: Typographic Deep Forest Pine Tile (#0B2B1C) — Carnes Ibéricas y Pescaíto */}
          <article className="md:col-span-6 rounded-2xl bg-[#0B2B1C] text-[#FAF6F0] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#F2B441] mb-2">
                Con acento andaluz · Parrilla y Freiduría
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#FAF6F0] mb-3">
                Carnes ibéricas de bellota, pescaíto frito y fuera de carta
              </h3>
              <p className="text-sm sm:text-base text-[#DCE4DD] leading-relaxed">
                Presa, secreto y lagartito ibérico a la brasa junto a cazón en adobo, boquerones,
                chocos, puntillitas y tortillitas de camarones, además de paella los sábados y
                domingos.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#E85D1A]/35 flex items-center justify-between gap-4">
              <span className="text-xs sm:text-sm text-[#C7D4C9]">
                Juan Carlos Fernández y Nuria Cereceto · 5/5
              </span>
              <button
                type="button"
                onClick={() => handleGoToCategory('Carnes Ibéricas')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F2B441] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F2B441]"
              >
                <span>Ver carnes ibéricas</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </article>

          {/* Card 6: Typographic Warm Parchment Tile (#F2ECE3) — Aparcamiento y Comodidad */}
          <article className="md:col-span-6 rounded-2xl border border-[#E5DDD1] bg-[#F2ECE3] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#137A73] mb-2">
                Sin complicaciones al llegar
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#0B2B1C] mb-3">
                Aparcamiento gratuito en la puerta y reserva flexible
              </h3>
              <p className="text-sm sm:text-base text-[#35463B] leading-relaxed">
                Olvídate de dar vueltas: contamos con aparcamiento gratuito amplio con muchas plazas
                libres justo en la entrada, ideal para familias con niños y grupos.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#E0D6C8] flex items-center justify-between gap-4">
              <span className="text-xs sm:text-sm text-[#4E5D53]">
                Reserva no obligatoria · Inma Diaz y Miguel Borrero
              </span>
              <a
                href="#visitanos"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C8460B] hover:text-[#0B2B1C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C8460B]"
              >
                <span>Cómo llegar</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
