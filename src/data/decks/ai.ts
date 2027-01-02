import type { SeedDeck } from '../seed';
import { group } from './util';

// Deck of the week, 2026-12-12.

const basics = group('Grundlagen', [
  { front: 'Was ist künstliche Intelligenz (KI)?', back: 'Computersysteme, die Aufgaben lösen, für die man sonst menschliche Intelligenz braucht – etwa Sprache verstehen, Bilder erkennen oder Entscheidungen treffen.', note: 'Englisch: artificial intelligence (AI).' },
  { front: 'Schwache vs. starke KI', back: 'Schwache KI löst eng begrenzte Aufgaben, z. B. Gesichter erkennen. Starke KI (auch AGI) könnte jede geistige Aufgabe so gut wie ein Mensch lösen.', note: 'Alle heutigen Systeme gelten als schwache KI. Ob und wann es AGI geben wird, ist umstritten.' },
  { front: 'Was ist maschinelles Lernen?', back: 'Ein Teilgebiet der KI: Statt feste Regeln zu programmieren, lernt der Computer Muster aus Beispieldaten.', note: 'Englisch: machine learning (ML).' },
  { front: 'Was ist ein künstliches neuronales Netz?', back: 'Ein Rechenmodell aus vielen verbundenen Knoten in Schichten, lose nach dem Vorbild des Gehirns. Beim Training werden die Gewichte der Verbindungen angepasst.' },
  { front: 'Was ist Deep Learning?', back: 'Maschinelles Lernen mit neuronalen Netzen aus sehr vielen Schichten. Es steckt hinter Bilderkennung, Spracherkennung und Chatbots.' },
  { front: 'Was sind Trainingsdaten?', back: 'Die Beispiele, aus denen ein Modell lernt. Ihre Menge und Qualität bestimmen maßgeblich, wie gut das Modell wird.', note: 'Merksatz: „Garbage in, garbage out.“' },
  { front: 'Überwachtes vs. unüberwachtes Lernen', back: 'Beim überwachten Lernen sind die Beispiele beschriftet („Katze“, „Hund“). Beim unüberwachten Lernen sucht das Modell selbst nach Mustern und Gruppen.' },
  { front: 'Was ist bestärkendes Lernen?', back: 'Ein Modell lernt durch Ausprobieren: Für gute Aktionen gibt es eine Belohnung, für schlechte eine Strafe.', note: 'Englisch: reinforcement learning. So lernte AlphaGo, besser Go zu spielen.' },
  { front: 'Was ist Overfitting?', back: 'Ein Modell lernt die Trainingsdaten auswendig, statt allgemeine Muster zu erkennen – und versagt dann bei neuen Daten.', note: 'Wie ein Schüler, der alte Prüfungen auswendig lernt, aber den Stoff nicht versteht.' },
]);

const languageModels = group('Sprachmodelle', [
  { front: 'Was ist generative KI?', back: 'KI, die neue Inhalte erzeugt: Texte, Bilder, Musik, Videos oder Code.' },
  { front: 'Was ist ein großes Sprachmodell (LLM)?', back: 'Ein riesiges neuronales Netz, das mit enormen Textmengen trainiert wurde und Text Wort für Wort fortsetzt. Darauf beruhen Chatbots wie ChatGPT, Claude oder Gemini.', note: 'LLM = Large Language Model.' },
  { front: 'Was ist ein Token (KI)?', back: 'Die Einheit, in der ein Sprachmodell Text verarbeitet: ein Wort, ein Wortteil oder ein Satzzeichen.', note: 'Grob gilt im Englischen: 1 Token ≈ ¾ Wort. Preise und Grenzen werden oft in Tokens angegeben.' },
  { front: 'Was ist ein Prompt?', back: 'Die Eingabe oder Anweisung, die man einem KI-Modell gibt.', note: 'Je klarer Ziel, Kontext und gewünschtes Format beschrieben sind, desto besser die Antwort.' },
  { front: 'Was ist das Kontextfenster?', back: 'Die Textmenge (in Tokens), die ein Sprachmodell auf einmal berücksichtigen kann – Eingabe und bisheriges Gespräch zusammen.' },
  { front: 'Was ist eine Halluzination (KI)?', back: 'Eine Antwort, die überzeugend klingt, aber erfunden oder falsch ist – etwa ein Zitat oder eine Quelle, die es nicht gibt.', note: 'Darum wichtige Fakten aus KI-Antworten immer nachprüfen.' },
  { front: 'Was ist ein Transformer?', back: 'Die Netzwerk-Architektur hinter heutigen Sprachmodellen. Ihr Kern, der Attention-Mechanismus, gewichtet, welche Wörter im Text füreinander wichtig sind.', note: 'Vorgestellt 2017 von Google-Forschern im Aufsatz „Attention Is All You Need“. Das T in GPT steht dafür.' },
  { front: 'Was ist Fine-Tuning?', back: 'Ein bereits trainiertes Modell wird mit zusätzlichen, speziellen Daten nachtrainiert, z. B. für medizinische Texte oder einen bestimmten Stil.' },
  { front: 'Was ist RAG (Retrieval-Augmented Generation)?', back: 'Das Modell sucht vor der Antwort passende Dokumente heraus, z. B. aus Firmenunterlagen, und stützt seine Antwort darauf.', note: 'So kann es aktuelles oder internes Wissen nutzen, ohne neu trainiert zu werden.' },
  { front: 'Was bewirkt die Temperatur bei einem Sprachmodell?', back: 'Sie steuert den Zufall: Niedrige Werte liefern vorhersehbare, sachliche Antworten, hohe Werte vielfältigere und kreativere.' },
]);

const history = group('Geschichte', [
  { front: 'Was ist der Turing-Test?', back: 'Ein Gedankenexperiment: Kann ein Mensch im schriftlichen Gespräch nicht unterscheiden, ob er mit Mensch oder Maschine spricht, gilt die Maschine als intelligent.', note: 'Vorgeschlagen 1950 von Alan Turing.' },
  { front: 'Wann entstand der Begriff „künstliche Intelligenz“?', back: 'Mitte der 1950er-Jahre: John McCarthy prägte ihn für die Dartmouth-Konferenz 1956, die als Geburtsstunde der KI-Forschung gilt.' },
  { front: 'Was war der „KI-Winter“?', back: 'Phasen, in denen nach übertriebenen Erwartungen Begeisterung und Forschungsgelder für KI stark zurückgingen, vor allem in den 1970er- und späten 1980er-Jahren.' },
  { front: 'Was gelang Deep Blue 1997?', back: 'Der IBM-Schachcomputer besiegte als erster Computer einen amtierenden Schachweltmeister, Garri Kasparow, in einem Wettkampf über sechs Partien.' },
  { front: 'Was gelang AlphaGo 2016?', back: 'Das Programm von Google DeepMind schlug den Go-Spitzenspieler Lee Sedol mit 4:1.', note: 'Go galt wegen seiner riesigen Zahl möglicher Züge lange als zu schwer für Computer.' },
  { front: 'Wann erschien ChatGPT?', back: 'Am 30. November 2022. Es erreichte in rund zwei Monaten geschätzt 100 Millionen Nutzer und machte generative KI weltweit bekannt.' },
]);

const society = group('Gesellschaft', [
  { front: 'Was ist Bias in der KI?', back: 'Eine Verzerrung: Enthalten die Trainingsdaten Vorurteile, übernimmt das Modell sie, z. B. bei der Auswahl von Bewerbungen.' },
  { front: 'Was ist ein Deepfake?', back: 'Ein mit KI gefälschtes Video, Bild oder eine Tonaufnahme, die echt wirkt, z. B. eine Rede, die nie gehalten wurde.' },
  { front: 'Was ist das Blackbox-Problem?', back: 'Bei großen neuronalen Netzen ist oft nicht nachvollziehbar, wie eine Entscheidung zustande kommt.', note: 'Die Forschung an erklärbarer KI (Explainable AI) versucht, das zu ändern.' },
  { front: 'Was regelt die KI-Verordnung der EU (AI Act)?', back: 'Sie teilt KI-Anwendungen nach Risiko ein: Manche sind verboten (z. B. Social Scoring), für Hochrisiko-Systeme gelten strenge Pflichten, für andere vor allem Transparenzregeln.', note: 'Seit dem 1. August 2024 in Kraft, die Regeln gelten schrittweise.' },
]);

export const aiDeck: SeedDeck = {
  id: 'kuenstliche-intelligenz',
  name: 'Künstliche Intelligenz',
  description: 'Von neuronalen Netzen bis ChatGPT: die wichtigsten Begriffe rund um KI.',
  icon: 'bot',
  color: 0,
  frontLang: 'de-DE',
  backLang: 'de-DE',
  cards: [...basics, ...languageModels, ...history, ...society],
};
