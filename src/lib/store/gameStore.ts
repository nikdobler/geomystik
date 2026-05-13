'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  GameState,
  Schwierigkeit,
  Perspektive,
  AufgabeVersuch,
  AktProgress,
} from '@/lib/types';

interface GameStore extends GameState {
  // Navigation
  setCurrentNode: (aktId: number, nodeId: string) => void;
  completeNode: (aktId: number, nodeId: string) => void;

  // Schwierigkeit
  setSchwierigkeit: (aktId: number, stufe: Schwierigkeit) => void;

  // Aufgaben
  addVersuch: (aktId: number, versuch: AufgabeVersuch) => void;

  // Profil
  setPerspektive: (p: Perspektive) => void;

  // Badges
  unlockBadge: (badgeId: string) => void;

  // Init
  initAkt: (aktId: number, startNodeId: string) => void;

  // Reset
  reset: () => void;
}

const defaultState: GameState = {
  userProfile: {
    perspektive: 'MIRA',
    schultyp: 'GYMN',
  },
  currentAkt: 1,
  aktProgress: {},
  unlockedBadges: [],
};

function getOrCreateAktProgress(
  state: GameState,
  aktId: number
): AktProgress {
  return (
    state.aktProgress[aktId] ?? {
      aktId,
      currentNodeId: '',
      schwierigkeit: 'GIPFEL',
      completedNodes: [],
      versuche: [],
    }
  );
}

export const useGameStore = create<GameStore>()(
  persist(
    (set) => ({
      ...defaultState,

      setCurrentNode: (aktId, nodeId) =>
        set((state) => {
          const progress = getOrCreateAktProgress(state, aktId);
          return {
            currentAkt: aktId,
            aktProgress: {
              ...state.aktProgress,
              [aktId]: { ...progress, currentNodeId: nodeId },
            },
          };
        }),

      completeNode: (aktId, nodeId) =>
        set((state) => {
          const progress = getOrCreateAktProgress(state, aktId);
          if (progress.completedNodes.includes(nodeId)) return state;
          return {
            aktProgress: {
              ...state.aktProgress,
              [aktId]: {
                ...progress,
                completedNodes: [...progress.completedNodes, nodeId],
              },
            },
          };
        }),

      setSchwierigkeit: (aktId, stufe) =>
        set((state) => {
          const progress = getOrCreateAktProgress(state, aktId);
          return {
            aktProgress: {
              ...state.aktProgress,
              [aktId]: { ...progress, schwierigkeit: stufe },
            },
          };
        }),

      addVersuch: (aktId, versuch) =>
        set((state) => {
          const progress = getOrCreateAktProgress(state, aktId);
          return {
            aktProgress: {
              ...state.aktProgress,
              [aktId]: {
                ...progress,
                versuche: [...progress.versuche, versuch],
              },
            },
          };
        }),

      setPerspektive: (p) =>
        set((state) => ({
          userProfile: { ...state.userProfile, perspektive: p },
        })),

      unlockBadge: (badgeId) =>
        set((state) => {
          if (state.unlockedBadges.includes(badgeId)) return state;
          return { unlockedBadges: [...state.unlockedBadges, badgeId] };
        }),

      initAkt: (aktId, startNodeId) =>
        set((state) => {
          if (state.aktProgress[aktId]) return { currentAkt: aktId };
          return {
            currentAkt: aktId,
            aktProgress: {
              ...state.aktProgress,
              [aktId]: {
                aktId,
                currentNodeId: startNodeId,
                schwierigkeit: 'GIPFEL',
                completedNodes: [],
                versuche: [],
                begonnenAt: Date.now(),
              },
            },
          };
        }),

      reset: () => set(defaultState),
    }),
    {
      name: 'geomystik-save',
    }
  )
);
