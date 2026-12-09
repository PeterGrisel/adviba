'use client';

import { useId, useState } from 'react';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { brand } from '@/data/configurator';

/**
 * Lead-capture onderaan de pagina voor wie niet via de configurator wil:
 * korte vraag + contactgegevens, rechtstreeks naar adviba (zelfde
 * /api/lead-route als de configurator, zonder productconfiguratie).
 */
interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  postcode: string;
  subject: 'vraag' | 'showroom' | 'inmeting';
  message: string;
  consent: boolean;
}

const empty: FormState = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  postcode: '',
  subject: 'vraag',
  message: '',
  consent: false,
};

const subjects: { id: FormState['subject']; label: string; placeholder: string }[] = [
  {
    id: 'vraag',
    label: 'Vraag of offerte',
    placeholder: 'Bijv. rolluiken voor 3 ramen aan de achterzijde',
  },
  {
    id: 'showroom',
    label: 'Showroombezoek plannen',
    placeholder: 'Welke dag(deel) komt je uit? De showroom is elke donderdag op afspraak open.',
  },
  {
    id: 'inmeting',
    label: 'Gratis inmeting aan huis',
    placeholder: 'Om welke producten en hoeveel ramen/deuren gaat het ongeveer?',
  },
];

export function ContactCapture() {
  const [data, setData] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [honeypot, setHoneypot] = useState('');
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [failed, setFailed] = useState(false);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setData((d) => ({ ...d, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!data.firstName.trim()) next.firstName = 'Vul je voornaam in';
    if (!data.lastName.trim()) next.lastName = 'Vul je achternaam in';
    if (!/^\S+@\S+\.\S+$/.test(data.email)) next.email = 'Ongeldig e-mailadres';
    if (!/^[\d+\s()-]{8,}$/.test(data.phone)) next.phone = 'Vul een telefoonnummer in';
    if (!/^\d{4}\s?[a-zA-Z]{2}$/.test(data.postcode)) next.postcode = 'Bijv. 6657 KL';
    if (!data.message.trim()) next.message = 'Vertel kort waar we mee kunnen helpen';
    if (!data.consent) next.consent = 'Toestemming is nodig';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending || !validate()) return;
    setSending(true);
    setFailed(false);
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lead: {
            firstName: data.firstName,
            lastName: data.lastName,
            email: data.email,
            phone: data.phone,
            postcode: data.postcode,
            consent: data.consent,
          },
          message: `[${subjects.find((s) => s.id === data.subject)?.label}] ${data.message}`,
          company: honeypot,
          source: {
            page: window.location.href,
            referrer: document.referrer,
            query: window.location.search,
          },
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setDone(true);
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
        <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:gap-14">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-canvas px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
              Direct contact
            </div>
            <h2 className="mt-4 font-display text-[26px] font-semibold leading-tight tracking-tight text-ink md:text-[36px]">
              Liever direct een <span className="font-slab italic font-normal text-accent">vraag stellen?</span>
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-muted">
              Geen configurator nodig: laat je gegevens achter en adviba belt of mailt je terug.
              Meestal binnen één werkdag.
            </p>
            <div className="mt-6 flex flex-col gap-3 text-[14px]">
              <a
                href={brand.helpPhoneHref}
                className="inline-flex items-center gap-2.5 font-medium text-ink transition-colors hover:text-accent"
              >
                <Phone className="h-4 w-4 text-accent" strokeWidth={1.75} />
                {brand.helpPhone}
              </a>
              <span className="inline-flex items-center gap-2.5 text-ink-muted">
                <MessageCircle className="h-4 w-4 text-accent" strokeWidth={1.75} />
                Appen kan ook via de WhatsApp-knop bovenaan
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-canvas p-6 md:p-8">
            {done ? (
              <div role="status">
                <h3 className="font-display text-[22px] font-semibold text-ink">
                  Bedankt, je vraag is verstuurd!
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
                  Adviba neemt zo snel mogelijk contact met je op — meestal binnen één werkdag.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label>
                    Dit veld leeg laten
                    <input
                      tabIndex={-1}
                      name="extra_opmerking_x9" autoComplete="one-time-code" data-lpignore="true"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </label>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="Voornaam"
                    value={data.firstName}
                    onChange={(v) => update('firstName', v)}
                    error={errors.firstName}
                    autoComplete="given-name"
                  />
                  <Field
                    label="Achternaam"
                    value={data.lastName}
                    onChange={(v) => update('lastName', v)}
                    error={errors.lastName}
                    autoComplete="family-name"
                  />
                  <Field
                    label="E-mail"
                    type="email"
                    value={data.email}
                    onChange={(v) => update('email', v)}
                    error={errors.email}
                    autoComplete="email"
                  />
                  <Field
                    label="Telefoon"
                    type="tel"
                    value={data.phone}
                    onChange={(v) => update('phone', v)}
                    error={errors.phone}
                    autoComplete="tel"
                  />
                  <Field
                    label="Postcode"
                    value={data.postcode}
                    onChange={(v) => update('postcode', v.toUpperCase())}
                    error={errors.postcode}
                    autoComplete="postal-code"
                  />
                </div>
                <div>
                  <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                    Waarvoor neem je contact op?
                  </span>
                  <div className="mt-1.5 flex flex-wrap gap-2" role="radiogroup" aria-label="Onderwerp">
                    {subjects.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        role="radio"
                        aria-checked={data.subject === s.id}
                        onClick={() => update('subject', s.id)}
                        className={[
                          'h-9 rounded-full border px-4 text-[13px] font-medium transition-colors',
                          data.subject === s.id
                            ? 'border-accent bg-accent text-on-accent'
                            : 'border-line bg-surface text-ink hover:border-accent hover:text-accent',
                        ].join(' ')}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="text-[12px] font-medium uppercase tracking-[0.14em] text-ink-muted"
                  >
                    Waar kunnen we mee helpen?
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={data.message}
                    onChange={(e) => update('message', e.target.value)}
                    placeholder={subjects.find((s) => s.id === data.subject)?.placeholder}
                    className={[
                      'mt-1.5 w-full rounded-lg border bg-surface px-3.5 py-2.5 text-[15px] text-ink outline-none transition-colors',
                      errors.message
                        ? 'border-[#B4463B]'
                        : 'border-line hover:border-ink/40 focus:border-ink',
                    ].join(' ')}
                  />
                  {errors.message && (
                    <div className="mt-1 text-[12px] text-[#B4463B]">{errors.message}</div>
                  )}
                </div>

                <label className="flex cursor-pointer items-start gap-3 rounded-card border border-line bg-surface p-4">
                  <input
                    type="checkbox"
                    checked={data.consent}
                    onChange={(e) => update('consent', e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[rgb(var(--color-accent))]"
                  />
                  <span className="text-[14px] leading-relaxed text-ink">
                    Ik ga akkoord dat adviba contact met mij opneemt over mijn vraag. Zie de{' '}
                    <a
                      href="/privacy"
                      target="_blank"
                      rel="noopener"
                      className="underline underline-offset-2 hover:text-accent"
                      onClick={(e) => e.stopPropagation()}
                    >
                      privacyverklaring
                    </a>
                    .
                    {errors.consent && (
                      <span className="mt-1 block text-[12px] text-[#B4463B]">
                        {errors.consent}
                      </span>
                    )}
                  </span>
                </label>

                {failed && (
                  <p
                    role="alert"
                    className="rounded-card border border-[#B4463B]/40 bg-[#B4463B]/5 p-4 text-[14px] leading-relaxed text-ink"
                  >
                    Versturen lukte niet. Bel of mail ons gerust direct:{' '}
                    <a href={brand.helpPhoneHref} className="font-semibold underline">
                      {brand.helpPhone}
                    </a>{' '}
                    of{' '}
                    <a href={`mailto:${brand.email}`} className="font-semibold underline">
                      {brand.email}
                    </a>
                    .
                  </p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  aria-busy={sending}
                  className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 text-[15px] font-semibold text-on-accent transition-all hover:brightness-110 disabled:cursor-wait disabled:opacity-70 sm:w-auto"
                >
                  {sending ? 'Versturen…' : 'Stuur mijn vraag'}
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={2}
                  />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

interface FieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  error?: string;
  autoComplete?: string;
}

function Field({ label, value, onChange, type = 'text', error, autoComplete }: FieldProps) {
  const id = useId();
  return (
    <div>
      <label
        htmlFor={id}
        className="text-[12px] font-medium uppercase tracking-[0.14em] text-ink-muted"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        className={[
          'mt-1.5 h-11 w-full rounded-lg border bg-surface px-3.5 text-[15px] text-ink outline-none transition-colors',
          error ? 'border-[#B4463B]' : 'border-line hover:border-ink/40 focus:border-ink',
        ].join(' ')}
      />
      {error && <div className="mt-1 text-[12px] text-[#B4463B]">{error}</div>}
    </div>
  );
}
