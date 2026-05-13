'use client';

const CHARACTER_CONFIG: Record<string, { name: string; color: string; initials: string }> = {
  mira: { name: 'Mira', color: 'bg-gletschertuerkis', initials: 'MC' },
  noah: { name: 'Noah', color: 'bg-bergblau', initials: 'NO' },
  lea: { name: 'Lea', color: 'bg-goldocker', initials: 'LB' },
  elias: { name: 'Elias', color: 'bg-alpenrot', initials: 'EF' },
  tanaka: { name: 'Prof. Tanaka', color: 'bg-felsengrau', initials: 'YT' },
  archimedes: { name: 'ARCHIMEDES', color: 'bg-anthrazit', initials: 'AI' },
};

interface DialogBubbleProps {
  character: string;
  text: string;
  emotion?: string;
  isProtagonist?: boolean;
}

export default function DialogBubble({ character, text, isProtagonist = false }: DialogBubbleProps) {
  const config = CHARACTER_CONFIG[character.toLowerCase()] ?? {
    name: character,
    color: 'bg-felsengrau',
    initials: character.slice(0, 2).toUpperCase(),
  };

  return (
    <div className={`flex gap-3 ${isProtagonist ? 'flex-row-reverse' : ''}`}>
      {/* Avatar */}
      <div
        className={`flex-shrink-0 w-10 h-10 rounded-full ${config.color} text-white flex items-center justify-center text-xs font-bold`}
      >
        {config.initials}
      </div>

      {/* Bubble */}
      <div
        className={`max-w-[80%] rounded-xl px-4 py-3 ${
          isProtagonist
            ? 'bg-bergblau/10 rounded-tr-sm'
            : 'bg-white border border-nebel rounded-tl-sm shadow-sm'
        }`}
      >
        <p className="text-xs font-semibold text-felsengrau mb-1">{config.name}</p>
        <p className="text-sm leading-relaxed text-anthrazit">{text}</p>
      </div>
    </div>
  );
}
