import React from 'react';
import type { ModalServiceType } from '../utils/booking';

interface FooterProps {
  onOpenModal: (service?: ModalServiceType) => void;
}

export function Footer({ onOpenModal }: FooterProps) {
  return (
    <>
      {/* SECTION 12: Footer */}
      <footer id="footer-contact" className="bg-ink text-on-ink pt-14 pb-24 md:pb-12">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl pb-12 border-b border-ink-surface">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-headline text-title-lg text-on-ink">Dak Schouw Vriendt</span>
            <p className="font-body text-body-sm text-ink-muted">
              Ervaren vakmensen voor schoorsteenonderhoud en dakwerken in Vlaanderen en Brussel.
            </p>
            <ul className="flex flex-col gap-1 font-body text-body-sm text-on-ink-surface pt-2">
              <li>KBO: BE 0842.915.320</li>
              <li>Industrielaan 48, 2800 Mechelen</li>
              <li>Werkgebied: Heel Vlaanderen &amp; Brussel</li>
              <li>E-mail: info@dakschouwvriendt.be</li>
            </ul>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-on-ink">Schoorsteen</h3>
            <ul className="flex flex-col gap-2 font-body text-body-sm text-ink-muted">
              <li>
                <a href="#tarieven" className="hover:text-on-ink">
                  Schoorsteenvegen
                </a>
              </li>
              <li>
                <a href="#diagnose" className="hover:text-on-ink">
                  Wanneer is uw schoorsteen onveilig?
                </a>
              </li>
              <li>
                <a href="#over-ons" className="hover:text-on-ink">
                  Schoorsteen voegen
                </a>
              </li>
              <li>
                <a href="#over-ons" className="hover:text-on-ink">
                  Flexim Dakmortel
                </a>
              </li>
              <li>
                <a href="#over-ons" className="hover:text-on-ink">
                  Impregneren schoorsteen &amp; dak
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-on-ink">Dakwerken</h3>
            <ul className="flex flex-col gap-2 font-body text-body-sm text-ink-muted">
              <li>
                <a href="#over-ons" className="hover:text-on-ink">
                  Daklekkage herstellen
                </a>
              </li>
              <li>
                <a href="#over-ons" className="hover:text-on-ink">
                  Dak vernieuwen
                </a>
              </li>
              <li>
                <a href="#over-ons" className="hover:text-on-ink">
                  Dakisoleren
                </a>
              </li>
              <li>
                <a href="#over-ons" className="hover:text-on-ink">
                  Dakgoot lekkage
                </a>
              </li>
              <li>
                <a href="#tarieven" className="hover:text-on-ink">
                  Tarieven
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-on-ink">Informatie</h3>
            <ul className="flex flex-col gap-2 font-body text-body-sm text-ink-muted">
              <li>
                <a href="#reviews" className="hover:text-on-ink">
                  Klantreviews
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-on-ink">
                  Veelgestelde vragen
                </a>
              </li>
              <li>
                <a href="#footer-contact" className="hover:text-on-ink">
                  Privacybeleid
                </a>
              </li>
              <li>
                <a href="#footer-contact" className="hover:text-on-ink">
                  Cookiebeleid
                </a>
              </li>
              <li>
                <a href="#footer-contact" className="hover:text-on-ink">
                  Algemene voorwaarden
                </a>
              </li>
              <li>
                <a href="#footer-contact" className="hover:text-on-ink">
                  Sitemap
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg pt-6 flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <p className="font-body text-body-sm text-ink-muted">
            © 2026 Dak Schouw Vriendt. Alle rechten voorbehouden.
          </p>
          <button
            type="button"
            onClick={() => onOpenModal('Schoorsteenvegen')}
            className="font-label text-label-md text-ember hover:underline cursor-pointer"
          >
            Afspraak maken →
          </button>
        </div>
      </footer>

      {/* SECTION 13: Mobile Sticky Bottom CTA */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-surface border-t border-outline-variant p-2.5 shadow-lg">
        <button
          type="button"
          onClick={() => onOpenModal('Schoorsteenvegen')}
          className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-lg cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            calendar_month
          </span>
          <span>DIRECT AFSPRAAK MAKEN</span>
        </button>
      </div>
    </>
  );
}
