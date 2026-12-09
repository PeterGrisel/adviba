import { region } from '@/data/configurator';

/**
 * Korte definitie-alinea direct onder de hero: zegt in één alinea wat
 * deze site is en voor wie (GEO/AEO: "clear intro claim" + definitiezin).
 */
export function IntroClaim() {
  return (
    <section aria-label="Over Maas en Waal Zonwering" className="border-t border-line bg-canvas">
      <div className="mx-auto max-w-3xl px-5 py-10 md:px-8 md:py-12">
        <p className="text-center text-[15px] leading-relaxed text-ink-muted md:text-[16px]">
          <strong className="font-semibold text-ink">Maas en Waal Zonwering</strong> is het
          streekmerk van <strong className="font-semibold text-ink">adviba</strong> uit
          Boven-Leeuwen voor zonwering, rolluiken, horren en terrasoverkappingen op maat. Bereken
          hier online in 2 minuten een indicatieve prijs inclusief btw; daarna volgen een gratis
          inmeting aan huis en montage door eigen monteurs — in heel het{' '}
          {region.name}, van Dreumel tot Ewijk.
        </p>
      </div>
    </section>
  );
}
