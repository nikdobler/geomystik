'use client';

import type { StoryNode, Perspektive } from '@/lib/types';
import DialogBubble from './DialogBubble';

interface StoryPanelProps {
  node: StoryNode;
  perspektive: Perspektive;
  onWeiter: () => void;
  showWeiter: boolean;
}

const PERSPEKTIVE_CHARACTER: Record<Perspektive, string> = {
  MIRA: 'mira',
  NOAH: 'noah',
  LEA: 'lea',
  ELIAS: 'elias',
};

export default function StoryPanel({ node, perspektive, onWeiter, showWeiter }: StoryPanelProps) {
  const perspContent = node.perspektiven[perspektive];

  return (
    <div className="flex flex-col h-full">
      {/* Illustration */}
      {node.illustration && (
        <div className="relative w-full aspect-[16/9] bg-bergblau/10 rounded-xl overflow-hidden mb-4 flex items-center justify-center">
          <div className="text-felsengrau/50 text-sm text-center px-4">
            {node.illustrationAlt ?? 'Illustration'}
          </div>
        </div>
      )}

      {/* Content area */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1">
        {/* Narrative Text */}
        {node.narrativText && (
          <div className="bg-white/60 rounded-lg p-4 text-sm leading-relaxed italic text-anthrazit/80 border-l-2 border-sandstein">
            {node.narrativText}
          </div>
        )}

        {/* Protagonist perspective dialog */}
        <DialogBubble
          character={PERSPEKTIVE_CHARACTER[perspektive]}
          text={perspContent.dialog}
          emotion={perspContent.emotion}
          isProtagonist
        />

        {/* NPC dialogs */}
        {node.dialoge?.map((d, i) => (
          <DialogBubble key={i} character={d.character} text={d.text} emotion={d.emotion} />
        ))}
      </div>

      {/* Weiter Button */}
      {showWeiter && (
        <div className="mt-4 pt-3 border-t border-nebel">
          <button
            onClick={onWeiter}
            className="w-full py-3 bg-bergblau text-white rounded-lg hover:bg-bergblau/90 transition-colors text-sm font-medium"
          >
            Weiter &rarr;
          </button>
        </div>
      )}
    </div>
  );
}
