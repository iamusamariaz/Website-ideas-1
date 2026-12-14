import React, { useEffect, useRef, useState } from 'react';
import { DAKWERKEN_LINKS, SCHOORSTEEN_LINKS } from '../data/landingData';
import type { ModalServiceType } from '../utils/booking';

interface NavbarProps {
  onOpenModal: (service?: ModalServiceType) => void;
}

export function Navbar({ onOpenModal }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'dakwerken' | 'schoorsteen' | null>(null);
  const mobileDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = mobileDialogRef.current;
    if (!dialog) return;
    if (mobileMenuOpen && !dialog.open) {
      dialog.showModal();
    } else if (!mobileMenuOpen && dialog.open) {
      dialog.close();
    }
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant shadow-sm">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg h-16 md:h-20 flex items-center justify-between gap-gutter-md">
          <a
            href="#"
            className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
          >
            <span className="w-10 h-10 rounded bg-royal text-on-royal flex items-center justify-center">
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                roofing
              </span>
            </span>
            <span className="flex flex-col">
              <span className="font-headline text-title-lg text-on-surface leading-none whitespace-nowrap">
                Dak Schouw Vriendt
              </span>
              <span className="font-body text-label-sm text-on-surface-variant whitespace-nowrap">
                Dak &amp; Schoorsteen
              </span>
            </span>
          </a>

          <nav aria-label="Hoofdnavigatie" className="hidden lg:flex items-center gap-gutter-lg">
            <a
              href="#"
              className="font-label text-label-md text-royal hover:text-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              Home
            </a>

            <div
              className="relative group"
              onMouseEnter={() => setOpenDropdown('dakwerken')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'dakwerken'}
                onClick={() =>
                  setOpenDropdown((prev) => (prev === 'dakwerken' ? null : 'dakwerken'))
                }
                className="inline-flex items-center gap-1 font-label text-label-md text-on-surface hover:text-primary py-2 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded whitespace-nowrap shrink-0"
              >
                <span>Dakwerken</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  expand_more
                </span>
              </button>
              <div
                className={`${
                  openDropdown === 'dakwerken' ? 'block' : 'hidden'
                } group-hover:block group-focus-within:block absolute left-0 top-full pt-1 w-56 z-40`}
              >
                <div className="bg-surface border border-outline-variant rounded-md shadow-lg py-2 flex flex-col">
                  {DAKWERKEN_LINKS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setOpenDropdown(null)}
                      className="px-gutter-md py-2.5 font-body text-body-sm text-on-surface hover:bg-surface-container-low hover:text-primary"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div
              className="relative group"
              onMouseEnter={() => setOpenDropdown('schoorsteen')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'schoorsteen'}
                onClick={() =>
                  setOpenDropdown((prev) => (prev === 'schoorsteen' ? null : 'schoorsteen'))
                }
                className="inline-flex items-center gap-1 font-label text-label-md text-on-surface hover:text-primary py-2 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded whitespace-nowrap shrink-0"
              >
                <span>Schoorsteen</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  expand_more
                </span>
              </button>
              <div
                className={`${
                  openDropdown === 'schoorsteen' ? 'block' : 'hidden'
                } group-hover:block group-focus-within:block absolute left-0 top-full pt-1 w-64 z-40`}
              >
                <div className="bg-surface border border-outline-variant rounded-md shadow-lg py-2 flex flex-col">
                  {SCHOORSTEEN_LINKS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setOpenDropdown(null)}
                      className={`px-gutter-md py-2.5 font-body text-body-sm text-on-surface hover:bg-surface-container-low hover:text-primary ${
                        item.bold ? 'font-semibold' : ''
                      }`}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <a
              href="#tarieven"
              className="font-label text-label-md text-on-surface hover:text-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              Tarieven
            </a>
            <a
              href="#reviews"
              className="font-label text-label-md text-on-surface hover:text-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              Reviews
            </a>
            <a
              href="#over-ons"
              className="font-label text-label-md text-on-surface hover:text-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              Over ons
            </a>
            <a
              href="#footer-contact"
              className="font-label text-label-md text-on-surface hover:text-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() => onOpenModal('Schoorsteenvegen')}
              className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-md hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Afspraak maken</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded bg-surface-container-low border border-outline-variant text-on-surface hover:bg-surface-container cursor-pointer"
            >
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                menu
              </span>
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={mobileDialogRef}
        id="mobile-nav-drawer"
        aria-labelledby="mobile-nav-title"
        onCancel={(e) => {
          e.preventDefault();
          closeMobileMenu();
        }}
        className="w-full max-w-sm ml-auto mr-0 my-0 min-h-screen bg-surface text-on-surface border-l border-outline-variant p-0 shadow-2xl backdrop:bg-ink/70"
      >
        <header className="flex items-center justify-between p-gutter-lg border-b border-outline-variant">
          <h2 id="mobile-nav-title" className="font-headline text-title-lg text-on-surface">
            Dak Schouw Vriendt
          </h2>
          <button
            type="button"
            onClick={closeMobileMenu}
            aria-label="Sluit menu"
            className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container-low text-on-surface border border-outline-variant cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </header>
        <nav aria-label="Mobiele navigatie" className="p-gutter-lg flex flex-col gap-gutter-sm">
          <a
            href="#"
            onClick={closeMobileMenu}
            className="py-2.5 font-label text-label-lg text-royal border-b border-outline-variant"
          >
            Home
          </a>
          <a
            href="#tarieven"
            onClick={closeMobileMenu}
            className="py-2.5 font-label text-label-lg text-on-surface border-b border-outline-variant"
          >
            Schoorsteenvegen &amp; Tarieven
          </a>
          <a
            href="#diagnose"
            onClick={closeMobileMenu}
            className="py-2.5 font-label text-label-lg text-on-surface border-b border-outline-variant"
          >
            Wanneer is uw schoorsteen onveilig?
          </a>
          <a
            href="#over-ons"
            onClick={closeMobileMenu}
            className="py-2.5 font-label text-label-lg text-on-surface border-b border-outline-variant"
          >
            Dakwerken &amp; Over ons
          </a>
          <a
            href="#reviews"
            onClick={closeMobileMenu}
            className="py-2.5 font-label text-label-lg text-on-surface border-b border-outline-variant"
          >
            Reviews
          </a>
          <a
            href="#faq"
            onClick={closeMobileMenu}
            className="py-2.5 font-label text-label-lg text-on-surface border-b border-outline-variant"
          >
            Veelgestelde vragen
          </a>
          <div className="pt-4">
            <button
              type="button"
              onClick={() => {
                closeMobileMenu();
                onOpenModal('Schoorsteenvegen');
              }}
              className="w-full py-3.5 rounded bg-primary text-on-primary font-label text-label-lg cursor-pointer"
            >
              DIRECT AFSPRAAK MAKEN
            </button>
          </div>
        </nav>
      </dialog>
    </>
  );
}
