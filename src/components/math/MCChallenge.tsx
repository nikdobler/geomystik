'use client';

import { useState } from 'react';
import type { AufgabeDefinition, MCOption } from '@/lib/types';
import RichText from '@/components/ui/RichText';
import KaTeXRenderer from '@/components/ui/KaTeXRenderer';
import FeedbackBanner from '@/components/ui/FeedbackBanner';

interface MCChallengeProps {
  aufgabe: AufgabeDefinition;
  onComplete: (korrekt: boolean, fehlerTyp?: string) => void;
}

export default function MCChallenge({ aufgabe, onComplete }: MCChallengeProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState<{
    korrekt: boolean;
    feedback?: string;
    fehlerTyp?: string;
  } | null>(null);
  const [hilfeLevel, setHilfeLevel] = useState(0);

  const handleSubmit = () => {
    if (selected === null || !aufgabe.optionen) return;
    const option = aufgabe.optionen.find((o) => o.id === selected);
    if (!option) return;

    const res = {
      korrekt: option.korrekt,
      feedback: option.korrekt ? 'Richtig!' : option.feedback,
      fehlerTyp: option.korrekt ? undefined : option.fehlerTyp,
    };
    setResult(res);
    setSubmitted(true);
  };

  const handleWeiter = () => {
    if (result) onComplete(result.korrekt, result.fehlerTyp);
  };

  const handleNochmal = () => {
    setSelected(null);
    setSubmitted(false);
    setResult(null);
  };

  const handleHilfe = () => {
    if (hilfeLevel < 3 && aufgabe.hilfen[hilfeLevel]) {
      setHilfeLevel((prev) => prev + 1);
    }
  };

  return (
    <div className="space-y-4">
      {/* Aufgabentext */}
      <RichText
        text={aufgabe.aufgabentext}
        className="text-sm leading-relaxed"
      />

      {/* Optionen */}
      <div className="space-y-2">
        {aufgabe.optionen?.map((option: MCOption) => (
          <button
            key={option.id}
            onClick={() => !submitted && setSelected(option.id)}
            disabled={submitted}
            className={`w-full text-left p-3 rounded-lg border-2 transition-all text-sm ${
              submitted && option.korrekt
                ? 'border-emerald-500 bg-emerald-50'
                : submitted && selected === option.id && !option.korrekt
                  ? 'border-alpenrot bg-red-50'
                  : selected === option.id
                    ? 'border-bergblau bg-bergblau/5'
                    : 'border-nebel bg-white hover:border-felsengrau/50'
            } ${submitted ? 'cursor-default' : 'cursor-pointer'}`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center text-xs font-bold ${
                  selected === option.id
                    ? 'border-bergblau bg-bergblau text-white'
                    : 'border-felsengrau/30'
                }`}
              >
                {String.fromCharCode(65 + option.id)}
              </div>
              <KaTeXRenderer math={option.text} />
            </div>
          </button>
        ))}
      </div>

      {/* Hilfe */}
      {!submitted && hilfeLevel < 3 && aufgabe.hilfen[hilfeLevel] && (
        <div className="space-y-2">
          {Array.from({ length: hilfeLevel }, (_, i) => {
            const hilfe = aufgabe.hilfen[i];
            if (!hilfe) return null;
            return (
              <div key={i} className="bg-sandstein/10 rounded-lg p-3 border-l-2 border-sandstein">
                <p className="text-xs font-semibold text-sandstein mb-1">Hilfe Stufe {i + 1}</p>
                <RichText text={hilfe.text} className="text-sm" />
              </div>
            );
          })}
          <button
            onClick={handleHilfe}
            className="text-xs text-felsengrau hover:text-bergblau transition-colors underline"
          >
            Hilfe anzeigen (Stufe {hilfeLevel + 1})
          </button>
        </div>
      )}

      {/* Absenden */}
      {!submitted && (
        <button
          onClick={handleSubmit}
          disabled={selected === null}
          className={`w-full py-3 rounded-lg text-sm font-medium transition-colors ${
            selected !== null
              ? 'bg-bergblau text-white hover:bg-bergblau/90'
              : 'bg-nebel text-felsengrau cursor-not-allowed'
          }`}
        >
          Antwort prüfen
        </button>
      )}

      {/* Feedback */}
      {submitted && result && (
        <FeedbackBanner
          korrekt={result.korrekt}
          feedback={result.feedback}
          fehlerTyp={result.fehlerTyp}
          onWeiter={handleWeiter}
          onNochmal={!result.korrekt ? handleNochmal : undefined}
        />
      )}
    </div>
  );
}
