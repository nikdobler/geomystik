import type { StoryNode } from '@/lib/types';

const akt1Nodes: StoryNode[] = [
  // =============================================
  // SZENE 1: Intro -- Team trifft sich
  // =============================================
  {
    id: 'akt1_intro',
    aktId: 1,
    modulId: 'A',
    typ: 'NARRATIVE',
    sortOrder: 1,
    illustration: '/images/eth_archiv.jpg',
    illustrationAlt: 'Ein altes Archiv mit hohen Bücherregalen und einem grossen Tisch, auf dem vergilbte Dokumente liegen.',
    perspektiven: {
      MIRA: {
        dialog: 'Als ich die Tür zum Archiv öffne, spüre ich sofort: Hier liegt etwas Besonderes verborgen. Die Proportionen dieses Raumes allein sind schon faszinierend.',
        framing: 'architektonisch',
        emotion: 'excited',
      },
      NOAH: {
        dialog: 'Professorin Tanaka hat uns nicht ohne Grund hierher bestellt. Ihre Nachricht enthielt verschlüsselte Koordinaten -- das hat mein Interesse sofort geweckt.',
        framing: 'algorithmisch',
        emotion: 'thinking',
      },
      LEA: {
        dialog: 'Ein Archiv voller unentdeckter Geheimnisse! Ich kann es kaum erwarten, die alten Dokumente in die Hand zu nehmen und herauszufinden, was sie verbergen.',
        framing: 'experimentell',
        emotion: 'excited',
      },
      ELIAS: {
        dialog: 'Die Symmetrie der Regale, das Spiel von Licht und Schatten auf den alten Einbänden -- dieser Raum erzählt seine eigene Geschichte.',
        framing: 'aesthetisch',
        emotion: 'neutral',
      },
    },
    dialoge: [
      {
        character: 'tanaka',
        text: 'Willkommen. Was ich euch zeigen möchte, wurde vor drei Wochen bei Restaurationsarbeiten entdeckt. Es könnte unser Verständnis der Schweizer Mathematikgeschichte grundlegend verändern.',
      },
      {
        character: 'tanaka',
        text: 'Seht her -- eine Karte. Aber keine gewöhnliche. Die Symbole darauf verwenden ein mathematisches Koordinatensystem, das seiner Zeit weit voraus war.',
      },
    ],
    narrativText: 'Professorin Tanaka breitet ein vergilbtes Pergament auf dem Tisch aus. Darauf ist eine Berglandschaft skizziert, durchzogen von feinen Linien und Punkten, die mit Zahlenpaaren beschriftet sind. In der Mitte des Hochtals ist ein Kreis eingezeichnet, darin ein einzelnes Wort: «Geometria».',
    branches: [
      {
        bedingung: { typ: 'immer' },
        zielNodeId: 'akt1_karte_entdeckung',
      },
    ],
  },

  // =============================================
  // SZENE 2: Die Karte -- Koordinatensystem entdecken
  // =============================================
  {
    id: 'akt1_karte_entdeckung',
    aktId: 1,
    modulId: 'A',
    typ: 'NARRATIVE',
    sortOrder: 2,
    illustration: '/images/alte_karte.jpg',
    illustrationAlt: 'Eine alte Karte mit eingezeichneten Punkten, Linien und einem Koordinatengitter über einer Berglandschaft.',
    perspektiven: {
      MIRA: {
        dialog: 'Seht ihr das Gitternetz? Das ist ein Koordinatensystem! Die Punkte auf der Karte haben alle Zahlenwerte -- wie bei einem Bauplan.',
        framing: 'architektonisch',
        emotion: 'excited',
      },
      NOAH: {
        dialog: 'Die Beschriftung folgt einem System: Jeder Punkt hat drei Werte. Das muss ein dreidimensionales Koordinatensystem sein -- x, y und z.',
        framing: 'algorithmisch',
        emotion: 'thinking',
      },
      LEA: {
        dialog: 'Drei Zahlen pro Punkt? Spannend! Die dritte Zahl könnte die Höhe sein. Lasst uns ein paar Punkte identifizieren und schauen, ob das Sinn ergibt.',
        framing: 'experimentell',
        emotion: 'excited',
      },
      ELIAS: {
        dialog: 'Das Gitter liegt über der Landschaft wie ein unsichtbares Netz. Es ist, als hätte jemand die Schönheit der Berge in Zahlen übersetzt.',
        framing: 'aesthetisch',
        emotion: 'neutral',
      },
    },
    dialoge: [
      {
        character: 'tanaka',
        text: 'Genau. Die Stadtgründer:innen verwendeten ein kartesisches Koordinatensystem -- benannt nach René Descartes, obwohl diese Karte möglicherweise älter ist als seine Veröffentlichungen.',
      },
      {
        character: 'tanaka',
        text: 'Euer erster Schritt: Identifiziert die Landmarken auf der Karte und bestimmt ihre Koordinaten. Nur so können wir den Weg ins Hochtal finden.',
      },
    ],
    branches: [
      {
        bedingung: { typ: 'immer' },
        zielNodeId: 'akt1_koordinaten_challenge',
      },
    ],
  },

  // =============================================
  // SZENE 3: Challenge -- Koordinaten bestimmen
  // =============================================
  {
    id: 'akt1_koordinaten_challenge',
    aktId: 1,
    modulId: 'A',
    typ: 'CHALLENGE',
    sortOrder: 3,
    illustration: '/images/karte_detail.jpg',
    illustrationAlt: 'Detailausschnitt der Karte mit markierten Landmarken: Steinadler, Gletschersee, Alte Brücke.',
    perspektiven: {
      MIRA: {
        dialog: 'Ich markiere die Landmarken auf meinem Tablet. Wenn wir die Koordinaten richtig ablesen, können wir die Abstände berechnen.',
        framing: 'architektonisch',
        emotion: 'determined',
      },
      NOAH: {
        dialog: 'Lasst mich die Koordinaten in mein Programm eingeben. Dann kann ich die Abstände automatisch berechnen.',
        framing: 'algorithmisch',
        emotion: 'determined',
      },
      LEA: {
        dialog: 'Ich schätze erst mal grob ab und vergleiche dann mit den genauen Werten. So bekomme ich ein Gefühl für die Grössenordnungen.',
        framing: 'experimentell',
        emotion: 'thinking',
      },
      ELIAS: {
        dialog: 'Die Punkte bilden ein Muster. Wenn ich sie verbinde, sehe ich vielleicht die Struktur, die dahinter steckt.',
        framing: 'aesthetisch',
        emotion: 'thinking',
      },
    },
    narrativText: 'Die Karte zeigt drei deutlich markierte Landmarken im Hochtal: den «Steinadler» (ein markanter Felsen), den «Gletschersee» und die «Alte Brücke». Bestimme den Verbindungsvektor zwischen zwei Landmarken, um den Weg ins Tal zu finden.',
    aufgaben: {
      TAELER: {
        id: 'A1_T_01',
        format: 'MULTIPLE_CHOICE',
        aufgabentext: 'Die Landmarke «Steinadler» hat die Koordinaten A(3|2|7) und die Landmarke «Gletschersee» die Koordinaten B(5|−1|4).\n\nWelcher Vektor beschreibt den Weg von A nach B?',
        optionen: [
          {
            id: 0,
            text: '\\vec{AB} = \\begin{pmatrix} 2 \\\\ -3 \\\\ -3 \\end{pmatrix}',
            korrekt: true,
          },
          {
            id: 1,
            text: '\\vec{AB} = \\begin{pmatrix} 8 \\\\ 1 \\\\ 11 \\end{pmatrix}',
            korrekt: false,
            fehlerTyp: 'KONZEPT',
            feedback: 'Du hast die Koordinaten addiert statt subtrahiert. Der Verbindungsvektor berechnet sich als B − A, nicht B + A.',
          },
          {
            id: 2,
            text: '\\vec{AB} = \\begin{pmatrix} -2 \\\\ 3 \\\\ 3 \\end{pmatrix}',
            korrekt: false,
            fehlerTyp: 'KONZEPT',
            feedback: 'Du hast A − B berechnet statt B − A. Das wäre der Weg von B nach A -- also die Gegenrichtung.',
          },
          {
            id: 3,
            text: '\\vec{AB} = \\begin{pmatrix} 2 \\\\ -3 \\\\ 3 \\end{pmatrix}',
            korrekt: false,
            fehlerTyp: 'RECHEN',
            feedback: 'Prüfe die z-Komponente nochmals: 4 − 7 = −3, nicht 3.',
          },
        ],
        hilfen: [
          { text: 'Der Verbindungsvektor von A nach B berechnet sich als $\\vec{AB} = B - A$. Subtrahiere komponentenweise: Jede Koordinate von B minus die entsprechende Koordinate von A.' },
          { text: 'Schritt 1: x-Komponente: 5 − 3 = ?\nSchritt 2: y-Komponente: (−1) − 2 = ?\nSchritt 3: z-Komponente: 4 − 7 = ?' },
          { text: '$\\vec{AB} = B - A = \\begin{pmatrix} 5-3 \\\\ (-1)-2 \\\\ 4-7 \\end{pmatrix} = \\begin{pmatrix} 2 \\\\ -3 \\\\ -3 \\end{pmatrix}$\n\nDer Vektor zeigt: 2 Einheiten nach rechts, 3 nach unten und 3 nach vorne -- das ist der direkte Weg vom Steinadler zum Gletschersee.' },
        ],
        maxPunkte: 1,
      },
      GIPFEL: {
        id: 'A1_G_01',
        format: 'FREIE_EINGABE',
        aufgabentext: 'Die Karte zeigt drei Landmarken:\n- **Steinadler** A(3|2|7)\n- **Gletschersee** B(5|−1|4)\n- **Alte Brücke** C(1|4|5)\n\nBerechne den Verbindungsvektor $\\vec{AB}$ und den Abstand $|\\vec{AC}|$ zwischen Steinadler und Alter Brücke.',
        loesung: {
          typ: 'vektor',
          wert: [[2, -3, -3], [3]],  // AB vector and |AC| = 3
          toleranz: 0.1,
        },
        hilfen: [
          { text: 'Für den Verbindungsvektor: $\\vec{AB} = B - A$. Für den Abstand: $|\\vec{AC}| = \\sqrt{(c_1-a_1)^2 + (c_2-a_2)^2 + (c_3-a_3)^2}$.' },
          undefined,
          undefined,
        ],
        maxPunkte: 2,
      },
      GIPFELKREUZ: {
        id: 'A1_GK_01',
        format: 'FREIE_EINGABE',
        aufgabentext: 'Die Karte zeigt drei Landmarken:\n- **Steinadler** A(3|2|7)\n- **Gletschersee** B(5|−1|4)\n- **Alte Brücke** C(1|4|5)\n\nBerechne den Flächeninhalt des Dreiecks ABC mithilfe des Kreuzprodukts. Begründe dein Vorgehen.',
        loesung: {
          typ: 'numerisch',
          wert: [6.78], // 0.5 * |AB x AC|
          toleranz: 0.1,
        },
        hilfen: [
          { text: 'Der Flächeninhalt eines Dreiecks kann über das Kreuzprodukt berechnet werden: $A = \\frac{1}{2} |\\vec{AB} \\times \\vec{AC}|$.' },
          undefined,
          undefined,
        ],
        maxPunkte: 3,
      },
    },
    branches: [
      {
        bedingung: { typ: 'aufgabe_korrekt' },
        zielNodeId: 'akt1_vektoren_erklaerung',
      },
      {
        bedingung: { typ: 'aufgabe_falsch' },
        zielNodeId: 'akt1_koordinaten_challenge', // retry same node
      },
    ],
  },

  // =============================================
  // SZENE 4: Erklärung -- Vektoren als Wegbeschreibungen
  // =============================================
  {
    id: 'akt1_vektoren_erklaerung',
    aktId: 1,
    modulId: 'A',
    typ: 'NARRATIVE',
    sortOrder: 4,
    illustration: '/images/vektoren_karte.jpg',
    illustrationAlt: 'Die Karte mit leuchtenden Pfeilen zwischen den Landmarken, die die berechneten Vektoren darstellen.',
    perspektiven: {
      MIRA: {
        dialog: 'Perfekt! Jetzt haben wir Wegbeschreibungen zwischen den Landmarken. Ein Vektor ist wie eine Bauanweisung: Er sagt dir, wie weit und in welche Richtung du gehen musst.',
        framing: 'architektonisch',
        emotion: 'excited',
      },
      NOAH: {
        dialog: 'Die Vektoren sind im Grunde Differenzen von Koordinaten. Drei Zahlen, die eine Verschiebung im Raum beschreiben. Elegant und präzise.',
        framing: 'algorithmisch',
        emotion: 'neutral',
      },
      LEA: {
        dialog: 'Das ergibt Sinn! Ein Vektor ist wie ein Kompass mit eingebauter Entfernungsmessung. Richtung und Länge -- das brauchen wir, um den Weg zu finden.',
        framing: 'experimentell',
        emotion: 'excited',
      },
      ELIAS: {
        dialog: 'Die Pfeile auf der Karte haben fast etwas Poetisches. Sie verbinden die Punkte zu einem Netzwerk -- wie Linien in einer Zeichnung, die dem Raum Struktur geben.',
        framing: 'aesthetisch',
        emotion: 'neutral',
      },
    },
    dialoge: [
      {
        character: 'tanaka',
        text: 'Gut gemacht. Vektoren sind die Sprache der Geometrie -- sie beschreiben Verschiebungen, Kräfte und Richtungen. Die Stadtgründer:innen haben sie als «Wegweiser» in ihre Karte eingebaut.',
      },
      {
        character: 'tanaka',
        text: 'Aber die Karte zeigt noch mehr: Mehrere Wege führen ins Hochtal. Um den optimalen Pfad zu finden, müsst ihr Vektoren addieren -- mehrere Etappen zu einem Gesamtweg zusammensetzen.',
      },
    ],
    branches: [
      {
        bedingung: { typ: 'immer' },
        zielNodeId: 'akt1_vektoraddition_challenge',
      },
    ],
  },

  // =============================================
  // SZENE 5: Challenge -- Vektoraddition
  // =============================================
  {
    id: 'akt1_vektoraddition_challenge',
    aktId: 1,
    modulId: 'A',
    typ: 'CHALLENGE',
    sortOrder: 5,
    illustration: '/images/weg_etappen.jpg',
    illustrationAlt: 'Drei Pfeile auf der Karte, die einen mehrstufigen Weg durch das Hochtal beschreiben.',
    perspektiven: {
      MIRA: {
        dialog: 'Drei Etappen ergeben einen Gesamtweg. Wir müssen die Vektoren addieren, um zu sehen, wo wir am Ende landen.',
        framing: 'architektonisch',
        emotion: 'determined',
      },
      NOAH: {
        dialog: 'Vektoraddition: Komponentenweise addieren. Simpel, aber mächtig.',
        framing: 'algorithmisch',
        emotion: 'neutral',
      },
      LEA: {
        dialog: 'Stellt euch vor, ihr lauft drei Etappen hintereinander. Wo kommt ihr raus? Das ist Vektoraddition in Aktion!',
        framing: 'experimentell',
        emotion: 'excited',
      },
      ELIAS: {
        dialog: 'Wenn man die Pfeile aneinanderlegt, entsteht ein neuer, grösserer Pfeil. Die Einzelteile verschmelzen zu einem Ganzen.',
        framing: 'aesthetisch',
        emotion: 'thinking',
      },
    },
    narrativText: 'Die Karte zeigt einen Weg mit drei Etappen vom Dorfrand bis zum Taleingang. Jede Etappe ist als Vektor angegeben. Berechne den Gesamtweg.',
    aufgaben: {
      TAELER: {
        id: 'A1_T_02',
        format: 'MULTIPLE_CHOICE',
        aufgabentext: 'Der Weg ins Hochtal besteht aus drei Etappen:\n\n$\\vec{v_1} = \\begin{pmatrix} 1 \\\\ 3 \\\\ 2 \\end{pmatrix}$, $\\vec{v_2} = \\begin{pmatrix} 4 \\\\ -1 \\\\ 1 \\end{pmatrix}$, $\\vec{v_3} = \\begin{pmatrix} -2 \\\\ 2 \\\\ 3 \\end{pmatrix}$\n\nWelcher Vektor beschreibt den Gesamtweg $\\vec{v_1} + \\vec{v_2} + \\vec{v_3}$?',
        optionen: [
          {
            id: 0,
            text: '\\begin{pmatrix} 3 \\\\ 4 \\\\ 6 \\end{pmatrix}',
            korrekt: true,
          },
          {
            id: 1,
            text: '\\begin{pmatrix} 7 \\\\ 6 \\\\ 6 \\end{pmatrix}',
            korrekt: false,
            fehlerTyp: 'RECHEN',
            feedback: 'Prüfe die x- und y-Komponente. Addiere sorgfältig: 1 + 4 + (−2) = 3 und 3 + (−1) + 2 = 4.',
          },
          {
            id: 2,
            text: '\\begin{pmatrix} 3 \\\\ 4 \\\\ -6 \\end{pmatrix}',
            korrekt: false,
            fehlerTyp: 'RECHEN',
            feedback: 'Die z-Komponente ist positiv: 2 + 1 + 3 = 6, nicht −6.',
          },
          {
            id: 3,
            text: '\\begin{pmatrix} -3 \\\\ -4 \\\\ -6 \\end{pmatrix}',
            korrekt: false,
            fehlerTyp: 'KONZEPT',
            feedback: 'Du hast alle Vorzeichen vertauscht. Bei der Vektoraddition addierst du die Komponenten direkt -- ohne Vorzeichenwechsel.',
          },
        ],
        hilfen: [
          { text: 'Addiere die Vektoren komponentenweise: Jede x-, y- und z-Komponente separat zusammenzählen.' },
          { text: 'x: 1 + 4 + (−2) = ?\ny: 3 + (−1) + 2 = ?\nz: 2 + 1 + 3 = ?' },
          { text: '$\\vec{v_1} + \\vec{v_2} + \\vec{v_3} = \\begin{pmatrix} 1+4+(-2) \\\\ 3+(-1)+2 \\\\ 2+1+3 \\end{pmatrix} = \\begin{pmatrix} 3 \\\\ 4 \\\\ 6 \\end{pmatrix}$' },
        ],
        maxPunkte: 1,
      },
      GIPFEL: {
        id: 'A1_G_02',
        format: 'FREIE_EINGABE',
        aufgabentext: 'Der Weg ins Hochtal besteht aus drei Etappen:\n\n$\\vec{v_1} = \\begin{pmatrix} 1 \\\\ 3 \\\\ 2 \\end{pmatrix}$, $\\vec{v_2} = \\begin{pmatrix} 4 \\\\ -1 \\\\ 1 \\end{pmatrix}$, $\\vec{v_3} = \\begin{pmatrix} -2 \\\\ 2 \\\\ 3 \\end{pmatrix}$\n\nBerechne:\n1. Den Gesamtvektor $\\vec{v} = \\vec{v_1} + \\vec{v_2} + \\vec{v_3}$\n2. Die Gesamtlänge des Weges $|\\vec{v}|$\n3. Ist der direkte Weg kürzer als die Summe der Einzeletappen? Begründe.',
        loesung: {
          typ: 'vektor',
          wert: [[3, 4, 6]],
          toleranz: 0.1,
        },
        hilfen: [
          { text: 'Addiere komponentenweise. Die Länge berechnest du mit $|\\vec{v}| = \\sqrt{v_1^2 + v_2^2 + v_3^2}$. Für Teil 3: Vergleiche $|\\vec{v}|$ mit $|\\vec{v_1}| + |\\vec{v_2}| + |\\vec{v_3}|$.' },
          undefined,
          undefined,
        ],
        maxPunkte: 3,
      },
    },
    branches: [
      {
        bedingung: { typ: 'aufgabe_korrekt' },
        zielNodeId: 'akt1_taleingang',
      },
      {
        bedingung: { typ: 'aufgabe_falsch' },
        zielNodeId: 'akt1_vektoraddition_challenge',
      },
    ],
  },

  // =============================================
  // SZENE 6: Finale -- Taleingang gefunden
  // =============================================
  {
    id: 'akt1_taleingang',
    aktId: 1,
    modulId: 'A',
    typ: 'NARRATIVE',
    sortOrder: 6,
    illustration: '/images/taleingang.jpg',
    illustrationAlt: 'Ein majestätischer Taleingang zwischen zwei Felswänden, dahinter Nebel und die Andeutung einer verborgenen Stadt.',
    perspektiven: {
      MIRA: {
        dialog: 'Da ist er -- der Taleingang! Die Koordinaten stimmen exakt überein. Die Mathematik hat uns hierher geführt.',
        framing: 'architektonisch',
        emotion: 'excited',
      },
      NOAH: {
        dialog: 'Position bestätigt. Die Vektorberechnung war korrekt. Was auch immer hinter diesem Eingang liegt -- wir haben den Schlüssel gefunden.',
        framing: 'algorithmisch',
        emotion: 'determined',
      },
      LEA: {
        dialog: 'Unglaublich! Wir stehen tatsächlich vor dem Eingang. Ich spüre förmlich, wie die Geschichte dieses Ortes in der Luft liegt.',
        framing: 'experimentell',
        emotion: 'excited',
      },
      ELIAS: {
        dialog: 'Die Felswände rahmen den Eingang wie ein Torbogen. Wer auch immer diese Stadt gebaut hat, hatte nicht nur mathematisches, sondern auch ästhetisches Gespür.',
        framing: 'aesthetisch',
        emotion: 'excited',
      },
    },
    dialoge: [
      {
        character: 'tanaka',
        text: 'Hervorragend. Ihr habt die Karte entschlüsselt und den Taleingang lokalisiert. Die Vektoren waren der erste Schlüssel.',
      },
      {
        character: 'tanaka',
        text: 'Aber seht -- die Karte zeigt noch etwas: Ein riesiges Tor versperrt den Zugang zur Stadt. Seine Mechanik beruht auf Ebenen und Schnittgeraden. Das wird eure nächste Herausforderung.',
      },
    ],
    narrativText: 'Das Team steht vor dem Eingang zum Hochtal. Vor ihnen erhebt sich ein gewaltiges Tor aus Stein und Metall, dessen Oberfläche mit geometrischen Mustern bedeckt ist. Die Karte in Miras Händen beginnt zu leuchten -- als würde sie auf die Nähe der Stadt reagieren.\n\n**Akt I abgeschlossen.** Du hast die Grundlagen der Vektorrechnung gemeistert: Koordinaten, Verbindungsvektoren und Vektoraddition.',
    branches: [],
  },
];

export default akt1Nodes;

export function getNodeById(id: string): StoryNode | undefined {
  return akt1Nodes.find((n) => n.id === id);
}

export function getFirstNode(): StoryNode {
  return akt1Nodes[0];
}

export function getAllNodes(): StoryNode[] {
  return akt1Nodes;
}
