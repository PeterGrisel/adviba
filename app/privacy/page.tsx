import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';
import { brand } from '@/data/configurator';

export const metadata: Metadata = {
  title: 'Privacyverklaring',
  description:
    'Hoe adviba omgaat met je gegevens wanneer je een prijsindicatie of contactaanvraag verstuurt via maasenwaalzonwering.nl.',
  alternates: { canonical: '/privacy' },
  robots: { index: true, follow: true },
};

const updated = '9 december 2026';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-[20px] font-semibold text-ink">{title}</h2>
      <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-ink/80">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-canvas">
      <div className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-[14px] font-medium text-ink/70 hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Terug naar de site
        </a>

        <h1 className="mt-8 font-display text-[32px] font-bold leading-tight text-ink md:text-[40px]">
          Privacyverklaring
        </h1>
        <p className="mt-3 text-[15px] text-ink/60">Laatst bijgewerkt: {updated}</p>

        <p className="mt-6 text-[16px] leading-relaxed text-ink/80">
          Maas en Waal Zonwering is een streekmerk van adviba, gevestigd aan de {brand.address},{' '}
          {brand.postalCity}. Wij gaan zorgvuldig om met je
          persoonsgegevens en houden ons aan de Algemene Verordening Gegevensbescherming (AVG). In
          deze verklaring lees je welke gegevens we verwerken, waarom, en welke rechten je hebt.
        </p>

        <Section title="Welke gegevens we verzamelen">
          <p>
            Alleen wat je zelf invult wanneer je via deze website een prijsindicatie of
            contactaanvraag verstuurt:
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Voor- en achternaam</li>
            <li>E-mailadres en telefoonnummer</li>
            <li>Postcode</li>
            <li>
              Je bericht en, bij een prijsindicatie, de door jou gekozen productconfiguratie met de
              bijbehorende indicatieprijs
            </li>
          </ul>
          <p>
            Bezoek je de site alleen, dan verzamelen we geen persoonsgegevens. We gebruiken{' '}
            <strong>geen tracking-cookies</strong> en geen advertentiepixels.
          </p>
        </Section>

        <Section title="Waarvoor we je gegevens gebruiken">
          <p>
            Uitsluitend om contact met je op te nemen over je aanvraag: het beantwoorden van je
            vraag, het inplannen van een vrijblijvende inmeting of showroombezoek en het opstellen
            van een offerte. De grondslag is de uitvoering van de (precontractuele) overeenkomst en
            de toestemming die je geeft bij het versturen van het formulier. We gebruiken je
            gegevens niet voor nieuwsbrieven of andere marketing en verkopen ze nooit aan derden.
          </p>
        </Section>

        <Section title="Wie je gegevens verwerken">
          <p>
            Je aanvraag komt per e-mail binnen bij adviba ({brand.email}). Daarbij schakelen we
            twee verwerkers in die uitsluitend in onze opdracht handelen:
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              <strong>Vercel</strong> — hosting van deze website en privacyvriendelijke,
              cookieloze bezoekersstatistieken (geaggregeerd, zonder profielen of identificatie van
              individuele bezoekers)
            </li>
            <li>
              <strong>Resend</strong> — het technisch versturen van de aanvraag als e-mail naar
              adviba
            </li>
          </ul>
        </Section>

        <Section title="Hoe lang we je gegevens bewaren">
          <p>
            We bewaren je aanvraag zo lang als nodig is om deze af te handelen. Leidt je aanvraag
            niet tot een opdracht, dan verwijderen we je gegevens uiterlijk 12 maanden na het
            laatste contact. Word je klant, dan bewaren we de gegevens die nodig zijn voor de
            opdracht en de wettelijke (fiscale) bewaarplicht van 7 jaar.
          </p>
        </Section>

        <Section title="Cookies en statistieken">
          <p>
            Deze website plaatst geen tracking-cookies. Voor bezoekersstatistieken gebruiken we
            Vercel Web Analytics: die werkt zonder cookies, slaat geen IP-adressen op en volgt je
            niet over andere websites. Daarom zie je op deze site ook geen cookiebanner.
          </p>
        </Section>

        <Section title="Je rechten">
          <p>
            Je hebt het recht op inzage, correctie en verwijdering van je gegevens, het recht om je
            toestemming in te trekken en het recht op beperking van of bezwaar tegen de verwerking.
            Mail daarvoor naar{' '}
            <a href={`mailto:${brand.email}`} className="font-medium text-accent underline underline-offset-2">
              {brand.email}
            </a>{' '}
            of bel {brand.helpPhone}. Ben je niet tevreden over hoe we met je gegevens omgaan, dan
            kun je een klacht indienen bij de Autoriteit Persoonsgegevens.
          </p>
        </Section>

        <Section title="Contact">
          <p>
            adviba — {brand.name} {brand.suffix}
            <br />
            {brand.address}, {brand.postalCity}
            <br />
            {brand.email} · {brand.helpPhone}
          </p>
        </Section>
      </div>
    </main>
  );
}
