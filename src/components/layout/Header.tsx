'use client';

import type { Schwierigkeit, Perspektive } from '@/lib/types';

interface HeaderProps {
  aktLabel: string;
  szeneLabel: string;
  schwierigkeit: Schwierigkeit;
  perspektive: Perspektive;
  fortschritt: number; // 0-100
}

export default function Header({
  aktLabel,
  szeneLabel,
  schwierigkeit,
  perspektive,
  fortschritt,
}: HeaderProps) {
  return (
    <header className="bg-bergblau text-white px-4 py-3 flex items-center gap-4 shadow-md">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-md bg-gletschertuerkis/20 flex items-center justify-center text-gletschertuerkis font-bold text-sm">
          G
        </div>
        <span className="font-semibold text-sm hidden sm:inline">GeoMystik</span>
      </div>

      {/* Akt & Szene */}
      <div className="flex-1 min-w-0">
        <p className="text-xs text-white/60 truncate">{aktLabel}</p>
        <p className="text-sm font-medium truncate">{szeneLabel}</p>
      </div>

      {/* Fortschritt */}
      <div className="hidden sm:flex items-center gap-2 min-w-[120px]">
        <div className="flex-1 h-1.5 bg-white/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-gletschertuerkis rounded-full transition-all duration-500"
            style={{ width: `${fortschritt}%` }}
          />
        </div>
        <span className="text-xs text-white/60 w-8 text-right">{fortschritt}%</span>
      </div>

      {/* Stufe Badge */}
      <span
        className={`text-xs font-bold px-2.5 py-1 rounded-full ${
          schwierigkeit === 'TAELER'
            ? 'bg-gletschertuerkis/20 text-gletschertuerkis'
            : schwierigkeit === 'GIPFEL'
              ? 'bg-goldocker/20 text-goldocker'
              : 'bg-alpenrot/20 text-alpenrot'
        }`}
      >
        {schwierigkeit === 'TAELER' ? 'Täler' : schwierigkeit === 'GIPFEL' ? 'Gipfel' : 'Gipfelkreuz'}
      </span>

      {/* Perspektive */}
      <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold">
        {perspektive[0]}
      </div>
    </header>
  );
}
