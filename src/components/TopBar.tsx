import React from 'react';

export function TopBar() {
  return (
    <div className="bg-ink text-on-ink py-2.5 px-gutter-md lg:px-gutter-lg border-b border-ink-surface">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-gutter-sm">
          <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-success" />
          </span>
          <span className="font-label text-label-md text-on-ink">
            Beschikbaar in uw locatie
          </span>
        </div>

        <div className="flex items-center gap-gutter-sm">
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
          <span className="font-label text-label-md text-on-ink tabular-nums">
            4,9 uit 214 Trustpilot reviews
          </span>
        </div>
      </div>
    </div>
  );
}
