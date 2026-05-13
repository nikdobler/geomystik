'use client';

import { RiCheckLine, RiCloseLine, RiLightbulbLine } from 'react-icons/ri';

interface FeedbackBannerProps {
  korrekt: boolean;
  feedback?: string;
  fehlerTyp?: string;
  onWeiter: () => void;
  onNochmal?: () => void;
}

export default function FeedbackBanner({
  korrekt,
  feedback,
  fehlerTyp,
  onWeiter,
  onNochmal,
}: FeedbackBannerProps) {
  return (
    <div
      className={`rounded-lg p-4 border-l-4 ${
        korrekt
          ? 'bg-emerald-50 border-emerald-500'
          : 'bg-red-50 border-alpenrot'
      }`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
            korrekt ? 'bg-emerald-500' : 'bg-alpenrot'
          } text-white`}
        >
          {korrekt ? <RiCheckLine size={18} /> : <RiCloseLine size={18} />}
        </div>
        <div className="flex-1 min-w-0">
          <p className={`font-semibold ${korrekt ? 'text-emerald-800' : 'text-red-800'}`}>
            {korrekt ? 'Richtig!' : 'Nicht ganz richtig'}
          </p>
          {feedback && (
            <p className="mt-1 text-sm text-anthrazit/80">{feedback}</p>
          )}
          {fehlerTyp && !korrekt && (
            <div className="mt-2 flex items-center gap-1.5 text-xs text-felsengrau">
              <RiLightbulbLine />
              <span>
                {fehlerTyp === 'RECHEN' && 'Tipp: Prüfe deine Rechnung nochmals.'}
                {fehlerTyp === 'KONZEPT' && 'Tipp: Schau dir das zugrunde liegende Konzept nochmals an.'}
                {fehlerTyp === 'NOTATION' && 'Tipp: Achte auf die korrekte mathematische Schreibweise.'}
                {fehlerTyp === 'STRATEGIE' && 'Tipp: Überlege, ob ein anderer Lösungsansatz effizienter wäre.'}
                {fehlerTyp === 'UEBERFORDERUNG' && 'Kein Problem -- vielleicht hilft eine einfachere Variante.'}
              </span>
            </div>
          )}
        </div>
      </div>
      <div className="mt-3 flex gap-2 justify-end">
        {!korrekt && onNochmal && (
          <button
            onClick={onNochmal}
            className="px-4 py-2 text-sm rounded-md border border-felsengrau/30 text-anthrazit hover:bg-nebel transition-colors"
          >
            Nochmal versuchen
          </button>
        )}
        <button
          onClick={onWeiter}
          className={`px-4 py-2 text-sm rounded-md text-white transition-colors ${
            korrekt
              ? 'bg-emerald-600 hover:bg-emerald-700'
              : 'bg-bergblau hover:bg-bergblau/90'
          }`}
        >
          {korrekt ? 'Weiter' : 'Weiter zur Lösung'}
        </button>
      </div>
    </div>
  );
}
