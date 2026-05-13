'use client';

import { useState, useCallback } from 'react';
import type { StoryNode, Perspektive, Schwierigkeit } from '@/lib/types';
import Header from './Header';
import StoryPanel from '@/components/story/StoryPanel';
import MathPanel from '@/components/math/MathPanel';
import { resolveNextNode } from '@/lib/engine/storyEngine';
import { useGameStore } from '@/lib/store/gameStore';
import { getNodeById, getAllNodes } from '@/data/story/akt1';

export default function GameLayout() {
  const {
    userProfile,
    aktProgress,
    currentAkt,
    setCurrentNode,
    completeNode,
    addVersuch,
    initAkt,
  } = useGameStore();

  const progress = aktProgress[currentAkt];
  const currentNodeId = progress?.currentNodeId;

  // Initialize if needed
  if (!progress) {
    initAkt(1, 'akt1_intro');
  }

  const node = currentNodeId ? getNodeById(currentNodeId) : getNodeById('akt1_intro');

  // Mobile tab state
  const [activeTab, setActiveTab] = useState<'story' | 'math' | 'hilfe'>('story');

  // Track if challenge is solved for this node
  const [challengeSolved, setChallengeSolved] = useState(false);

  const isChallenge = node?.typ === 'CHALLENGE' || node?.typ === 'BOSS';

  const handleWeiter = useCallback(() => {
    if (!node) return;

    const schwierigkeit: Schwierigkeit = progress?.schwierigkeit ?? 'GIPFEL';
    const nextId = resolveNextNode(node, {
      aufgabeKorrekt: challengeSolved || !isChallenge,
      schwierigkeit,
    });

    if (nextId) {
      completeNode(currentAkt, node.id);
      setCurrentNode(currentAkt, nextId);
      setChallengeSolved(false);
      setActiveTab('story');
    }
  }, [node, progress, challengeSolved, isChallenge, currentAkt, completeNode, setCurrentNode]);

  const handleChallengeComplete = useCallback(
    (korrekt: boolean, fehlerTyp?: string) => {
      if (!node) return;
      const aufgabe = node.aufgaben?.[progress?.schwierigkeit ?? 'GIPFEL'];
      if (aufgabe) {
        addVersuch(currentAkt, {
          aufgabeId: aufgabe.id,
          eingabe: null,
          korrekt,
          fehlerTyp: fehlerTyp as AufgabeVersuch['fehlerTyp'],
          hilfeGenutzt: 0,
          timestamp: Date.now(),
        });
      }
      if (korrekt) {
        setChallengeSolved(true);
        // Auto-advance for narrative
        const nextId = resolveNextNode(node, {
          aufgabeKorrekt: true,
          schwierigkeit: progress?.schwierigkeit ?? 'GIPFEL',
        });
        if (nextId) {
          completeNode(currentAkt, node.id);
          setCurrentNode(currentAkt, nextId);
          setChallengeSolved(false);
          setActiveTab('story');
        }
      }
    },
    [node, progress, currentAkt, addVersuch, completeNode, setCurrentNode]
  );

  if (!node) {
    return (
      <div className="flex items-center justify-center h-screen bg-pergament">
        <p className="text-felsengrau">Lade Story...</p>
      </div>
    );
  }

  // Calculate progress percentage
  const allNodes = getAllNodes();
  const completedCount = progress?.completedNodes.length ?? 0;
  const fortschritt = Math.round((completedCount / allNodes.length) * 100);

  const isLastNode = !node.branches || node.branches.length === 0;

  return (
    <div className="h-screen flex flex-col">
      <Header
        aktLabel="Akt I – Die Karte"
        szeneLabel={getSzeneLabel(node)}
        schwierigkeit={progress?.schwierigkeit ?? 'GIPFEL'}
        perspektive={userProfile.perspektive}
        fortschritt={fortschritt}
      />

      {/* Mobile Tab Bar */}
      <div className="sm:hidden flex border-b border-nebel bg-white">
        {(['story', 'math'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2.5 text-xs font-medium transition-colors ${
              activeTab === tab
                ? 'text-bergblau border-b-2 border-bergblau'
                : 'text-felsengrau'
            }`}
          >
            {tab === 'story' ? 'Geschichte' : 'Aufgabe'}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden">
        {/* Desktop: Side by side */}
        <div className="hidden sm:flex h-full">
          {/* Story Panel */}
          <div className="w-[45%] lg:w-[40%] border-r border-nebel p-4 overflow-y-auto">
            <StoryPanel
              node={node}
              perspektive={userProfile.perspektive}
              onWeiter={handleWeiter}
              showWeiter={!isChallenge && !isLastNode}
            />
          </div>

          {/* Math Panel */}
          <div className="flex-1 p-4 overflow-y-auto">
            {isChallenge ? (
              <MathPanel
                node={node}
                schwierigkeit={progress?.schwierigkeit ?? 'GIPFEL'}
                onComplete={handleChallengeComplete}
              />
            ) : isLastNode ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="w-16 h-16 rounded-full bg-goldocker/20 flex items-center justify-center mb-4">
                  <span className="text-2xl">&#9733;</span>
                </div>
                <h2 className="text-lg font-bold text-bergblau mb-2">Akt I abgeschlossen!</h2>
                <p className="text-sm text-felsengrau max-w-md">
                  Du hast die Grundlagen der Vektorrechnung gemeistert. Die verlorene Stadt wartet.
                </p>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full text-felsengrau text-sm">
                <p>Lies die Geschichte und klicke &laquo;Weiter&raquo;, um fortzufahren.</p>
              </div>
            )}
          </div>
        </div>

        {/* Mobile: Tab content */}
        <div className="sm:hidden h-full overflow-y-auto p-4">
          {activeTab === 'story' && (
            <StoryPanel
              node={node}
              perspektive={userProfile.perspektive}
              onWeiter={isChallenge ? () => setActiveTab('math') : handleWeiter}
              showWeiter={!isLastNode}
            />
          )}
          {activeTab === 'math' && isChallenge && (
            <MathPanel
              node={node}
              schwierigkeit={progress?.schwierigkeit ?? 'GIPFEL'}
              onComplete={handleChallengeComplete}
            />
          )}
          {activeTab === 'math' && !isChallenge && (
            <div className="flex items-center justify-center h-full text-felsengrau text-sm">
              <p>Diese Szene hat keine Aufgabe.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function getSzeneLabel(node: StoryNode): string {
  switch (node.id) {
    case 'akt1_intro': return 'Das Team versammelt sich';
    case 'akt1_karte_entdeckung': return 'Die Karte wird entdeckt';
    case 'akt1_koordinaten_challenge': return 'Koordinaten bestimmen';
    case 'akt1_vektoren_erklaerung': return 'Vektoren als Wegbeschreibungen';
    case 'akt1_vektoraddition_challenge': return 'Vektoraddition';
    case 'akt1_taleingang': return 'Der Taleingang';
    default: return node.id;
  }
}

// Type import for the callback
import type { AufgabeVersuch } from '@/lib/types';
