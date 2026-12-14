import React, { useState } from 'react';
import { HERO_IMAGE_URL, HERO_SERVICES } from '../data/landingData';
import type { HeroServiceKey } from '../utils/booking';

interface HeroSectionProps {
  onQuickSubmit: (params: {
    selectedService: HeroServiceKey;
    postcode: string;
    email: string;
  }) => void;
}

export function HeroSection({ onQuickSubmit }: HeroSectionProps) {
  const [selectedService, setSelectedService] = useState<HeroServiceKey>('Schoorsteenvegen');
  const [postcode, setPostcode] = useState('');
  const [email, setEmail] = useState('');
  const [imageFailed, setImageFailed] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onQuickSubmit({
      selectedService,
      postcode: postcode.trim(),
      email: email.trim(),
    });
  };

  return (
    <section className="relative overflow-hidden bg-ink border-b border-ink-surface">
      {!imageFailed ? (
        <img
          src={HERO_IMAGE_URL}
          alt="Belgische vakmensen reinigen een schoorsteen op een pannendak"
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-ink via-[#152e63] to-[#1e3f85] overflow-hidden"
        >
          <svg
            viewBox="0 0 1440 720"
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full opacity-45"
          >
            <defs>
              <linearGradient id="skyGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#102452" />
                <stop offset="65%" stopColor="#1A3673" />
                <stop offset="100%" stopColor="#0284C7" stopOpacity="0.45" />
              </linearGradient>
              <linearGradient id="roofSlope" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#264588" />
                <stop offset="100%" stopColor="#122757" />
              </linearGradient>
              <pattern id="roofTiles" width="44" height="28" patternUnits="userSpaceOnUse">
                <path
                  d="M0 14 Q11 22 22 14 Q33 22 44 14 M0 28 Q11 36 22 28 Q33 36 44 28"
                  fill="none"
                  stroke="#93C5FD"
                  strokeOpacity="0.18"
                  strokeWidth="1.5"
                />
              </pattern>
            </defs>
            <rect width="1440" height="720" fill="url(#skyGlow)" />
            {/* Subtle architectural grid lines */}
            <g stroke="#B2C5FF" strokeOpacity="0.08" strokeWidth="1">
              <line x1="0" y1="180" x2="1440" y2="180" />
              <line x1="0" y1="360" x2="1440" y2="360" />
              <line x1="0" y1="540" x2="1440" y2="540" />
              <line x1="920" y1="0" x2="920" y2="720" />
              <line x1="1180" y1="0" x2="1180" y2="720" />
            </g>
            {/* Belgian gabled roof silhouette on right */}
            <polygon points="560,720 1020,250 1440,560 1440,720" fill="url(#roofSlope)" />
            <polygon points="560,720 1020,250 1440,560 1440,720" fill="url(#roofTiles)" />
            <polyline
              points="560,720 1020,250 1440,560"
              fill="none"
              stroke="#E07A2B"
              strokeOpacity="0.55"
              strokeWidth="4"
            />
            {/* Brick chimney stack & cap */}
            <rect x="960" y="130" width="96" height="175" rx="3" fill="#1E3A7A" stroke="#B2C5FF" strokeOpacity="0.35" strokeWidth="2" />
            <rect x="950" y="122" width="116" height="14" rx="2" fill="#E07A2B" fillOpacity="0.8" />
            <rect x="980" y="96" width="22" height="26" fill="#B2C5FF" fillOpacity="0.35" />
            <rect x="1014" y="96" width="22" height="26" fill="#B2C5FF" fillOpacity="0.35" />
            {/* Subtle rising clean air arcs */}
            <path
              d="M991 84 C984 62, 1004 46, 995 24"
              fill="none"
              stroke="#E7F2FF"
              strokeOpacity="0.3"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M1025 84 C1018 62, 1038 46, 1029 24"
              fill="none"
              stroke="#E7F2FF"
              strokeOpacity="0.25"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(16, 36, 82, 0.95) 0%, rgba(16, 36, 82, 0.88) 58%, rgba(16, 36, 82, 0.56) 100%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7 flex flex-col items-start gap-gutter-lg text-on-ink">
          <span className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded bg-sky-container text-on-sky-container font-label text-label-sm">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              verified
            </span>
            <span>Ervaren vakmensen voor dak- en schoorsteenwerken</span>
          </span>

          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-ink text-balance">
            Schoorsteen laten vegen? Voorkom gevaar en bescherm uw woning.
          </h1>

          <p className="font-body text-body-lg text-on-ink max-w-prose text-pretty">
            Laat uw schoorsteen professioneel reinigen en ontvang, indien van toepassing, een
            officieel veegattest voor uw verzekering.
          </p>

          <ul className="flex flex-col gap-gutter-sm">
            <li className="flex items-center gap-gutter-sm font-body text-body-md text-on-ink">
              <span
                className="material-symbols-outlined text-ember text-[20px] shrink-0"
                aria-hidden="true"
              >
                check_circle
              </span>
              <span>Officieel veegattest waar van toepassing.</span>
            </li>
            <li className="flex items-center gap-gutter-sm font-body text-body-md text-on-ink">
              <span
                className="material-symbols-outlined text-ember text-[20px] shrink-0"
                aria-hidden="true"
              >
                check_circle
              </span>
              <span>Proper gewerkt, zonder onnodige roetoverlast.</span>
            </li>
            <li className="flex items-center gap-gutter-sm font-body text-body-md text-on-ink">
              <span
                className="material-symbols-outlined text-ember text-[20px] shrink-0"
                aria-hidden="true"
              >
                check_circle
              </span>
              <span>Ervaren vakmensen uit uw regio.</span>
            </li>
          </ul>

          <div className="flex flex-wrap items-center gap-gutter-md pt-1">
            <div className="flex items-center gap-2 px-gutter-md py-2.5 rounded bg-ink-surface border border-ink-muted/30">
              <span className="font-body text-body-sm text-ink-muted">Schoorsteenvegen</span>
              <span className="font-headline text-headline-sm text-on-ink tabular-nums">
                va. € 75
              </span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <div className="flex items-center text-ember" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <span
                    key={idx}
                    className="material-symbols-outlined material-filled text-[18px]"
                  >
                    star
                  </span>
                ))}
              </div>
              <span className="font-label text-label-md text-on-ink tabular-nums">
                4,9 / 5 · 214 Trustpilot reviews
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <form
            onSubmit={handleSubmit}
            className="bg-surface text-on-surface rounded-lg border border-outline-variant shadow-2xl p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-md"
          >
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-headline-sm text-on-surface">
                Plan uw afspraak in 30 seconden
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Kies uw gewenste dienst en ontvang meteen uw voorstel.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-sm" role="radiogroup" aria-label="Kies uw dienst">
              {HERO_SERVICES.map((svc) => {
                const isSelected = selectedService === svc.key;
                return (
                  <button
                    key={svc.key}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedService(svc.key)}
                    className={`w-full text-left p-3.5 rounded-md flex items-center justify-between gap-gutter-sm transition-colors duration-state-change cursor-pointer ${
                      isSelected
                        ? 'border-2 border-royal bg-sky-container'
                        : 'border border-outline-variant bg-surface-container-low hover:border-royal'
                    }`}
                  >
                    <span className="flex items-center gap-gutter-sm min-w-0">
                      <span
                        className={`w-9 h-9 rounded flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'bg-royal text-on-royal'
                            : 'bg-surface border border-outline-variant text-royal'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                          {svc.icon}
                        </span>
                      </span>
                      <span className="flex flex-col">
                        <span className="font-title text-title-md text-on-surface leading-tight">
                          {svc.title}
                        </span>
                        <span className="font-body text-body-sm text-on-surface-variant">
                          {svc.subtitle}
                        </span>
                      </span>
                    </span>
                    <span className="font-headline text-title-md text-on-surface tabular-nums shrink-0">
                      {svc.price}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
              <div className="sm:col-span-1">
                <label
                  htmlFor="hero-postcode"
                  className="block font-label text-label-sm text-on-surface mb-1"
                >
                  Postcode *
                </label>
                <input
                  id="hero-postcode"
                  type="text"
                  inputMode="numeric"
                  maxLength={4}
                  pattern="[0-9]{4}"
                  required
                  value={postcode}
                  onChange={(e) => setPostcode(e.target.value)}
                  placeholder="bv. 9000"
                  className="w-full rounded border border-outline-variant bg-surface px-3 py-2 text-on-surface font-body text-body-md focus:outline-none focus:border-royal focus:ring-1 focus:ring-royal"
                />
              </div>
              <div className="sm:col-span-2">
                <label
                  htmlFor="hero-email"
                  className="block font-label text-label-sm text-on-surface mb-1"
                >
                  E-mailadres *
                </label>
                <input
                  id="hero-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jan@voorbeeld.be"
                  className="w-full rounded border border-outline-variant bg-surface px-3 py-2 text-on-surface font-body text-body-md focus:outline-none focus:border-royal focus:ring-1 focus:ring-royal"
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn-shimmer w-full inline-flex items-center justify-center gap-gutter-sm px-6 py-4 rounded bg-primary text-on-primary font-label text-label-lg shadow-sm hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                calendar_month
              </span>
              <span>DIRECT AFSPRAAK MAKEN</span>
            </button>

            <p className="font-body text-body-sm text-on-surface-variant text-center">
              Proper gewerkt · Duidelijke factuur · Heel Vlaanderen &amp; Brussel
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
