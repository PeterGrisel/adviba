import { productOrder, products, region } from '@/data/configurator';
import { siteUrl } from '@/lib/site';
import { ChevronDown } from 'lucide-react';

/**
 * Veelgestelde vragen met FAQPage-schema: vangt vraagzoekwoorden
 * ("wat kosten rolluiken") in Google én in AI-antwoorden. De
 * vanaf-prijzen komen overeen met de configurator (indicatief, incl. btw).
 */
const faqItems: { q: string; a: string }[] = [
  {
    q: 'Wat kosten rolluiken inclusief montage?',
    a: 'Rolluiken op maat zijn er vanaf € 895 per stuk, inclusief btw. De uiteindelijke prijs hangt af van de afmetingen, bediening (handbediend, elektrisch of smart) en opties zoals extra isolatie. Bereken in 2 minuten een indicatieve prijs met de configurator; de definitieve prijs volgt na een gratis inmeting aan huis.',
  },
  {
    q: 'Wat kost een screen (zonwering)?',
    a: 'Screens zijn er vanaf € 795 per stuk, inclusief btw. Elektrische bediening is standaard; solar (volledig draadloos) en smart-bediening met app zijn mogelijk. De prijs is indicatief en wordt definitief na een gratis inmeting.',
  },
  {
    q: 'Wat kosten horren op maat?',
    a: 'Horren op maat zijn er vanaf € 245 per stuk, inclusief btw. De prijs hangt af van het type (rolhor, plisséhor of schuifhor) en de afmetingen van het kozijn of de deur.',
  },
  {
    q: 'Wat kost een terrasoverkapping?',
    a: 'Een terrasoverkapping op maat is er vanaf € 3.495, inclusief btw. Opties zoals verlichting, terrasverwarming en zijwanden bepalen de uiteindelijke prijs. De installatie is inclusief fundering-check.',
  },
  {
    q: 'In welke dorpen werken jullie?',
    a: `Wij werken in het hele Land van Maas en Waal: ${region.villages.join(', ')} en directe omgeving. De showroom van adviba staat in Boven-Leeuwen; inmeting en montage doen we met eigen monteurs uit de streek.`,
  },
  {
    q: 'Is de prijs uit de configurator definitief?',
    a: 'Nee, de configurator geeft een indicatieve prijs inclusief btw, zodat je direct weet waar je aan toe bent. Na een gratis en vrijblijvende inmeting aan huis ontvang je de definitieve offerte van adviba.',
  },
];

export function Faq() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${siteUrl}/#faq`,
    mainEntity: faqItems.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  return (
    <section id="veelgestelde-vragen" className="border-t border-line bg-canvas">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
        <div className="mb-8 md:mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            Goed om te weten
          </div>
          <h2 className="mt-4 font-display text-[26px] font-semibold leading-tight tracking-tight text-ink md:text-[36px]">
            Veelgestelde <span className="font-slab italic font-normal text-accent">vragen</span>
          </h2>
        </div>

        {/* Vanaf-prijzen als echte HTML-tabel (tabel-snippets in Google/AI-antwoorden) */}
        <div className="mx-auto mb-8 max-w-3xl overflow-hidden rounded-2xl border border-line bg-surface md:mb-10">
          <table className="w-full text-left text-[14px] md:text-[15px]">
            <caption className="sr-only">Vanaf-prijzen per product, inclusief btw</caption>
            <thead>
              <tr className="border-b border-line text-[12px] uppercase tracking-[0.1em] text-ink-muted">
                <th scope="col" className="px-5 py-3 font-medium">
                  Product
                </th>
                <th scope="col" className="px-5 py-3 font-medium">
                  Vanaf-prijs
                </th>
                <th scope="col" className="hidden px-5 py-3 font-medium sm:table-cell">
                  Inclusief
                </th>
              </tr>
            </thead>
            <tbody>
              {productOrder.map((id) => {
                const p = products[id];
                return (
                  <tr key={id} className="border-b border-line last:border-b-0">
                    <th scope="row" className="px-5 py-3 font-semibold text-ink">
                      <a href="/#configureer" className="hover:text-accent">
                        {p.name}
                      </a>
                    </th>
                    <td className="px-5 py-3 text-ink">
                      &euro;&nbsp;{p.basePrice.toLocaleString('nl-NL')}
                    </td>
                    <td className="hidden px-5 py-3 text-ink-muted sm:table-cell">
                      btw &middot; gratis inmeting
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="border-t border-line px-5 py-3 text-[12px] text-ink-muted">
            Indicatieve vanaf-prijzen per stuk; de definitieve prijs volgt na een{' '}
            <a href="/#configureer" className="underline decoration-accent underline-offset-2">
              gratis inmeting aan huis
            </a>
            .
          </p>
        </div>

        <div className="mx-auto grid max-w-3xl gap-3">
          {faqItems.map(({ q, a }) => (
            <details
              key={q}
              className="group rounded-2xl border border-line bg-surface px-5 py-4 open:shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                <h3 className="text-[16px] font-semibold tracking-tight text-ink">{q}</h3>
                <ChevronDown
                  className="h-4 w-4 flex-none text-ink-muted transition-transform group-open:rotate-180"
                  strokeWidth={2}
                  aria-hidden
                />
              </summary>
              <p className="mt-3 text-[14px] leading-relaxed text-ink-muted md:text-[15px]">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
