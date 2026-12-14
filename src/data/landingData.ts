import type { HeroServiceKey, ModalServiceType } from '../utils/booking';

export const HERO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrAMhuxY7zV9iXQD2_iPyxgJwCXbu0Hc2_w_HU_3uLcC_mlbp1DWM7_l8HQpA01AJwuyZuJTU4xu-NKHrZzwTVgub-YFqg9PbJc8wbEzODODGHYyVCNwGtS4lgL8dYJlLDuHZhplZ_OUzLiHt1KpK0dboUKdG2ztQFt7O8RV1BOW2rceJn6DAM4MCiv1edulyBQd4nq7Nj2nT-jC3ylqoYDn_cphGmOFK7nSB9j86BmnnmZ3XvyPz2e1oNd1IUtmQYW3bA';

export const ABOUT_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCJm2SSEXeI736zoblJ8TVLDL617zbP19-X96UV1rqw3UAai75Se2h6569isthRkjbrEyRHZTt-og5Rg_cCzOtb5ifmrvoVCU96PmHKETw12SuP4ojCOYWTcj_llHex23or940QdybaXIuvGsl_I_nJZMlxkeHXYqGFWVDa27d9LHBCZbooyYREBFyifrLqfqMc9pmbhYmT5x6XVI9Gap5gOVOso2r2b8Qj7X1P_w5-foMU7Z-cr3HqnecWJA';

export interface HeroServiceOption {
  key: HeroServiceKey;
  title: string;
  subtitle: string;
  price: string;
  icon: string;
}

export const HERO_SERVICES: HeroServiceOption[] = [
  {
    key: 'Schoorsteenvegen',
    title: 'Schoorsteenvegen',
    subtitle: 'Volledige veegbeurt & attest',
    price: 'va. € 75',
    icon: 'fireplace',
  },
  {
    key: 'Vegen + Inspectie',
    title: 'Vegen + Inspectie',
    subtitle: 'Veegbeurt & controle rookkanaal',
    price: 'va. € 200',
    icon: 'fact_check',
  },
  {
    key: 'Vegen + Inspectie + Goten',
    title: 'Vegen + Inspectie + Goten',
    subtitle: 'Compleet schouw- & gootonderhoud',
    price: 'va. € 245',
    icon: 'roofing',
  },
];

export const DAKWERKEN_LINKS = [
  { label: 'Daklekkage', href: '#over-ons' },
  { label: 'Dak vernieuwen', href: '#over-ons' },
  { label: 'Dakisoleren', href: '#over-ons' },
  { label: 'Dakgoot lekkage', href: '#over-ons' },
];

export const SCHOORSTEEN_LINKS = [
  { label: 'Schoorsteenvegen', href: '#tarieven', bold: true },
  { label: 'Wanneer is uw schoorsteen onveilig?', href: '#diagnose', bold: false },
  { label: 'Schoorsteen voegen', href: '#over-ons', bold: false },
  { label: 'Flexim Dakmortel', href: '#over-ons', bold: false },
  { label: 'Impregneren schoorsteen en/of dak', href: '#over-ons', bold: false },
];

export const TRUST_BAR_ITEMS = [
  {
    icon: 'verified_user',
    title: 'Veegattest',
    subtitle: 'Waar van toepassing',
  },
  {
    icon: 'schedule',
    title: 'Vlotte afspraakplanning',
    subtitle: 'Snel ingepland in uw regio',
  },
  {
    icon: 'cleaning_services',
    title: 'Proper gewerkt',
    subtitle: 'Werkzone zorgvuldig afgedekt',
  },
  {
    icon: 'receipt_long',
    title: 'Duidelijke factuur',
    subtitle: 'Transparante tarieven',
  },
];

export const RISK_ITEMS = [
  {
    icon: 'local_fire_department',
    title: '1. Schoorsteenbrand',
    description:
      "Teer, roet en creosoot kunnen zich ophopen in het rookkanaal. Deze afzettingen kunnen brandgevaar veroorzaken.",
  },
  {
    icon: 'air',
    title: '2. Koolmonoxide (CO)',
    description:
      'Een slecht werkende rookafvoer kan bijdragen aan gevaarlijke situaties met koolmonoxide. CO is kleurloos en geurloos.',
  },
  {
    icon: 'description',
    title: '3. Problemen met uw verzekering',
    description:
      'Bij schade kan uw verzekeraar vragen naar onderhoudsbewijzen en een geldig veegattest, afhankelijk van uw polisvoorwaarden.',
  },
];

export const DIAGNOSTIC_SIGNS = [
  {
    icon: 'smoking_rooms',
    title: 'Rook slaat terug in uw woonkamer',
    description: 'Bij het aansteken of stoken blijft rook hangen of trekt deze de kamer in.',
  },
  {
    icon: 'airwave',
    title: 'Uw schoorsteen trekt merkbaar minder goed',
    description: 'Het vuur brandt trager of dooft sneller door een vernauwd rookkanaal.',
  },
  {
    icon: 'water_damage',
    title: 'Zwarte roetplekken of vocht op de schouw',
    description: 'Zichtbare aanslag, geurhinder of vochtkringen rond de schoorsteenmantel.',
  },
  {
    icon: 'event_busy',
    title: 'Langer dan 12 maanden sinds de laatste veegbeurt',
    description: 'Jaarlijks onderhoud is de norm voor veilig stoken en verzekeringsdekking.',
  },
  {
    icon: 'nest_cam_outdoor',
    title: 'Mogelijk vogelnest of vuil in het rookkanaal',
    description: 'Takjes, bladeren of gruis kunnen de rookafvoer volledig blokkeren.',
  },
];

export interface PricingTier {
  kicker: string;
  badge?: string;
  title: string;
  price: string;
  featured: boolean;
  features: string[];
  service: ModalServiceType;
  addons?: {
    inspectie?: boolean;
    dakgoten?: boolean;
  };
}

export const PRICING_TIERS: PricingTier[] = [
  {
    kicker: 'Basisdienst',
    title: 'Schoorsteenvegen',
    price: '€ 75',
    featured: false,
    features: [
      'Volledige veegbeurt.',
      'Werkzone zorgvuldig afgedekt.',
      'Veegattest indien van toepassing.',
    ],
    service: 'Schoorsteenvegen',
  },
  {
    kicker: 'Veegbeurt & controle',
    badge: 'Meest gekozen',
    title: 'Vegen + Inspectie',
    price: '€ 200',
    featured: true,
    features: [
      'Alles van de basisdienst.',
      'Inspectie van het rookkanaal.',
      'Fotorapportage indien beschikbaar.',
    ],
    service: 'Schoorsteenvegen',
    addons: { inspectie: true },
  },
  {
    kicker: 'Compleet onderhoud',
    title: 'Vegen + Inspectie + Goten',
    price: '€ 245',
    featured: false,
    features: [
      'Alles van de inspectiedienst.',
      'Dakgoten reinigen.',
      'Bladeren en vuil verwijderen.',
      'Spoeling indien inbegrepen in de dienst.',
    ],
    service: 'Schoorsteenvegen',
    addons: { inspectie: true, dakgoten: true },
  },
];

export const CUSTOMER_REVIEWS = [
  {
    author: 'Marc V. · Gent',
    date: '18 nov 2026',
    quote:
      '“Zeer stipte vakman over de vloer gehad voor onze houtkachel. Alles rond de haard werd netjes afgedekt en we kregen meteen het veegattest voor onze verzekering.”',
  },
  {
    author: 'Annelies D. · Leuven',
    date: '04 nov 2026',
    quote:
      '“We combineerden het schoorsteenvegen met het reinigen van de dakgoten. Snelle afspraak via het formulier, vriendelijke uitleg en geen enkel vuil achtergelaten.”',
  },
  {
    author: 'Koenraad P. · Mechelen',
    date: '27 okt 2026',
    quote:
      '“Onze schouw had last van vochtplekken en slechte trek. Na het vegen en de inspectie wisten we meteen wat er aan het loodwerk scheelde. Zeer professioneel.”',
  },
];

export const ABOUT_SPECIALTIES = [
  { icon: 'water_drop', label: 'Daklekkage herstellen' },
  { icon: 'roofing', label: 'Dak vernieuwen & isoleren' },
  { icon: 'construction', label: 'Schoorsteen voegen & Flexim' },
  { icon: 'home_repair_service', label: 'Dakgoot lekkage & herstel' },
];

export const FAQ_ITEMS = [
  {
    question: '1. Hoe vaak moet ik mijn schoorsteen laten vegen?',
    answer:
      'Voor een houtkachel, open haard, pelletkachel of mazoutketel raden we minstens één veegbeurt per jaar aan. Stookt u zeer intensief, dan kan een tweede controle aangewezen zijn.',
    defaultOpen: true,
  },
  {
    question: '2. Krijg ik na het vegen een officieel attest?',
    answer:
      'Ja, indien van toepassing ontvangt u na afloop van de werken een officieel veegattest dat u kan voorleggen aan uw brandverzekeraar of verhuurder.',
  },
  {
    question: '3. Is schoorsteenvegen verplicht voor mijn verzekering?',
    answer:
      'Veel Belgische brandverzekeringen nemen een onderhoudsverplichting op in de polisvoorwaarden. Bij schade kan uw verzekeraar vragen naar een geldig onderhoudsbewijs of veegattest.',
  },
  {
    question: '4. Kan een schoorsteen ook gereinigd worden bij een pelletkachel?',
    answer:
      'Zeker. Onze vakmensen reinigen ook het rookkanaal van pelletkachels en houden rekening met de fijnere afvoerbuizen.',
  },
  {
    question: '5. Moet ik thuis zijn tijdens de afspraak?',
    answer:
      'Ja, we hebben toegang nodig tot de ruimte waar de haard of kachel staat en indien nodig tot het dak. U hoeft dus enkel tijdens het afgesproken tijdslot aanwezig te zijn.',
  },
  {
    question: '6. Hoe lang duurt een schoorsteenveegbeurt?',
    answer:
      'Een standaard veegbeurt duurt gemiddeld 30 tot 45 minuten, inclusief het zorgvuldig afdekken en proper opruimen van de werkzone.',
  },
  {
    question: '7. Hoe kan ik een afspraak maken?',
    answer:
      'Klik op een knop "Afspraak maken" op deze pagina en vul de korte stappen in. U ontvangt vervolgens een bevestiging met uw datum per mail.',
  },
  {
    question: '8. Welke betaalmogelijkheden zijn beschikbaar?',
    answer:
      'Na uitvoering van de werken ontvangt u een duidelijke factuur. U kan ter plaatse betalen via Bancontact/Payconiq of na ontvangst via overschrijving.',
  },
  {
    question: '9. Reinigen jullie ook dakgoten?',
    answer:
      'Ja, u kan het reinigen van uw dakgoten meteen mee inplannen in uw afspraak (va. € 45 extra) of kiezen voor het totaalpakket.',
  },
  {
    question: '10. In welke gemeenten zijn jullie actief?',
    answer:
      'Onze vakmensen zijn actief in heel Vlaanderen en Brussel, waaronder Antwerpen, Gent, Leuven, Brugge, Hasselt, Mechelen en alle omliggende gemeenten.',
  },
];
