'use client';

import type { StoryNode, Schwierigkeit } from '@/lib/types';
import { getAufgabeForStufe } from '@/lib/engine/storyEngine';
import MCChallenge from './MCChallenge';
import RichText from '@/components/ui/RichText';

interface MathPanelProps {
  node: StoryNode;
  schwierigkeit: Schwierigkeit;
  onComplete: (korrekt: boolean, fehlerTyp?: string) => void;
}

export default function MathPanel({ node, schwierigkeit, onComplete }: MathPanelProps) {
  const aufgabe = getAufgabeForStufe(node, schwierigkeit);

  if (!aufgabe) {
    return (
      <div className="flex items-center justify-center h-full text-felsengrau text-sm">
        Keine Aufgabe für diese Szene.
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto">
      <div className="mb-3 flex items-center gap-2">
        <span
          className={`text-xs font-bold px-2 py-0.5 rounded-full text-white ${
            schwierigkeit === 'TAELER'
              ? 'bg-gletschertuerkis'
              : schwierigkeit === 'GIPFEL'
                ? 'bg-goldocker'
                : 'bg-alpenrot'
          }`}
        >
          {schwierigkeit === 'TAELER' ? 'Täler' : schwierigkeit === 'GIPFEL' ? 'Gipfel' : 'Gipfelkreuz'}
        </span>
        <span className="text-xs text-felsengrau">
          {aufgabe.maxPunkte} {aufgabe.maxPunkte === 1 ? 'Punkt' : 'Punkte'}
        </span>
      </div>

      {aufgabe.format === 'MULTIPLE_CHOICE' && (
        <MCChallenge aufgabe={aufgabe} onComplete={onComplete} />
      )}

      {aufgabe.format === 'FREIE_EINGABE' && (
        <div className="space-y-4">
          <RichText text={aufgabe.aufgabentext} className="text-sm leading-relaxed" />
          <div className="bg-sandstein/10 rounded-lg p-4 text-sm text-felsengrau italic">
            Freie Eingabe wird im nächsten Update implementiert. Für den PoC steht die Multiple-Choice-Variante zur Verfügung.
          </div>
          <button
            onClick={() => onComplete(true)}
            className="w-full py-3 bg-bergblau text-white rounded-lg hover:bg-bergblau/90 transition-colors text-sm font-medium"
          >
            Weiter (PoC: Überspringen)
          </button>
        </div>
      )}
    </div>
  );
}
