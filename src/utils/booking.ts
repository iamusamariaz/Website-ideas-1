export type HeroServiceKey =
  | 'Schoorsteenvegen'
  | 'Vegen + Inspectie'
  | 'Vegen + Inspectie + Goten';

export type ModalServiceType =
  | 'Schoorsteenvegen'
  | 'Schoorsteenrenovatie / inspectie'
  | 'Daklekkage herstellen'
  | 'Dakgoot lekkage / herstel'
  | 'Iets anders';

export type FuelType =
  | 'Houtkachel of open haard'
  | 'Pelletkachel'
  | 'Gasketel'
  | 'Stookolie / Mazout';

export type LastSweepTiming =
  | 'Langer dan 1 jaar geleden'
  | 'Weet ik niet / pas verhuisd'
  | 'Minder dan 1 jaar geleden';

export type QuoteStep = 1 | 2 | 3 | 4 | 5 | 6;

export interface QuoteContactInfo {
  postcode: string;
  gemeente: string;
  straat: string;
  nr: string;
  bus: string;
  naam: string;
  tel: string;
  email: string;
}

export interface QuoteState {
  step: QuoteStep;
  service: ModalServiceType;
  fuel: FuelType;
  lastSweep: LastSweepTiming;
  goten: boolean;
  inspectie: boolean;
  contact: QuoteContactInfo;
}

export const STEP_LABELS: Record<QuoteStep, string> = {
  1: 'Stap 1 van 5 · Dienst selecteren',
  2: 'Stap 2 van 5 · Type brandstof / toestel',
  3: 'Stap 3 van 5 · Laatste veegbeurt',
  4: 'Stap 4 van 5 · Optionele extra’s',
  5: 'Stap 5 van 5 · Contact & adresgegevens',
  6: 'Bevestiging · Afspraak aangevraagd',
};

export const BELGIAN_POSTCODE_FALLBACK: Record<string, string> = {
  '1000': 'Brussel',
  '2000': 'Antwerpen',
  '2800': 'Mechelen',
  '3000': 'Leuven',
  '3500': 'Hasselt',
  '8000': 'Brugge',
  '8500': 'Kortrijk',
  '9000': 'Gent',
  '9100': 'Sint-Niklaas',
  '9300': 'Aalst',
};

export function isValidBelgianPostcode(code: string): boolean {
  return /^\d{4}$/.test(code.trim());
}

export function lookupPostcodeFallback(code: string): string | null {
  const trimmed = code.trim();
  if (!isValidBelgianPostcode(trimmed)) {
    return null;
  }
  return BELGIAN_POSTCODE_FALLBACK[trimmed] ?? null;
}

export function mapHeroServiceToModalConfig(heroService: HeroServiceKey): {
  service: ModalServiceType;
  inspectie: boolean;
  dakgoten: boolean;
} {
  return {
    service: 'Schoorsteenvegen',
    inspectie: heroService.includes('Inspectie'),
    dakgoten: heroService.includes('Goten'),
  };
}

export function getNextStep(currentStep: QuoteStep, service: ModalServiceType): QuoteStep {
  if (currentStep === 1) {
    return service === 'Schoorsteenvegen' ? 2 : 4;
  }
  if (currentStep === 2) return 3;
  if (currentStep === 3) return 4;
  if (currentStep === 4) return 5;
  if (currentStep === 5) return 6;
  return 6;
}

export function getPrevStep(currentStep: QuoteStep, service: ModalServiceType): QuoteStep {
  if (currentStep === 5) return 4;
  if (currentStep === 4) {
    return service === 'Schoorsteenvegen' ? 3 : 1;
  }
  if (currentStep === 3) return 2;
  if (currentStep === 2) return 1;
  return 1;
}

export function buildBookingSummary(state: QuoteState): {
  dienstLabel: string;
  extras: string[];
  adresLabel: string;
} {
  const dienstLabel =
    state.service === 'Schoorsteenvegen'
      ? `${state.service} (${state.fuel})`
      : state.service;

  const extras: string[] = [];
  if (state.goten) extras.push('Dakgoten reinigen (va. € 45)');
  if (state.inspectie) extras.push('Inspectie schouw en dak (€ 125)');

  const streetPart = [
    state.contact.straat.trim(),
    state.contact.nr.trim(),
    state.contact.bus.trim() ? `bus ${state.contact.bus.trim()}` : '',
  ]
    .filter(Boolean)
    .join(' ');

  const cityPart = [state.contact.postcode.trim(), state.contact.gemeente.trim()]
    .filter(Boolean)
    .join(' ');

  const adresLabel = [streetPart, cityPart].filter(Boolean).join(', ');

  return {
    dienstLabel,
    extras,
    adresLabel,
  };
}

export function createInitialQuoteState(): QuoteState {
  return {
    step: 1,
    service: 'Schoorsteenvegen',
    fuel: 'Houtkachel of open haard',
    lastSweep: 'Langer dan 1 jaar geleden',
    goten: false,
    inspectie: false,
    contact: {
      postcode: '',
      gemeente: '',
      straat: '',
      nr: '',
      bus: '',
      naam: '',
      tel: '',
      email: '',
    },
  };
}
