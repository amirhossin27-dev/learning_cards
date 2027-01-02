import type { SeedDeck } from '../seed';
import { group } from './util';

// Deck of the week, 2027-01-02. Figures are typical values for adults.

const skeleton = group('Knochen & Muskeln', [
  { front: 'Wie viele Knochen hat ein erwachsener Mensch?', back: 'Rund 206.', note: 'Neugeborene haben etwa 300 Knochen. Viele wachsen im Lauf der Kindheit zusammen, z. B. am Schädel.' },
  { front: 'Welcher ist der kleinste Knochen des Menschen?', back: 'Der Steigbügel im Mittelohr, nur etwa 3 Millimeter groß.', note: 'Zusammen mit Hammer und Amboss überträgt er den Schall vom Trommelfell ins Innenohr.' },
  { front: 'Welcher ist der längste Knochen des Menschen?', back: 'Der Oberschenkelknochen. Er macht etwa ein Viertel der Körpergröße aus.' },
  { front: 'Wie viele Muskeln hat der Mensch?', back: 'Über 600 Skelettmuskeln. Der größte ist der große Gesäßmuskel.' },
  { front: 'Was ist das härteste Material im Körper?', back: 'Der Zahnschmelz. Er ist härter als Knochen, kann sich aber nicht erneuern.' },
  { front: 'Wie viele Zähne hat ein Mensch?', back: 'Erwachsene haben 32 Zähne (mit Weisheitszähnen), Kinder 20 Milchzähne.' },
]);

const blood = group('Herz & Blut', [
  { front: 'Wie oft schlägt das Herz an einem Tag?', back: 'Rund 100.000-mal. In Ruhe sind es etwa 60 bis 80 Schläge pro Minute.' },
  { front: 'Wie viel Blut hat ein Erwachsener?', back: 'Etwa 5 bis 6 Liter, rund 7 bis 8 Prozent des Körpergewichts.' },
  { front: 'Wie lange lebt ein rotes Blutkörperchen?', back: 'Etwa 120 Tage. Danach wird es vor allem in der Milz abgebaut.', note: 'Neue Blutzellen entstehen im roten Knochenmark.' },
  { front: 'Wer entdeckte die Blutgruppen?', back: 'Der Österreicher Karl Landsteiner, 1901. Er unterschied die Gruppen A, B und 0 – später kam AB hinzu.', note: 'Dafür erhielt er 1930 den Medizin-Nobelpreis. Seine Entdeckung machte sichere Bluttransfusionen möglich.' },
  { front: 'Welche Blutgruppe gilt als Universalspender?', back: '0 negativ: Rote Blutkörperchen dieser Gruppe können im Notfall fast allen Menschen gegeben werden.', note: 'Beim Blutplasma ist es umgekehrt: Dort ist AB der Universalspender.' },
  { front: 'Warum ist Blut rot?', back: 'Wegen des Hämoglobins in den roten Blutkörperchen: Es enthält Eisen und transportiert Sauerstoff.', note: 'Adern wirken durch die Haut nur bläulich – das Blut darin ist dunkelrot.' },
]);

const organs = group('Organe', [
  { front: 'Welches ist das größte Organ des Menschen?', back: 'Die Haut: rund 1,5 bis 2 Quadratmeter Fläche.', note: 'Das größte innere Organ ist die Leber.' },
  { front: 'Was ist das Besondere an der Leber?', back: 'Sie kann nachwachsen: Selbst wenn ein großer Teil entfernt wird, erreicht sie wieder fast ihre alte Größe.', note: 'Darum können Menschen einen Teil ihrer Leber spenden.' },
  { front: 'Wie viel Flüssigkeit filtern die Nieren am Tag?', back: 'Rund 180 Liter Primärharn. Fast alles davon holen sie zurück, am Ende bleiben etwa 1,5 Liter Urin.' },
  { front: 'Sind beide Lungenflügel gleich groß?', back: 'Nein. Der rechte hat drei Lappen, der linke nur zwei, weil dort das Herz Platz braucht.' },
  { front: 'Wie sauer ist Magensäure?', back: 'Sehr sauer: pH-Wert etwa 1 bis 2. Sie besteht vor allem aus Salzsäure.', note: 'Eine Schleimschicht schützt die Magenwand davor, sich selbst zu verdauen.' },
  { front: 'Welches Organ bildet Insulin?', back: 'Die Bauchspeicheldrüse. Insulin senkt den Blutzucker.', note: 'Bei Diabetes Typ 1 bildet sie kein Insulin mehr.' },
  { front: 'Wie entsteht Schluckauf?', back: 'Das Zwerchfell zieht sich plötzlich zusammen, und die Stimmritze schließt sich ruckartig – das macht das „Hicks“.' },
  { front: 'Welchen Sinn hat der Blinddarm?', back: 'Gemeint ist meist der Wurmfortsatz. Er galt lange als nutzlos, spielt aber wohl eine Rolle für das Immunsystem und die Darmflora.' },
]);

const senses = group('Gehirn & Sinne', [
  { front: 'Wie viel Energie verbraucht das Gehirn?', back: 'Rund 20 Prozent der Energie des Körpers – obwohl es nur etwa 2 Prozent des Körpergewichts ausmacht.' },
  { front: 'Wie viele Nervenzellen hat das Gehirn?', back: 'Schätzungsweise rund 86 Milliarden.' },
  { front: 'Stimmt die „Zungenkarte“ mit Zonen für süß, sauer usw.?', back: 'Nein, das ist ein Mythos. Alle Geschmacksrichtungen werden auf der ganzen Zunge wahrgenommen.', note: 'Es gibt fünf Grundgeschmäcker: süß, sauer, salzig, bitter und umami (herzhaft).' },
  { front: 'Haben eineiige Zwillinge dieselben Fingerabdrücke?', back: 'Nein. Fingerabdrücke entstehen im Mutterleib auch durch Zufälle wie Druck und Lage und sind bei jedem Menschen einzigartig.' },
  { front: 'Wo sitzt der Gleichgewichtssinn?', back: 'Im Innenohr: In flüssigkeitsgefüllten Bogengängen registrieren Sinneszellen jede Drehung des Kopfes.', note: 'Darum wird einem schwindelig, wenn die Flüssigkeit nach dem Drehen weiterschwappt.' },
  { front: 'Was ist der blinde Fleck?', back: 'Die Stelle der Netzhaut, an der der Sehnerv das Auge verlässt. Dort gibt es keine Sinneszellen.', note: 'Das Gehirn füllt die Lücke aus, darum bemerkt man ihn nicht.' },
  { front: 'Warum bekommen wir Gänsehaut?', back: 'Winzige Muskeln richten die Haare auf – ein Überbleibsel aus der Zeit, als ein dichteres Fell vor Kälte schützte und größer wirken ließ.' },
  { front: 'Wie oft blinzelt ein Mensch?', back: 'Etwa 10- bis 20-mal pro Minute. Das verteilt die Tränenflüssigkeit und hält das Auge feucht.', note: 'Am Bildschirm blinzeln wir deutlich seltener – darum brennen die Augen.' },
]);

export const bodyDeck: SeedDeck = {
  id: 'menschlicher-koerper',
  name: 'Der menschliche Körper',
  description: 'Knochen, Herz, Organe und Sinne – erstaunliche Fakten über uns selbst.',
  icon: 'stethoscope',
  color: 1,
  frontLang: 'de-DE',
  backLang: 'de-DE',
  cards: [...skeleton, ...blood, ...organs, ...senses],
};
