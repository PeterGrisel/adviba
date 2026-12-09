import { Star } from 'lucide-react';

/**
 * Social proof van het Google-bedrijfsprofiel van adviba. Cijfers
 * handmatig bijwerken als de stand verandert; quotes zijn echte
 * Google-reviews (letterlijk citeren, niet verzinnen).
 * Bewust géén aggregateRating-schema: Google negeert/bestraft markup
 * van reviews die van Google zelf komen.
 */
const rating = 4.3;
const reviewCount = 24;
const mapsUrl =
  'https://www.google.com/maps/search/?api=1&query=Adviba%20Daglichtoplossingen%20Expeditieweg%20Boven-Leeuwen';
/** Deelbare reviewlink; /review op dit domein stuurt hiernaar door. */
const reviewUrl = 'https://g.page/r/CWfsdA33NR1BEBM/review';
/**
 * Letterlijke citaten uit Google-reviews van adviba (opgehaald 9-12-2026);
 * (…) markeert een ingekorte passage. Niet herschrijven of verzinnen.
 */
const quotes: { text: string; author: string }[] = [
  {
    text: 'Een appje naar Adviba en binnen een uur was het opgelost. (…) Adviba is een echte aanrader !!!!',
    author: 'Gerard en Lilian Lamers',
  },
  {
    text: 'Top gedaan, afspraak is afspraak en alles keurig en netjes gemonteerd. Ook de service is top. (…) Bedankt, zeker aanbevolen.',
    author: 'Jan-Willem Alberts',
  },
  {
    text: 'Super service door dit bedrijf! Rolluiken keurig geplaatst door ervaren medewerkers. Correcte levertijd en eigenaar komt alle afspraken prima na. Aanrader!',
    author: 'Richard De Ruiter',
  },
  {
    text: 'Klantgericht, heel persoonlijk, advies op maat en kwaliteit! Zeer vriendelijk, ervaren en vakkundig. Mooie showroom waar alle materialen en producten getoond en gedemonstreerd worden.',
    author: 'Maurice Hermse',
  },
  {
    text: 'Onlangs rolluik laten plaatsen voor kamerraam. Zeer prettig contact en vakkundige plaatsing. Zeker een aanrader.',
    author: 'Martin Tromp',
  },
  {
    text: 'Prettig contact, producten van goede kwaliteit en kundige montage. Zeer tevreden!',
    author: 'Robin Scholte',
  },
  {
    text: 'Erg fijn bedrijf, correct en zeer netjes. Vanaf het inmeten tot het plaatsen van onze schermen. Top bedrijf',
    author: 'Ewald Janssen',
  },
  {
    text: 'Prachtige rolluiken, met afstandsbediening en opgeladen door de zon, geruisloos en super design.',
    author: 'Ludwig van Dijk',
  },
];

export function ReviewsBand() {
  return (
    <section className="border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-12">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1" aria-hidden>
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  className={
                    i <= Math.round(rating)
                      ? 'h-5 w-5 fill-accent text-accent'
                      : 'h-5 w-5 text-line'
                  }
                  strokeWidth={1.5}
                />
              ))}
            </div>
            <p className="text-[15px] text-ink">
              <span className="font-semibold">{rating.toString().replace('.', ',')}</span> op Google{' '}
              <span className="text-ink-muted">· {reviewCount} reviews voor adviba</span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={reviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-accent px-5 text-[14px] font-semibold text-on-accent transition-colors hover:bg-accent-bright"
            >
              <Star className="h-4 w-4 fill-on-accent text-on-accent" strokeWidth={1.5} aria-hidden />
              Review achterlaten
            </a>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center rounded-full border border-line bg-canvas px-5 text-[14px] font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
            >
              Bekijk alle reviews
            </a>
          </div>
        </div>

        {/* Scan & review: QR voor in de showroom of bij de klant aan tafel */}
        <div className="mt-8 flex flex-col items-start gap-5 rounded-2xl border border-line bg-canvas p-5 sm:flex-row sm:items-center">
          <img
            src="/media/qr-review.png"
            alt="QR-code naar het Google-reviewformulier van adviba"
            width={112}
            height={112}
            loading="lazy"
            className="h-28 w-28 rounded-xl border border-line bg-white p-2"
          />
          <div>
            <h3 className="font-display text-[17px] font-semibold text-ink">
              Net iets laten plaatsen? Scan &amp; review
            </h3>
            <p className="mt-1 max-w-xl text-[14px] leading-relaxed text-ink-muted">
              Scan de code met je telefoon of ga naar{' '}
              <a
                href="/review"
                className="font-medium text-accent underline decoration-accent/40 underline-offset-2"
              >
                maasenwaalzonwering.nl/review
              </a>{' '}
              en laat in 1 minuut een Google-review achter. Daar help je ons en je buren in Maas en
              Waal enorm mee.
            </p>
          </div>
        </div>

        {quotes.length > 0 && (
          <div
            className="group relative mt-8 overflow-hidden"
            style={{
              maskImage:
                'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
            }}
          >
            <div className="animate-reviews-marquee flex w-max gap-4">
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  className="flex gap-4 pr-4"
                  aria-hidden={copy === 1 || undefined}
                >
                  {quotes.map(({ text, author }) => (
                    <figure
                      key={author}
                      className="w-[300px] flex-none rounded-2xl border border-line bg-canvas p-5 sm:w-[340px]"
                    >
                      <div className="flex items-center gap-1" aria-hidden>
                        {[1, 2, 3, 4, 5].map((i) => (
                          <Star key={i} className="h-3.5 w-3.5 fill-accent text-accent" strokeWidth={1.5} />
                        ))}
                      </div>
                      <blockquote className="mt-3 text-[14px] leading-relaxed text-ink">
                        &ldquo;{text}&rdquo;
                      </blockquote>
                      <figcaption className="mt-3 text-[13px] font-medium text-ink-muted">
                        {author} · Google-review
                      </figcaption>
                    </figure>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
