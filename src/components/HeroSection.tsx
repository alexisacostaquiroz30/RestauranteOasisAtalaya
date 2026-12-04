import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE, KEY_FACTS } from '../data/oasisData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section id="inicio" className="pt-5 pb-12 sm:pt-8 sm:pb-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Dominant Focal Visual: expands naturally on mobile so text never clips, 16:9 on desktop */}
        <div className="relative overflow-hidden rounded-2xl border border-[#E5DDD1] bg-[#0B2B1C] flex flex-col justify-end min-h-[500px] sm:min-h-[520px] lg:aspect-[16/9]">
          <ResilientImage
            src={HERO_IMAGE}
            alt="Terraza exterior de Restaurante Oasis Atalaya al fresquito rodeada de pinos y olivos al atardecer"
            className="absolute inset-0 w-full h-full object-cover"
            fallbackTitle="Terraza exterior · Restaurante Oasis Atalaya"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#061A10]/95 via-[#0B2B1C]/75 to-[#0B2B1C]/25"
          />

          <div className="relative z-10 p-5 pt-28 sm:p-10 sm:pt-32 lg:p-14">
            <div className="max-w-3xl">
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#F2B441] mb-2.5 sm:mb-3">
                Parrilla &amp; Tapas con acento andaluz · Copas &amp; Buen Rollo
              </p>

              <h1
                className="font-display font-semibold text-[#FAF6F0] tracking-tight leading-[1.1] mb-3.5 sm:mb-5"
                style={{
                  fontSize: 'clamp(1.7rem, 4.2vw, 3.65rem)',
                  textWrap: 'balance',
                }}
              >
                Cenar al fresquito en plena naturaleza, con cocina casera y trato cercano
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-[#EDE7DC] leading-relaxed max-w-2xl mb-6 sm:mb-8">
                Un espacio tranquilo y familiar con 5/5 en comida, servicio y ambiente. Desde nuestra
                hamburguesa de retinto y almejas al ajillo hasta el serranito clásico y tapas fuera
                de carta, con aparcamiento gratuito en la puerta.
              </p>

              <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                <a
                  href="#carta"
                  className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 text-sm sm:text-base font-semibold text-white bg-[#C8460B] hover:bg-[#A93907] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Explorar la carta</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="#resenas"
                  className="text-sm sm:text-base font-medium text-[#FAF6F0] hover:text-[#F2B441] underline underline-offset-4 decoration-[#E85D1A] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Leer las 5 reseñas (5/5)
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Key Facts Strip Below Hero */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#E5DDD1] rounded-2xl bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#E5DDD1]">
          {KEY_FACTS.map((fact) => (
            <div key={fact.label} className="p-5 sm:p-6">
              <div className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2B1C] tabular-nums tracking-tight">
                {fact.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-[#137A73]">{fact.label}</div>
              <p className="mt-1 text-xs sm:text-sm text-[#4E5D53] leading-relaxed">
                {fact.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
