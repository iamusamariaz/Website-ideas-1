import React, { useState } from 'react';
import {
  ABOUT_IMAGE_URL,
  ABOUT_SPECIALTIES,
  CUSTOMER_REVIEWS,
  FAQ_ITEMS,
  PRICING_TIERS,
} from '../data/landingData';
import type { ModalServiceType } from '../utils/booking';

interface PricingAndProofSectionsProps {
  onOpenModal: (
    service?: ModalServiceType,
    addons?: { inspectie?: boolean; dakgoten?: boolean }
  ) => void;
}

export function PricingAndProofSections({ onOpenModal }: PricingAndProofSectionsProps) {
  const [aboutImgFailed, setAboutImgFailed] = useState(false);

  return (
    <>
      {/* SECTION 07: Pricing Section (Modern Conversion Tiers) */}
      <section
        id="tarieven"
        className="py-16 lg:py-24 bg-surface-container-low border-b border-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-sm">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-sky-container text-on-sky-container font-label text-label-sm mx-auto">
              <span>Transparante prijzen</span>
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Onze tarieven voor schoorsteenonderhoud
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-balance">
              Duidelijke vanaf-prijzen zonder verrassingen. Kies het pakket dat bij uw woning past.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {PRICING_TIERS.map((tier) =>
              tier.featured ? (
                <article
                  key={tier.title}
                  className="bg-surface border-2 border-royal rounded-lg overflow-hidden flex flex-col justify-between h-full shadow-lg"
                >
                  <div>
                    <div className="bg-royal text-on-royal px-gutter-xl py-2.5 flex items-center justify-between gap-2">
                      <span className="font-label text-label-sm uppercase tracking-wider">
                        {tier.kicker}
                      </span>
                      {tier.badge && (
                        <span className="px-2 py-0.5 rounded bg-sky-container text-on-sky-container font-label text-label-sm">
                          {tier.badge}
                        </span>
                      )}
                    </div>
                    <div className="p-gutter-xl flex flex-col gap-gutter-md">
                      <h3 className="font-headline text-headline-md text-on-surface lg:min-h-[68px] flex items-end">
                        {tier.title}
                      </h3>
                      <div className="bg-sky-container border border-outline-variant rounded-md px-gutter-md py-3 flex items-center gap-1.5">
                        <span className="font-body text-body-sm text-on-sky-container">vanaf</span>
                        <span className="font-headline text-display-lg-mobile md:text-display-lg text-on-sky-container tabular-nums">
                          {tier.price}
                        </span>
                      </div>
                      <ul className="flex flex-col gap-gutter-sm pt-2">
                        {tier.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-gutter-sm font-body text-body-md text-on-surface"
                          >
                            <span
                              className="material-symbols-outlined text-success text-[20px] mt-0.5 shrink-0"
                              aria-hidden="true"
                            >
                              check_circle
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <footer className="px-gutter-xl pb-gutter-xl">
                    <button
                      type="button"
                      onClick={() => onOpenModal(tier.service, tier.addons)}
                      className="w-full inline-flex items-center justify-center px-gutter-lg py-4 rounded bg-primary text-on-primary font-label text-label-lg hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 cursor-pointer"
                    >
                      <span>AFSPRAAK MAKEN</span>
                    </button>
                  </footer>
                </article>
              ) : (
                <article
                  key={tier.title}
                  className="bg-surface border border-outline-variant rounded-lg p-gutter-xl flex flex-col justify-between gap-gutter-lg h-full"
                >
                  <div className="flex flex-col gap-gutter-md">
                    <header className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-label text-label-sm text-on-surface-variant uppercase tracking-wider">
                        {tier.kicker}
                      </span>
                    </header>
                    <h3 className="font-headline text-headline-md text-on-surface lg:min-h-[68px] flex items-end">
                      {tier.title}
                    </h3>
                    <div className="bg-surface-container-low border border-outline-variant rounded-md px-gutter-md py-3 flex items-center gap-1.5">
                      <span className="font-body text-body-sm text-on-surface-variant">vanaf</span>
                      <span className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface tabular-nums">
                        {tier.price}
                      </span>
                    </div>
                    <ul className="flex flex-col gap-gutter-sm pt-2">
                      {tier.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-gutter-sm font-body text-body-md text-on-surface"
                        >
                          <span
                            className="material-symbols-outlined text-success text-[20px] mt-0.5 shrink-0"
                            aria-hidden="true"
                          >
                            check_circle
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <footer>
                    <button
                      type="button"
                      onClick={() => onOpenModal(tier.service, tier.addons)}
                      className="w-full inline-flex items-center justify-center px-gutter-lg py-4 rounded bg-primary text-on-primary font-label text-label-lg hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 cursor-pointer"
                    >
                      <span>AFSPRAAK MAKEN</span>
                    </button>
                  </footer>
                </article>
              )
            )}
          </div>
        </div>
      </section>

      {/* SECTION 08: Verified Customer Reviews (Trustpilot 4,9 uit 214 reviews) */}
      <section id="reviews" className="py-16 lg:py-24 bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="bg-ink text-on-ink rounded-lg p-gutter-lg sm:p-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-ink">
                Wat onze klanten over ons zeggen
              </h2>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <div className="flex items-center text-ember" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <span
                      key={idx}
                      className="material-symbols-outlined material-filled text-[22px]"
                    >
                      star
                    </span>
                  ))}
                </div>
                <span className="font-label text-label-lg text-on-ink tabular-nums">4,9 / 5</span>
                <span className="font-body text-body-md text-ink-muted tabular-nums">
                  · Gebaseerd op 214 Trustpilot reviews
                </span>
              </div>
            </div>

            <a
              href="#reviews"
              className="inline-flex items-center justify-center gap-1.5 px-gutter-lg py-3 rounded bg-ink-surface border border-ink-muted/30 font-label text-label-md text-on-ink hover:opacity-90 shrink-0"
            >
              <span>Bekijk alle reviews</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {CUSTOMER_REVIEWS.map((review) => (
              <article
                key={review.author}
                className="bg-surface-container-low border border-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md h-full"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center text-ember" aria-label="5 van 5 sterren">
                      {[0, 1, 2, 3, 4].map((idx) => (
                        <span
                          key={idx}
                          className="material-symbols-outlined material-filled text-[18px]"
                          aria-hidden="true"
                        >
                          star
                        </span>
                      ))}
                    </div>
                    <span className="font-label text-label-sm text-success">Geverifieerd</span>
                  </div>
                  <p className="font-body text-body-md text-on-surface text-pretty">
                    {review.quote}
                  </p>
                </div>
                <header className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between gap-gutter-sm">
                  <h3 className="font-title text-title-md text-on-surface">{review.author}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">{review.date}</p>
                </header>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 09: About / Regional Craftsmanship */}
      <section
        id="over-ons"
        className="py-16 lg:py-24 bg-surface-container-low border-b border-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5">
            <div className="rounded-lg overflow-hidden border border-outline-variant bg-surface shadow-sm">
              {!aboutImgFailed ? (
                <img
                  src={ABOUT_IMAGE_URL}
                  alt="Ervaren vakman van Dak Schouw Vriendt bij een Belgische bakstenen schouw"
                  referrerPolicy="no-referrer"
                  onError={() => setAboutImgFailed(true)}
                  className="w-full aspect-[4/3] object-cover"
                />
              ) : (
                <div className="w-full aspect-[4/3] bg-gradient-to-br from-ink via-royal to-[#1e4088] relative overflow-hidden flex flex-col justify-end p-6">
                  <svg
                    viewBox="0 0 480 360"
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full"
                  >
                    <defs>
                      <pattern id="aboutTiles" width="32" height="22" patternUnits="userSpaceOnUse">
                        <path
                          d="M0 11 Q8 18 16 11 Q24 18 32 11"
                          fill="none"
                          stroke="#B2C5FF"
                          strokeOpacity="0.22"
                          strokeWidth="1.5"
                        />
                      </pattern>
                    </defs>
                    {/* Sky grid */}
                    <g stroke="#B2C5FF" strokeOpacity="0.1" strokeWidth="1">
                      <line x1="0" y1="90" x2="480" y2="90" />
                      <line x1="0" y1="180" x2="480" y2="180" />
                      <line x1="240" y1="0" x2="240" y2="360" />
                    </g>
                    {/* Pitched roof */}
                    <polygon points="0,360 220,145 480,320 480,360" fill="#102452" />
                    <polygon points="0,360 220,145 480,320 480,360" fill="url(#aboutTiles)" />
                    <polyline
                      points="0,360 220,145 480,320"
                      fill="none"
                      stroke="#E07A2B"
                      strokeWidth="4"
                    />
                    {/* Brick chimney with flue & lead flashing */}
                    <rect
                      x="255"
                      y="72"
                      width="84"
                      height="148"
                      rx="3"
                      fill="#C2410C"
                      fillOpacity="0.88"
                      stroke="#FFEDE8"
                      strokeOpacity="0.45"
                      strokeWidth="2"
                    />
                    {/* Masonry courses */}
                    <g stroke="#FFEDE8" strokeOpacity="0.25" strokeWidth="1.5">
                      <line x1="255" y1="102" x2="339" y2="102" />
                      <line x1="255" y1="132" x2="339" y2="132" />
                      <line x1="255" y1="162" x2="339" y2="162" />
                      <line x1="297" y1="72" x2="297" y2="102" />
                      <line x1="276" y1="102" x2="276" y2="132" />
                      <line x1="318" y1="102" x2="318" y2="132" />
                      <line x1="297" y1="132" x2="297" y2="162" />
                    </g>
                    {/* Chimney crown & pots */}
                    <rect x="247" y="62" width="100" height="12" rx="2" fill="#E7F2FF" />
                    <rect x="268" y="38" width="22" height="24" rx="2" fill="#B2C5FF" />
                    <rect x="304" y="38" width="22" height="24" rx="2" fill="#B2C5FF" />
                    {/* Lead flashing collar */}
                    <polygon points="246,204 348,204 358,228 238,228" fill="#6F778E" />
                    {/* Inspection check badge */}
                    <circle cx="132" cy="128" r="34" fill="#1B6E3A" fillOpacity="0.92" />
                    <path
                      d="M118 128 L128 138 L148 116"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div className="relative z-10 bg-ink/85 backdrop-blur-xs border border-ink-muted/25 rounded-md px-4 py-3 text-on-ink">
                    <div className="font-headline text-title-md">Dak &amp; Schoorsteen Vakmanschap</div>
                    <div className="font-body text-body-sm text-ink-muted">
                      Schoorsteenvegen · Loodwerk · Flexim · Dakgoten
                    </div>
                  </div>
                </div>
              )}
              <div className="p-gutter-md bg-royal text-on-royal flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-md">Ervaren vakmensen uit uw regio</span>
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  verified
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col items-start gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Vakmanschap uit uw regio, met oog voor uw woning.
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Dak Schouw Vriendt is uw gevestigde partner voor schoorsteenonderhoud en dakwerken in
              België. Onze vakmensen combineren grondig schoorsteenvegen met echte kennis van
              pannen, leien, loodwerk en dakgoten.
            </p>
            <p className="font-title text-title-md text-on-surface bg-surface border-l-4 border-royal rounded-r px-gutter-md py-3 w-full">
              &ldquo;Geen rommel, proper gewerkt en duidelijke afspraken.&rdquo;
            </p>

            <div className="w-full pt-2 grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
              {ABOUT_SPECIALTIES.map((spec) => (
                <div
                  key={spec.label}
                  className="bg-surface border border-outline-variant rounded-md p-3.5 flex items-center gap-gutter-sm"
                >
                  <span className="material-symbols-outlined text-royal text-[20px]" aria-hidden="true">
                    {spec.icon}
                  </span>
                  <span className="font-label text-label-md text-on-surface">{spec.label}</span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenModal('Schoorsteenvegen')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-primary text-on-primary font-label text-label-lg hover:opacity-95 transition-colors duration-state-change cursor-pointer"
              >
                <span>Afspraak maken</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: FAQ Accordion (2-Column Modern Split) */}
      <section id="faq" className="py-16 lg:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Veelgestelde vragen over schoorsteenvegen
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Duidelijke antwoorden op de meest gestelde vragen van Belgische woningeigenaars.
            </p>
            <div className="bg-sky-container text-on-sky-container border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
              <p className="font-title text-title-md">Klaar om uw schoorsteen te laten vegen?</p>
              <p className="font-body text-body-sm">
                Plan uw afspraak in minder dan een minuut en ontvang uw bevestiging per mail.
              </p>
              <button
                type="button"
                onClick={() => onOpenModal('Schoorsteenvegen')}
                className="mt-1 inline-flex items-center justify-center px-gutter-md py-3 rounded bg-primary text-on-primary font-label text-label-md hover:opacity-95 cursor-pointer"
              >
                Afspraak maken
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-gutter-sm">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.question}
                name="faq-home"
                open={item.defaultOpen}
                className="group bg-surface-container-low border border-outline-variant rounded-md"
              >
                <summary className="flex items-center justify-between gap-gutter-md p-gutter-lg cursor-pointer list-none font-title text-title-md text-on-surface rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                  <span>{item.question}</span>
                  <span
                    className="material-symbols-outlined text-on-surface-variant transition-transform duration-state-change group-open:rotate-180 shrink-0"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </summary>
                <div className="px-gutter-lg pb-gutter-lg pt-3 border-t border-outline-variant">
                  <p className="font-body text-body-md text-on-surface-variant">{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11: Final CTA Banner */}
      <section className="bg-ink text-on-ink py-16 lg:py-24 border-b border-ink-surface">
        <div className="max-w-4xl mx-auto px-gutter-md lg:px-gutter-lg text-center flex flex-col items-center gap-gutter-lg">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-sky-container text-on-sky-container font-label text-label-sm">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              local_fire_department
            </span>
            <span>Stookseizoen geopend</span>
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-ink text-balance">
            Wacht niet tot het stookseizoen begint. Plan uw afspraak vandaag.
          </h2>
          <p className="font-body text-body-lg text-ink-muted max-w-2xl text-pretty">
            Voorkom onnodige risico&apos;s en laat uw schoorsteen tijdig onderhouden.
          </p>
          <button
            type="button"
            onClick={() => onOpenModal('Schoorsteenvegen')}
            className="btn-shimmer inline-flex items-center justify-center gap-gutter-sm px-8 py-4 rounded bg-primary text-on-primary font-label text-label-lg hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-ink cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              calendar_month
            </span>
            <span>DIRECT AFSPRAAK MAKEN</span>
          </button>
        </div>
      </section>
    </>
  );
}
