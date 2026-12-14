import React from 'react';
import { DIAGNOSTIC_SIGNS, RISK_ITEMS, TRUST_BAR_ITEMS } from '../data/landingData';
import type { ModalServiceType } from '../utils/booking';

interface TrustAndSafetySectionsProps {
  onOpenModal: (service?: ModalServiceType) => void;
}

export function TrustAndSafetySections({ onOpenModal }: TrustAndSafetySectionsProps) {
  return (
    <>
      {/* SECTION 04: Modern Trust Bar */}
      <section
        aria-label="Waarom kiezen voor Dak Schouw Vriendt"
        className="bg-surface border-b border-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md lg:gap-0 lg:divide-x lg:divide-outline-variant">
          {TRUST_BAR_ITEMS.map((item, idx) => (
            <div
              key={item.title}
              className={`flex items-center gap-gutter-md ${
                idx === 0
                  ? 'lg:pr-gutter-lg'
                  : idx === TRUST_BAR_ITEMS.length - 1
                  ? 'lg:pl-gutter-lg'
                  : 'lg:px-gutter-lg'
              }`}
            >
              <span className="w-12 h-12 rounded-md bg-sky-container text-royal flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  {item.icon}
                </span>
              </span>
              <div>
                <p className="font-title text-title-md text-on-surface">{item.title}</p>
                <p className="font-body text-body-sm text-on-surface-variant">{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 05: Danger & Warning Section (Asymmetric Royal Blue Split) */}
      <section className="bg-ink text-on-ink py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col items-start gap-gutter-lg">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-ink-surface border border-ink-muted/25 font-label text-label-sm text-on-ink">
              <span className="material-symbols-outlined text-[16px] text-ember" aria-hidden="true">
                shield
              </span>
              <span>Veiligheid &amp; Preventie</span>
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-ink text-balance">
              Waarom u het reinigen van uw schoorsteen niet mag uitstellen
            </h2>
            <p className="font-body text-body-lg text-ink-muted text-pretty">
              Een vervuilde schoorsteen kan ernstige risico&apos;s veroorzaken. Regelmatig
              onderhoud helpt problemen tijdig te herkennen en uw woning beter te beschermen.
            </p>
            <button
              type="button"
              onClick={() => onOpenModal('Schoorsteenvegen')}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-4 rounded bg-primary text-on-primary font-label text-label-lg hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-ink cursor-pointer"
            >
              <span>Laat uw schoorsteen tijdig controleren</span>
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            {RISK_ITEMS.map((risk) => (
              <article
                key={risk.title}
                className="bg-ink-surface border border-ink-muted/20 rounded-lg p-gutter-lg flex flex-col sm:flex-row items-start gap-gutter-md"
              >
                <span className="w-12 h-12 rounded-md bg-ink text-ember flex items-center justify-center shrink-0 border border-ink-muted/20">
                  <span className="material-symbols-outlined text-[26px]" aria-hidden="true">
                    {risk.icon}
                  </span>
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-headline-sm text-on-ink">{risk.title}</h3>
                  <p className="font-body text-body-md text-on-ink-surface text-pretty">
                    {risk.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06: Warning Signs / Diagnostics (2-Column Split Checklist) */}
      <section id="diagnose" className="py-16 lg:py-24 bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col items-start gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-sky-container text-on-sky-container font-label text-label-sm w-fit">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  search_check
                </span>
                <span>Snelle zelfcontrole</span>
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Wanneer is uw schoorsteen aan een onderhoudsbeurt toe?
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant">
                Herken tijdig deze vijf signalen van een vervuild of verstopt rookkanaal.
              </p>
            </div>

            <div
              role="alert"
              className="bg-error-container text-on-error-container border border-error rounded-lg p-gutter-md flex items-start gap-gutter-sm"
            >
              <span
                className="material-symbols-outlined text-[24px] shrink-0 mt-0.5"
                aria-hidden="true"
              >
                warning
              </span>
              <p className="font-body text-body-sm">
                <strong>Acuut gevaar?</strong> Slaat er plots rook binnen of vermoedt u
                koolmonoxide (CO)? Doof het vuur onmiddellijk, verlucht de ruimte, verlaat de
                woning en bel 112 vóór u onderhoud inplant.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenModal('Schoorsteenvegen')}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-4 rounded bg-primary text-on-primary font-label text-label-lg hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                calendar_month
              </span>
              <span>Plan uw schoorsteenveegbeurt</span>
            </button>
          </div>

          <div className="lg:col-span-7 bg-surface-container-low border border-outline-variant rounded-lg divide-y divide-outline-variant overflow-hidden">
            {DIAGNOSTIC_SIGNS.map((sign) => (
              <div key={sign.title} className="p-gutter-lg flex items-start gap-gutter-md">
                <span className="w-10 h-10 rounded bg-warning-container text-on-warning-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    {sign.icon}
                  </span>
                </span>
                <div className="flex flex-col gap-0.5">
                  <p className="font-title text-title-md text-on-surface">{sign.title}</p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {sign.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
