@AGENTS.md

# GeoMystik

Browserbasiertes narratives Lernprogramm fuer Geometrie und Mathematik (Schweizer Oberstufe, Sek II). Story-basiertes Lernen mit interaktiver Mathematik als Progressive Web App.

## Tech Stack

- **Framework**: Next.js 16 (App Router) + TypeScript
- **Styling**: Tailwind CSS mit Custom-Design-Tokens (CSS Custom Properties in `globals.css`)
- **State**: Zustand mit `persist` Middleware (localStorage als `geomystik-save`)
- **Mathe-Rendering**: KaTeX (inline + display via `RichText` Komponente)
- **Geometrie**: GeoGebra Apps API (embedded via `deployggb.js`)
- **Icons**: react-icons

## Projektstruktur

```
src/
  app/                    # Next.js App Router
    page.tsx              # Rendert <GameLayout />
    layout.tsx            # Root-Layout (Inter Font, lang="de")
    globals.css           # CSS Custom Properties (Farbpalette), KaTeX, Scrollbar
  components/
    layout/
      GameLayout.tsx      # Haupt-Layout: Desktop 2-Spalten, Mobile Tabs
      Header.tsx          # Logo, Akt/Szene, Fortschritt, Stufe, Perspektive
    story/
      StoryPanel.tsx      # Narrativer Text, Illustration, Dialoge
      DialogBubble.tsx    # Charakter-Sprechblasen mit Avatar
    math/
      MathPanel.tsx       # Dispatcht zu MCChallenge oder Platzhalter
      MCChallenge.tsx     # Multiple-Choice mit 3-Stufen-Hilfe, Fehlertypen
      GeoGebraEmbed.tsx   # GeoGebra-Wrapper mit API-Bridge
    ui/
      KaTeXRenderer.tsx   # LaTeX-Rendering via katex.render()
      RichText.tsx        # Parsed $..$ Mathe, **bold**, *italic*
      FeedbackBanner.tsx  # Erfolg/Fehler-Banner mit fehlerTyp-Tipps
  data/
    story/
      akt1.ts             # 6 Story-Nodes fuer Akt I (komplett mit 4 Perspektiven)
  lib/
    types/index.ts        # Alle TypeScript-Typen (Schwierigkeit, Perspektive, StoryNode, etc.)
    tokens.ts             # Design-Tokens als JS-Objekt
    store/gameStore.ts    # Zustand-Store (Fortschritt, Perspektive, Schwierigkeit)
    engine/storyEngine.ts # Narrative Engine (Branching, Validierung, Fehlerklassifikation)
```

## Farbpalette

| Name | Hex | CSS Variable | Tailwind |
|------|-----|-------------|----------|
| Bergblau | #1B3A5C | --bergblau | bg-bergblau |
| Gletschertuerkis | #4ECDC4 | --gletschertuerkis | bg-gletschertuerkis |
| Sandstein | #D4A574 | --sandstein | bg-sandstein |
| Felsengrau | #6B7B8D | --felsengrau | bg-felsengrau |
| Goldocker | #C4963C | --goldocker | bg-goldocker |
| Alpenrot | #B8475E | --alpenrot | bg-alpenrot |
| Pergament | #F5F0E8 | --pergament | bg-pergament |
| Anthrazit | #2C3E50 | --anthrazit | bg-anthrazit |
| Nebel | #E8E4DF | --nebel | bg-nebel |

Custom Tailwind-Farben sind in `tailwind.config.ts` definiert und korrespondieren mit CSS Custom Properties in `globals.css`.

## Architektur-Entscheidungen

- **Kein Backend im PoC**: Fortschritt wird lokal in localStorage gespeichert
- **Story als Code**: Story-Nodes sind in `src/data/story/` als TypeScript definiert (kein CMS)
- **Branching-Logik**: `storyEngine.ts` evaluiert Bedingungen (aufgabe_korrekt/falsch, stufe) fuer naechsten Node
- **3 Schwierigkeitsstufen**: Taeler (Grundkurs), Gipfel (Leistungskurs), Gipfelkreuz (Erweiterung)
- **4 Perspektiven**: Jeder StoryNode hat 4 Perspektiv-Varianten (Mira/Noah/Lea/Elias) -- nur Dialog/Framing aendert sich, nicht der mathematische Inhalt
- **Fehlerklassifikation**: MCChallenge-Optionen enthalten `fehlerTyp` (RECHEN/KONZEPT/NOTATION/STRATEGIE/UEBERFORDERUNG) fuer gezieltes Feedback
- **GeoGebra**: Eingebettet via Script-Tag, bidirektionale Kommunikation ueber `GeoGebraAPI` Interface

## Konventionen

- Sprache im Code: Englisch (Variablen, Komponenten), Deutsch (UI-Texte, Story-Content)
- Alle Story-Texte verwenden ae/oe/ue statt Umlaute (ASCII-kompatibel)
- Formeln in Story-Texten: `$...$` fuer inline, `$$...$$` fuer Display-Modus
- Komponenten: Funktionale Komponenten mit `'use client'` Direktive wo noetig

## Aktueller Stand (PoC)

- 6 Story-Szenen (Akt I: Intro bis Taleingang)
- 1 Perspektive voll implementiert (Mira), 3 weitere als Varianten vorhanden
- Multiple-Choice-Challenges mit 3-Stufen-Hilfe funktional
- Responsives Layout (Desktop 2-Spalten, Mobile Tab-Navigation)
- GeoGebra-Embedding vorbereitet, noch keine spezifischen Applets konfiguriert
- Freie Eingabe (FREIE_EINGABE) ist Platzhalter -- MathInput-Komponente fehlt noch

## Naechste Schritte

1. Visuelle Assets generieren (siehe `VISUAL_ASSETS.md`)
2. MathInput-Komponente mit virtueller Mathe-Tastatur
3. GeoGebra-Applets fuer Akt I konfigurieren
4. Weitere Akte (II-V) mit Story-Content
5. Backend + Auth (Phase 2)

## Detaillierte Spezifikation

Die vollstaendige technische und inhaltliche Spezifikation liegt als Plan unter:
`~/.claude/plans/synchronous-launching-scone.md`

Enthaelt: DB-Schema, API-Endpunkte, Story-Graph, Adaptive-Engine-Algorithmen, Wireframes, Design-System.

## Dev Server

```bash
npx next dev -p 4000
```

Port 3000 und 3001 sind oft belegt. Port 4000 verwenden.
