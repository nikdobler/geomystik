// =============================================
// GeoMystik -- Core Type Definitions
// =============================================

// --- Enums ---

export type Schwierigkeit = 'TAELER' | 'GIPFEL' | 'GIPFELKREUZ';
export type Perspektive = 'MIRA' | 'NOAH' | 'LEA' | 'ELIAS';
export type Schultyp = 'GYMN' | 'BM_TAL' | 'BM_WD';
export type NodeTyp = 'NARRATIVE' | 'CHALLENGE' | 'BRANCHING' | 'BOSS' | 'DIAGNOSTIC';
export type AufgabenFormat = 'MULTIPLE_CHOICE' | 'FREIE_EINGABE' | 'GEOGEBRA_INTERAKTION' | 'LUECKENTEXT';
export type FehlerTyp = 'RECHEN' | 'KONZEPT' | 'NOTATION' | 'STRATEGIE' | 'UEBERFORDERUNG';

// --- Story Nodes ---

export interface PerspektiveContent {
  dialog: string;
  framing: string;
  emotion?: 'neutral' | 'excited' | 'thinking' | 'worried' | 'determined';
}

export interface DialogEntry {
  character: string;
  text: string;
  emotion?: string;
}

export interface StoryBranch {
  label?: string;
  bedingung: BranchCondition;
  zielNodeId: string;
}

export interface BranchCondition {
  typ: 'aufgabe_korrekt' | 'aufgabe_falsch' | 'wahl' | 'immer';
  stufeMin?: Schwierigkeit;
  stufeMax?: Schwierigkeit;
}

export interface HilfeContent {
  text: string;
  videoUrl?: string;
}

export interface MCOption {
  id: number;
  text: string;
  korrekt: boolean;
  fehlerTyp?: FehlerTyp;
  feedback?: string;
}

export interface AufgabeDefinition {
  id: string;
  format: AufgabenFormat;
  aufgabentext: string;
  geogebraApplet?: string;
  geogebraConfig?: Record<string, unknown>;
  loesung?: {
    typ: 'numerisch' | 'mc' | 'punkt' | 'vektor';
    wert: number | number[] | number[][];
    toleranz?: number;
  };
  optionen?: MCOption[];
  hilfen: [HilfeContent?, HilfeContent?, HilfeContent?];
  maxPunkte: number;
  typischeFehler?: Array<{
    muster: Record<string, unknown>;
    fehlerTyp: FehlerTyp;
    feedback: string;
  }>;
}

export interface StoryNode {
  id: string;
  aktId: number;
  modulId: string;
  typ: NodeTyp;
  sortOrder: number;
  // Perspektive-specific content
  perspektiven: Record<Perspektive, PerspektiveContent>;
  // Shared content
  illustration?: string;
  illustrationAlt?: string;
  audioAmbient?: string;
  // Dialogs (shown in sequence)
  dialoge?: DialogEntry[];
  // Challenge data (only for CHALLENGE/BOSS nodes)
  aufgaben?: Partial<Record<Schwierigkeit, AufgabeDefinition>>;
  // Branching
  branches?: StoryBranch[];
  konvergenzNode?: string;
  // Narrative text (shown as prose, not dialog)
  narrativText?: string;
}

// --- User State ---

export interface UserProfile {
  perspektive: Perspektive;
  schultyp: Schultyp;
  kanton?: string;
}

export interface AufgabeVersuch {
  aufgabeId: string;
  eingabe: unknown;
  korrekt: boolean;
  fehlerTyp?: FehlerTyp;
  feedback?: string;
  hilfeGenutzt: number;
  zeitSekunden?: number;
  timestamp: number;
}

export interface AktProgress {
  aktId: number;
  currentNodeId: string;
  schwierigkeit: Schwierigkeit;
  completedNodes: string[];
  versuche: AufgabeVersuch[];
  begonnenAt?: number;
  abgeschlossenAt?: number;
}

export interface GameState {
  userProfile: UserProfile;
  currentAkt: number;
  aktProgress: Record<number, AktProgress>;
  unlockedBadges: string[];
}

// --- Badges ---

export interface Badge {
  id: string;
  name: string;
  beschreibung: string;
  icon: string;
  freischaltBedingung: string;
}
