import type { SeedDeck } from '../seed';
import { group } from './util';

// Deck of the week, 2026-12-19.

const antiquity = group('Antike', [
  { front: 'Wer sagte sinngemäß „Ich weiß, dass ich nichts weiß“?', back: 'Sokrates (um 469–399 v. Chr.). Er hielt sich für weise, weil er seine Unwissenheit kannte.', note: 'Er schrieb selbst nichts; wir kennen ihn vor allem aus den Dialogen seines Schülers Platon. 399 v. Chr. wurde er zum Tod durch den Schierlingsbecher verurteilt.' },
  { front: 'Was ist das Höhlengleichnis?', back: 'Platons Bild für Erkenntnis: Gefesselte Menschen sehen nur Schatten an einer Höhlenwand und halten sie für die Wirklichkeit. Erst wer hinausgeht, sieht die wahren Dinge im Licht.', note: 'Aus Platons „Politeia“ (Der Staat).' },
  { front: 'Was lehrte Aristoteles über die Tugend?', back: 'Tugend ist die richtige Mitte zwischen zwei Extremen, z. B. Mut zwischen Feigheit und Tollkühnheit.', note: 'Aristoteles war Schüler Platons und Lehrer Alexanders des Großen.' },
  { front: 'Was bedeutet „panta rhei“?', back: '„Alles fließt“: Nichts bleibt, wie es ist. Der Gedanke geht auf Heraklit zurück.', note: 'Bekannt ist auch sein Bild: Man kann nicht zweimal in denselben Fluss steigen.' },
  { front: 'Wer lebte der Legende nach in einer Tonne?', back: 'Diogenes von Sinope, der Kyniker. Er verachtete Besitz und Konventionen.', note: 'Als Alexander der Große ihm einen Wunsch freistellte, soll er gesagt haben: „Geh mir ein wenig aus der Sonne.“' },
  { front: 'Was verstand Epikur unter Glück?', back: 'Ein ruhiges Leben ohne Schmerz und Angst – nicht Prasserei, sondern Maß, Freundschaft und Seelenruhe.', note: 'Der „Epikureer“ als Genussmensch ist ein Missverständnis.' },
  { front: 'Was ist der Kern der Stoa?', back: 'Gelassenheit: unterscheiden, was in unserer Macht steht und was nicht, und sich nur um Ersteres sorgen.', note: 'Epiktet: „Nicht die Dinge selbst beunruhigen die Menschen, sondern ihre Meinungen über die Dinge.“ Weitere Stoiker: Seneca, Mark Aurel.' },
  { front: 'Welche Regel lehrte Konfuzius?', back: '„Was du selbst nicht wünschst, das tu auch anderen nicht an.“', note: 'Eine frühe Form der Goldenen Regel, rund 500 Jahre vor Christus.' },
]);

const modern = group('Neuzeit', [
  { front: 'Was ist Ockhams Rasiermesser?', back: 'Ein Sparsamkeitsprinzip: Von mehreren Erklärungen ist die einfachste vorzuziehen, die mit den wenigsten Annahmen auskommt.', note: 'Benannt nach dem Mönch Wilhelm von Ockham (14. Jahrhundert).' },
  { front: 'Wofür steht Machiavelli?', back: 'Für Machtpolitik ohne Moral: In „Der Fürst“ beschreibt er nüchtern, wie ein Herrscher Macht gewinnt und hält.', note: 'Der Satz „Der Zweck heiligt die Mittel“ wird ihm zugeschrieben, steht so aber nicht in seinem Werk.' },
  { front: 'Wer sagte „Ich denke, also bin ich“?', back: 'René Descartes. An allem lässt sich zweifeln – nur nicht daran, dass man gerade zweifelt, also denkt und existiert.', note: 'Lateinisch: Cogito, ergo sum.' },
  { front: 'Wie sah Thomas Hobbes den Menschen?', back: 'Als Wolf für den anderen Menschen. Ohne starken Staat herrsche ein Krieg aller gegen alle. Darum übertragen die Menschen ihre Macht einem Herrscher.', note: 'Sein Hauptwerk „Leviathan“ erschien 1651.' },
  { front: 'Was meinte John Locke mit „tabula rasa“?', back: 'Der Mensch kommt wie ein unbeschriebenes Blatt zur Welt. Alles Wissen stammt aus Erfahrung.' },
  { front: 'Was ist der Gesellschaftsvertrag nach Rousseau?', back: 'Die Idee, dass legitime Herrschaft auf der Zustimmung freier und gleicher Bürger beruht, die sich dem Gemeinwillen unterstellen.', note: '„Vom Gesellschaftsvertrag“ erschien 1762. „Zurück zur Natur!“ wird ihm zugeschrieben, steht so aber nicht bei ihm.' },
  { front: 'Was ist der kategorische Imperativ?', back: 'Kants Grundregel der Moral: Handle nur nach der Regel, von der du wollen kannst, dass sie ein allgemeines Gesetz wird.' },
  { front: 'Wie definierte Kant die Aufklärung?', back: '„Aufklärung ist der Ausgang des Menschen aus seiner selbstverschuldeten Unmündigkeit.“', note: 'Sein Wahlspruch dazu: „Sapere aude! – Habe Mut, dich deines eigenen Verstandes zu bedienen!“ (1784).' },
]);

const recent = group('19. und 20. Jahrhundert', [
  { front: 'Was ist der Utilitarismus?', back: 'Eine Ethik, nach der die Handlung richtig ist, die das größte Glück der größten Zahl bewirkt.', note: 'Begründet von Jeremy Bentham, weiterentwickelt von John Stuart Mill.' },
  { front: 'Was meint Hegel mit Dialektik?', back: 'Erkenntnis und Geschichte entwickeln sich durch Widersprüche weiter: Gegensätze werden auf einer höheren Stufe „aufgehoben“.', note: 'Das Schema „These – Antithese – Synthese“ wird oft Hegel zugeschrieben, stammt so aber nicht von ihm.' },
  { front: 'Wie sah Schopenhauer das Leben?', back: 'Pessimistisch: Ein blinder Wille treibt uns ständig an, und das Leben pendelt zwischen Schmerz und Langeweile.', note: 'Hauptwerk: „Die Welt als Wille und Vorstellung“ (1819).' },
  { front: 'Was nannte Karl Marx „Opium des Volkes“?', back: 'Die Religion: Sie lindere das Leid der Unterdrückten, statt dessen Ursachen zu beseitigen.', note: 'Marx sah die Geschichte als Geschichte von Klassenkämpfen. Hauptwerk: „Das Kapital“.' },
  { front: 'Wer schrieb „Gott ist tot“?', back: 'Friedrich Nietzsche, 1882 in „Die fröhliche Wissenschaft“. Gemeint ist: Der christliche Glaube trägt die Werte der Gesellschaft nicht mehr.', note: 'Bekannt sind auch seine Ideen vom Übermenschen und vom „Willen zur Macht“.' },
  { front: 'Was ist für Kierkegaard die Angst?', back: '„Der Schwindel der Freiheit“: Wer vor der Wahl steht, wie er leben will, spürt Angst. Der Einzelne muss sich selbst entscheiden.', note: 'Søren Kierkegaard gilt als Vordenker des Existenzialismus.' },
  { front: 'Was bedeutet „Die Existenz geht der Essenz voraus“?', back: 'Jean-Paul Sartres Kernsatz des Existenzialismus: Der Mensch ist nicht vorbestimmt, sondern macht sich erst durch sein Handeln zu dem, was er ist.', note: 'Darum sei der Mensch „zur Freiheit verurteilt“.' },
  { front: 'Warum soll man sich Sisyphos glücklich vorstellen?', back: 'Nach Albert Camus ist das Leben absurd – ohne vorgegebenen Sinn. Wer das annimmt und trotzdem weitermacht, ist frei, wie Sisyphos mit seinem Stein.', note: '„Der Mythos des Sisyphos“, 1942.' },
  { front: '„Man kommt nicht als Frau zur Welt, man wird es.“', back: 'Simone de Beauvoir, „Das andere Geschlecht“ (1949). Die Rolle der Frau ist gesellschaftlich gemacht, nicht naturgegeben.', note: 'Ein Grundtext des modernen Feminismus.' },
  { front: 'Wer schrieb „Wovon man nicht sprechen kann, darüber muss man schweigen“?', back: 'Ludwig Wittgenstein, als letzten Satz seines „Tractatus logico-philosophicus“ (1921).', note: 'Ein Hauptthema seiner Philosophie: Was kann Sprache sagen und was nicht?' },
  { front: 'Was meinte Hannah Arendt mit der „Banalität des Bösen“?', back: 'Große Verbrechen brauchen keine Teufel: Sie werden auch von gedankenlosen, pflichteifrigen Durchschnittsmenschen begangen.', note: 'Aus ihrem Bericht über den Prozess gegen Adolf Eichmann (1963).' },
  { front: 'Was ist Falsifikation nach Karl Popper?', back: 'Eine wissenschaftliche Theorie lässt sich nie endgültig beweisen, aber durch Beobachtungen widerlegen. Wissenschaftlich ist nur, was widerlegbar ist.', note: 'Beispiel: Tausend weiße Schwäne beweisen nicht, dass alle Schwäne weiß sind – ein schwarzer widerlegt es.' },
]);

export const philosophersDeck: SeedDeck = {
  id: 'philosophen',
  name: 'Philosophen & ihre Ideen',
  description: 'Von Sokrates bis Hannah Arendt: große Denker und ihre wichtigsten Gedanken.',
  icon: 'scroll',
  color: 3,
  frontLang: 'de-DE',
  backLang: 'de-DE',
  cards: [...antiquity, ...modern, ...recent],
};
