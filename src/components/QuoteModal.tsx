import React, { useEffect, useRef } from 'react';
import {
  buildBookingSummary,
  getNextStep,
  getPrevStep,
  isValidBelgianPostcode,
  lookupPostcodeFallback,
  STEP_LABELS,
  type FuelType,
  type LastSweepTiming,
  type ModalServiceType,
  type QuoteState,
} from '../utils/booking';

interface QuoteModalProps {
  open: boolean;
  state: QuoteState;
  onChangeState: React.Dispatch<React.SetStateAction<QuoteState>>;
  onClose: () => void;
}

const MODAL_SERVICES: { value: ModalServiceType; price?: string }[] = [
  { value: 'Schoorsteenvegen', price: 'va. € 75' },
  { value: 'Schoorsteenrenovatie / inspectie' },
  { value: 'Daklekkage herstellen' },
  { value: 'Dakgoot lekkage / herstel' },
  { value: 'Iets anders' },
];

const FUEL_OPTIONS: FuelType[] = [
  'Houtkachel of open haard',
  'Pelletkachel',
  'Gasketel',
  'Stookolie / Mazout',
];

const LAST_SWEEP_OPTIONS: LastSweepTiming[] = [
  'Langer dan 1 jaar geleden',
  'Weet ik niet / pas verhuisd',
  'Minder dan 1 jaar geleden',
];

export function QuoteModal({ open, state, onChangeState, onClose }: QuoteModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handlePostcodeChange = (rawValue: string) => {
    const fallbackCity = lookupPostcodeFallback(rawValue);
    onChangeState((prev) => ({
      ...prev,
      contact: {
        ...prev.contact,
        postcode: rawValue,
        gemeente: fallbackCity && !prev.contact.gemeente ? fallbackCity : prev.contact.gemeente,
      },
    }));

    if (isValidBelgianPostcode(rawValue)) {
      fetch(`https://api.zippopotam.us/be/${rawValue.trim()}`)
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          const placeName = data?.places?.[0]?.['place name'];
          if (typeof placeName === 'string' && placeName.trim()) {
            onChangeState((prev) =>
              prev.contact.postcode.trim() === rawValue.trim()
                ? {
                    ...prev,
                    contact: { ...prev.contact, gemeente: placeName },
                  }
                : prev
            );
          }
        })
        .catch(() => {
          // Fallback city lookup already handled synchronously
        });
    }
  };

  const handleNext = () => {
    onChangeState((prev) => ({
      ...prev,
      step: getNextStep(prev.step, prev.service),
    }));
  };

  const handlePrev = () => {
    onChangeState((prev) => ({
      ...prev,
      step: getPrevStep(prev.step, prev.service),
    }));
  };

  const handleSkipAddons = () => {
    onChangeState((prev) => ({
      ...prev,
      goten: false,
      inspectie: false,
      step: 5,
    }));
  };

  const handleSubmitStep5 = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onChangeState((prev) => ({
      ...prev,
      step: 6,
    }));
  };

  const summary = buildBookingSummary(state);

  return (
    <dialog
      ref={dialogRef}
      id="quote-modal"
      aria-labelledby="quote-modal-title"
      aria-describedby="quote-modal-desc"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      className="w-[94vw] max-w-xl rounded-lg bg-surface text-on-surface border border-outline-variant p-0 shadow-2xl backdrop:bg-ink/75 m-auto"
    >
      <header className="flex items-start justify-between gap-gutter-md p-gutter-lg border-b border-outline-variant bg-surface-container-low">
        <div className="flex flex-col gap-1">
          <h2 id="quote-modal-title" className="font-headline text-headline-sm text-on-surface">
            Afspraak maken
          </h2>
          <p id="quote-modal-desc" className="font-body text-body-sm text-on-surface-variant">
            {STEP_LABELS[state.step]}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Sluit venster"
          className="inline-flex items-center justify-center w-9 h-9 rounded bg-surface border border-outline-variant text-on-surface hover:bg-surface-container cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            close
          </span>
        </button>
      </header>

      <div className="p-gutter-lg">
        {state.step === 1 && (
          <div className="flex flex-col gap-gutter-sm">
            <p className="font-title text-title-md text-on-surface mb-1">
              Waarmee kunnen onze vakmensen u helpen?
            </p>
            <div className="flex flex-col gap-gutter-sm">
              {MODAL_SERVICES.map((item) => {
                const active = state.service === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => onChangeState((prev) => ({ ...prev, service: item.value }))}
                    className={`text-left p-gutter-md rounded-md border flex items-center justify-between gap-gutter-sm cursor-pointer ${
                      active
                        ? 'border-royal bg-sky-container'
                        : 'border-outline-variant bg-surface-container-low hover:border-royal'
                    }`}
                  >
                    <span className="font-title text-title-md text-on-surface">{item.value}</span>
                    {item.price && (
                      <span className="font-label text-label-md text-primary tabular-nums">
                        {item.price}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {state.step === 2 && (
          <div className="flex flex-col gap-gutter-sm">
            <p className="font-title text-title-md text-on-surface mb-1">
              Welk type toestel of brandstof gebruikt u?
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
              {FUEL_OPTIONS.map((fuel) => {
                const active = state.fuel === fuel;
                return (
                  <button
                    key={fuel}
                    type="button"
                    onClick={() => onChangeState((prev) => ({ ...prev, fuel }))}
                    className={`text-left p-gutter-md rounded-md border font-title text-title-md text-on-surface cursor-pointer ${
                      active
                        ? 'border-royal bg-sky-container'
                        : 'border-outline-variant bg-surface-container-low hover:border-royal'
                    }`}
                  >
                    {fuel}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {state.step === 3 && (
          <div className="flex flex-col gap-gutter-sm">
            <p className="font-title text-title-md text-on-surface mb-1">
              Wanneer werd de schoorsteen het laatst geveegd?
            </p>
            <div className="flex flex-col gap-gutter-sm">
              {LAST_SWEEP_OPTIONS.map((timing) => {
                const active = state.lastSweep === timing;
                return (
                  <button
                    key={timing}
                    type="button"
                    onClick={() => onChangeState((prev) => ({ ...prev, lastSweep: timing }))}
                    className={`text-left p-gutter-md rounded-md border font-title text-title-md text-on-surface cursor-pointer ${
                      active
                        ? 'border-royal bg-sky-container'
                        : 'border-outline-variant bg-surface-container-low hover:border-royal'
                    }`}
                  >
                    {timing}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {state.step === 4 && (
          <div className="flex flex-col gap-gutter-md">
            <p className="font-title text-title-md text-on-surface">
              Wilt u meteen extra onderhoud combineren?
            </p>
            <label className="flex items-start gap-gutter-md p-gutter-md rounded-md border border-outline-variant bg-surface-container-low cursor-pointer">
              <input
                type="checkbox"
                checked={state.goten}
                onChange={(e) =>
                  onChangeState((prev) => ({ ...prev, goten: e.target.checked }))
                }
                className="mt-1 rounded border-outline text-primary focus:ring-primary"
              />
              <span className="flex flex-col">
                <span className="font-title text-title-md text-on-surface">
                  Dakgoten laten reinigen{' '}
                  <span className="text-primary tabular-nums">(va. € 45)</span>
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Bladeren en vuil verwijderen terwijl de vakman ter plaatse is.
                </span>
              </span>
            </label>

            <label className="flex items-start gap-gutter-md p-gutter-md rounded-md border border-outline-variant bg-surface-container-low cursor-pointer">
              <input
                type="checkbox"
                checked={state.inspectie}
                onChange={(e) =>
                  onChangeState((prev) => ({ ...prev, inspectie: e.target.checked }))
                }
                className="mt-1 rounded border-outline text-primary focus:ring-primary"
              />
              <span className="flex flex-col">
                <span className="font-title text-title-md text-on-surface">
                  Inspectie schouw en dak{' '}
                  <span className="text-primary tabular-nums">(€ 125)</span>
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  In combinatie met schoorsteenvegen of dakgoten.
                </span>
              </span>
            </label>
          </div>
        )}

        {state.step === 5 && (
          <form onSubmit={handleSubmitStep5} className="flex flex-col gap-gutter-md">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
              <div>
                <label
                  htmlFor="qm-postcode"
                  className="block font-label text-label-md text-on-surface mb-1"
                >
                  Postcode *
                </label>
                <input
                  id="qm-postcode"
                  type="text"
                  inputMode="numeric"
                  maxLength={4}
                  pattern="[0-9]{4}"
                  required
                  value={state.contact.postcode}
                  onChange={(e) => handlePostcodeChange(e.target.value)}
                  placeholder="bv. 9000"
                  className="w-full rounded border border-outline-variant bg-surface px-3 py-2 text-on-surface font-body text-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
              <div className="sm:col-span-2">
                <label
                  htmlFor="qm-gemeente"
                  className="block font-label text-label-md text-on-surface mb-1"
                >
                  Gemeente *
                </label>
                <input
                  id="qm-gemeente"
                  type="text"
                  required
                  value={state.contact.gemeente}
                  onChange={(e) =>
                    onChangeState((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, gemeente: e.target.value },
                    }))
                  }
                  placeholder="bv. Gent"
                  className="w-full rounded border border-outline-variant bg-surface px-3 py-2 text-on-surface font-body text-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-6 gap-gutter-sm">
              <div className="sm:col-span-4">
                <label
                  htmlFor="qm-straat"
                  className="block font-label text-label-md text-on-surface mb-1"
                >
                  Straatnaam *
                </label>
                <input
                  id="qm-straat"
                  type="text"
                  required
                  value={state.contact.straat}
                  onChange={(e) =>
                    onChangeState((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, straat: e.target.value },
                    }))
                  }
                  placeholder="Kerkstraat"
                  className="w-full rounded border border-outline-variant bg-surface px-3 py-2 text-on-surface font-body text-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
              <div className="sm:col-span-1">
                <label
                  htmlFor="qm-nr"
                  className="block font-label text-label-md text-on-surface mb-1"
                >
                  Nr. *
                </label>
                <input
                  id="qm-nr"
                  type="text"
                  required
                  value={state.contact.nr}
                  onChange={(e) =>
                    onChangeState((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, nr: e.target.value },
                    }))
                  }
                  placeholder="12"
                  className="w-full rounded border border-outline-variant bg-surface px-3 py-2 text-on-surface font-body text-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
              <div className="sm:col-span-1">
                <label
                  htmlFor="qm-bus"
                  className="block font-label text-label-md text-on-surface mb-1"
                >
                  Bus
                </label>
                <input
                  id="qm-bus"
                  type="text"
                  value={state.contact.bus}
                  onChange={(e) =>
                    onChangeState((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, bus: e.target.value },
                    }))
                  }
                  placeholder="A"
                  className="w-full rounded border border-outline-variant bg-surface px-3 py-2 text-on-surface font-body text-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="qm-naam"
                className="block font-label text-label-md text-on-surface mb-1"
              >
                Volledige naam *
              </label>
              <input
                id="qm-naam"
                type="text"
                required
                value={state.contact.naam}
                onChange={(e) =>
                  onChangeState((prev) => ({
                    ...prev,
                    contact: { ...prev.contact, naam: e.target.value },
                  }))
                }
                placeholder="Jan Peeters"
                className="w-full rounded border border-outline-variant bg-surface px-3 py-2 text-on-surface font-body text-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
              <div>
                <label
                  htmlFor="qm-tel"
                  className="block font-label text-label-md text-on-surface mb-1"
                >
                  Telefoonnummer *
                </label>
                <input
                  id="qm-tel"
                  type="tel"
                  required
                  value={state.contact.tel}
                  onChange={(e) =>
                    onChangeState((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, tel: e.target.value },
                    }))
                  }
                  placeholder="0470 12 34 56"
                  className="w-full rounded border border-outline-variant bg-surface px-3 py-2 text-on-surface font-body text-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label
                  htmlFor="qm-email"
                  className="block font-label text-label-md text-on-surface mb-1"
                >
                  E-mailadres *
                </label>
                <input
                  id="qm-email"
                  type="email"
                  required
                  value={state.contact.email}
                  onChange={(e) =>
                    onChangeState((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, email: e.target.value },
                    }))
                  }
                  placeholder="jan@voorbeeld.be"
                  className="w-full rounded border border-outline-variant bg-surface px-3 py-2 text-on-surface font-body text-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 w-full py-3.5 rounded bg-primary text-on-primary font-label text-label-lg hover:opacity-95 cursor-pointer"
            >
              AFSPRAAK BEVESTIGEN
            </button>
          </form>
        )}

        {state.step === 6 && (
          <div className="flex flex-col items-center text-center gap-gutter-md py-4">
            <span className="w-16 h-16 rounded-full bg-success-container text-success flex items-center justify-center">
              <span className="material-symbols-outlined text-[36px]" aria-hidden="true">
                check_circle
              </span>
            </span>
            <h3 className="font-headline text-headline-md text-on-surface">Aanvraag ontvangen!</h3>
            <p className="font-body text-body-md text-on-surface-variant max-w-md">
              Aanvraag ontvangen! U ontvangt binnen enkele minuten een datum per mail.
            </p>
            <div className="w-full text-left bg-surface-container-low border border-outline-variant rounded-md p-gutter-md font-body text-body-sm text-on-surface flex flex-col gap-1">
              <div>
                <strong>Dienst:</strong> {summary.dienstLabel}
              </div>
              {summary.extras.length > 0 && (
                <div>
                  <strong>Extra’s:</strong> {summary.extras.join(', ')}
                </div>
              )}
              <div>
                <strong>Adres:</strong> {summary.adresLabel}
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-lg cursor-pointer"
            >
              Sluiten
            </button>
          </div>
        )}
      </div>

      {state.step !== 6 && (
        <footer className="flex items-center justify-between gap-gutter-md p-gutter-lg border-t border-outline-variant bg-surface-container-low">
          {state.step > 1 && (
            <button
              type="button"
              onClick={handlePrev}
              className="px-gutter-md py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-label text-label-md cursor-pointer"
            >
              Vorige
            </button>
          )}
          <div className="flex items-center gap-gutter-sm ml-auto">
            {state.step === 4 && (
              <button
                type="button"
                onClick={handleSkipAddons}
                className="px-gutter-md py-2.5 rounded border border-outline-variant bg-surface text-on-surface font-label text-label-md cursor-pointer"
              >
                Nee, enkel vegen
              </button>
            )}
            {state.step !== 5 && (
              <button
                type="button"
                onClick={handleNext}
                className="px-gutter-lg py-2.5 rounded bg-primary text-on-primary font-label text-label-lg cursor-pointer"
              >
                {state.step === 4 ? "Verder met extra's" : 'Volgende stap'}
              </button>
            )}
          </div>
        </footer>
      )}
    </dialog>
  );
}
