import type { StoryNode, StoryBranch, Schwierigkeit, AufgabeVersuch } from '@/lib/types';

/**
 * Resolves the next node ID based on branching conditions.
 */
export function resolveNextNode(
  node: StoryNode,
  context: {
    aufgabeKorrekt?: boolean;
    schwierigkeit: Schwierigkeit;
    wahl?: string;
  }
): string | null {
  if (!node.branches || node.branches.length === 0) return null;

  const stufenOrder: Schwierigkeit[] = ['TAELER', 'GIPFEL', 'GIPFELKREUZ'];

  for (const branch of node.branches) {
    if (matchCondition(branch, context, stufenOrder)) {
      return branch.zielNodeId;
    }
  }

  // Fallback: first branch with 'immer' condition, or the last branch
  const fallback = node.branches.find((b) => b.bedingung.typ === 'immer');
  return fallback?.zielNodeId ?? node.branches[node.branches.length - 1]?.zielNodeId ?? null;
}

function matchCondition(
  branch: StoryBranch,
  context: {
    aufgabeKorrekt?: boolean;
    schwierigkeit: Schwierigkeit;
    wahl?: string;
  },
  stufenOrder: Schwierigkeit[]
): boolean {
  const { bedingung } = branch;

  switch (bedingung.typ) {
    case 'aufgabe_korrekt':
      if (!context.aufgabeKorrekt) return false;
      break;
    case 'aufgabe_falsch':
      if (context.aufgabeKorrekt !== false) return false;
      break;
    case 'wahl':
      if (context.wahl !== branch.label) return false;
      break;
    case 'immer':
      return true;
  }

  // Check stufe constraints
  if (bedingung.stufeMin) {
    const minIdx = stufenOrder.indexOf(bedingung.stufeMin);
    const currentIdx = stufenOrder.indexOf(context.schwierigkeit);
    if (currentIdx < minIdx) return false;
  }

  if (bedingung.stufeMax) {
    const maxIdx = stufenOrder.indexOf(bedingung.stufeMax);
    const currentIdx = stufenOrder.indexOf(context.schwierigkeit);
    if (currentIdx > maxIdx) return false;
  }

  return true;
}

/**
 * Validates an answer for a multiple choice question.
 */
export function validateMCAnswer(
  aufgabe: { optionen?: Array<{ id: number; korrekt: boolean; fehlerTyp?: string; feedback?: string }> },
  selectedId: number
): { korrekt: boolean; feedback?: string; fehlerTyp?: string } {
  if (!aufgabe.optionen) return { korrekt: false };
  const selected = aufgabe.optionen.find((o) => o.id === selectedId);
  if (!selected) return { korrekt: false, feedback: 'Ungueltige Auswahl.' };
  return {
    korrekt: selected.korrekt,
    feedback: selected.korrekt ? 'Richtig!' : selected.feedback,
    fehlerTyp: selected.korrekt ? undefined : selected.fehlerTyp,
  };
}

/**
 * Validates a numeric answer with tolerance.
 */
export function validateNumericAnswer(
  expected: number | number[],
  given: number | number[],
  toleranz = 0.01
): boolean {
  if (Array.isArray(expected) && Array.isArray(given)) {
    if (expected.length !== given.length) return false;
    return expected.every((v, i) => Math.abs(v - (given[i] ?? Infinity)) <= toleranz);
  }
  if (typeof expected === 'number' && typeof given === 'number') {
    return Math.abs(expected - given) <= toleranz;
  }
  return false;
}

/**
 * Gets the aufgabe for the current schwierigkeit, falling back to lower levels.
 */
export function getAufgabeForStufe(
  node: StoryNode,
  schwierigkeit: Schwierigkeit
): StoryNode['aufgaben'] extends undefined ? undefined : NonNullable<StoryNode['aufgaben']>[Schwierigkeit] | undefined {
  if (!node.aufgaben) return undefined;
  const fallbackOrder: Schwierigkeit[] = [schwierigkeit, 'GIPFEL', 'TAELER'];
  for (const stufe of fallbackOrder) {
    if (node.aufgaben[stufe]) return node.aufgaben[stufe];
  }
  return undefined;
}

/**
 * Builds a AufgabeVersuch record from submission data.
 */
export function buildVersuch(
  aufgabeId: string,
  eingabe: unknown,
  korrekt: boolean,
  fehlerTyp?: string,
  feedback?: string,
  hilfeGenutzt = 0
): AufgabeVersuch {
  return {
    aufgabeId,
    eingabe,
    korrekt,
    fehlerTyp: fehlerTyp as AufgabeVersuch['fehlerTyp'],
    feedback,
    hilfeGenutzt,
    timestamp: Date.now(),
  };
}
