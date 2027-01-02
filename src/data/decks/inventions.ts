import type { SeedDeck } from '../seed';
import { group } from './util';

// Deck of the week, 2026-12-26.

const media = group('Schrift & Kommunikation', [
  { front: 'Woher kommt das Papier?', back: 'Aus China. Der Überlieferung nach verbesserte der Beamte Cai Lun um 105 n. Chr. die Herstellung aus Pflanzenfasern und Lumpen.', note: 'Nach Europa kam die Papierherstellung erst im Mittelalter über die arabische Welt.' },
  { front: 'Wer erfand den Buchdruck mit beweglichen Lettern in Europa?', back: 'Johannes Gutenberg in Mainz, um 1450. Bücher ließen sich nun schnell und günstig vervielfältigen.', note: 'In China und Korea gab es bewegliche Lettern schon früher. Gutenbergs Druckerpresse mit Metalllettern machte die Technik aber massentauglich.' },
  { front: 'Wofür ist Samuel Morse bekannt?', back: 'Für den elektrischen Schreibtelegrafen und den Morsecode aus kurzen und langen Signalen.', note: '1844 ging die erste Telegrafenlinie zwischen Washington und Baltimore in Betrieb.' },
  { front: 'Wer erfand das Telefon?', back: 'Alexander Graham Bell erhielt 1876 das Patent in den USA.', note: 'Schon 1861 hatte der Deutsche Philipp Reis ein Gerät vorgeführt, das Töne elektrisch übertrug.' },
  { front: 'Wer gilt als Pionier des Radios?', back: 'Guglielmo Marconi. Er übertrug in den 1890er-Jahren Signale drahtlos, 1901 sogar über den Atlantik.', note: '1909 erhielt er dafür den Physik-Nobelpreis, zusammen mit Ferdinand Braun.' },
  { front: 'Wer führte als Erster ein Fernsehbild vor?', back: 'Der Schotte John Logie Baird, 1926 in London – noch mit einer mechanischen Scheibe.', note: 'Die Scheibe ging auf eine Idee des Deutschen Paul Nipkow von 1884 zurück.' },
]);

const power = group('Kraft, Licht & Verkehr', [
  { front: 'Wer erfand den Blitzableiter?', back: 'Benjamin Franklin, um 1752. Er hatte gezeigt, dass Blitze elektrische Entladungen sind.' },
  { front: 'Hat James Watt die Dampfmaschine erfunden?', back: 'Nein. Die erste brauchbare baute Thomas Newcomen 1712. Watt verbesserte sie ab 1769 entscheidend und machte sie viel sparsamer.', note: 'Die Leistungseinheit Watt ist nach ihm benannt.' },
  { front: 'Was war die Laufmaschine von Karl Drais?', back: 'Der Vorläufer des Fahrrads, 1817 in Mannheim: zwei Räder hintereinander, ohne Pedale – man stieß sich mit den Füßen ab.', note: 'Nach ihm heißt sie auch Draisine.' },
  { front: 'Wer erfand die Glühbirne?', back: 'Thomas Edison machte sie 1879 alltagstauglich und langlebig. Fast gleichzeitig entwickelte Joseph Swan in England eine ähnliche Lampe.', note: 'Vorläufer gab es schon Jahrzehnte früher, sie brannten aber nur kurz.' },
  { front: 'Wer baute das erste Automobil?', back: 'Carl Benz: Sein Motorwagen mit Benzinmotor wurde 1886 patentiert.', note: '1888 fuhr seine Frau Bertha Benz damit ohne sein Wissen von Mannheim nach Pforzheim – die erste Fernfahrt mit einem Auto.' },
  { front: 'Wer erfand den Dieselmotor?', back: 'Rudolf Diesel. Patent 1893, der erste funktionierende Motor lief 1897.', note: 'Der Kraftstoff entzündet sich darin ohne Zündkerze, allein durch die stark verdichtete, heiße Luft.' },
  { front: 'Wem gelang der erste Motorflug?', back: 'Den Brüdern Wilbur und Orville Wright, am 17. Dezember 1903 bei Kitty Hawk in den USA. Der erste Flug dauerte 12 Sekunden.', note: 'Vorher hatte Otto Lilienthal ab 1891 Tausende Gleitflüge unternommen.' },
  { front: 'Was erfand Alfred Nobel?', back: 'Das Dynamit (1867): Sprengstoff, der sich sicherer handhaben ließ als reines Nitroglycerin.', note: 'Mit seinem Vermögen stiftete er die Nobelpreise.' },
]);

const everyday = group('Alltag', [
  { front: 'Wer erfand den Kaffeefilter?', back: 'Melitta Bentz aus Dresden, 1908. Sie nahm Löschpapier aus dem Schulheft ihres Sohnes und eine durchlöcherte Messingdose.' },
  { front: 'Wie entstand die Jeans?', back: 'Levi Strauss und der Schneider Jacob Davis ließen sich 1873 in den USA Arbeitshosen mit Nieten an den Taschen patentieren.', note: 'Levi Strauss stammte aus Buttenheim in Oberfranken.' },
  { front: 'Wer erfand den Spreizdübel aus Kunststoff?', back: 'Artur Fischer aus dem Schwarzwald, 1958. Der graue Fischer-Dübel wurde ein Welterfolg.', note: 'Fischer meldete über 1.000 Patente an, u. a. für ein Blitzgerät für Kameras.' },
  { front: 'Wer erfand die Thermoskanne?', back: 'Der Berliner Glastechniker Reinhold Burger. Er meldete 1903 eine Flasche mit doppelter Glaswand und Vakuum dazwischen zum Patent an.' },
  { front: 'Wie wurde der Kühlschrank möglich?', back: 'Durch die Kältemaschine von Carl von Linde (1870er-Jahre). Sie kühlte zuerst vor allem Brauereien.', note: 'Vorher kühlte man mit Natureis, das im Winter aus Seen gesägt wurde.' },
  { front: 'Wie wurde die Mikrowelle erfunden?', back: 'Durch Zufall: Der US-Ingenieur Percy Spencer bemerkte 1945, dass ein Schokoriegel in seiner Tasche neben einem Radargerät schmolz.' },
  { front: 'Wie entstanden die Post-it-Zettel?', back: 'Spencer Silver entwickelte bei 3M 1968 einen Kleber, der nur schwach haftete. Sein Kollege Art Fry nutzte ihn Jahre später für Lesezeichen im Gesangbuch.', note: 'Auf den Markt kamen die gelben Zettel 1980.' },
  { front: 'Seit wann gibt es Gummibärchen?', back: 'Seit 1922: Hans Riegel aus Bonn erfand die „Tanzbären“ – die Vorläufer der Goldbären.', note: 'HARIBO steht für Hans Riegel Bonn.' },
  { front: 'Wer entwickelte das Aspirin?', back: 'Der Chemiker Felix Hoffmann bei Bayer stellte 1897 reine Acetylsalicylsäure her. 1899 kam Aspirin auf den Markt.', note: 'Sein Kollege Arthur Eichengrün beanspruchte später, die Arbeit angeleitet zu haben.' },
]);

const digital = group('Computer & Digitales', [
  { front: 'Was war die Z3?', back: 'Der erste funktionsfähige, frei programmierbare und vollautomatische Digitalrechner der Welt, 1941 von Konrad Zuse in Berlin gebaut.' },
  { front: 'Wer erfand das World Wide Web?', back: 'Tim Berners-Lee am CERN in Genf. 1989 schlug er es vor, 1991 ging es öffentlich online.', note: 'Internet und Web sind nicht dasselbe: Das Web ist ein Dienst, der über das Internet läuft.' },
  { front: 'Wo wurde das MP3-Format entwickelt?', back: 'Am Fraunhofer-Institut in Erlangen, maßgeblich von Karlheinz Brandenburg. Es macht Musikdateien etwa zehnmal kleiner.' },
  { front: 'Wann wurde das erste iPhone vorgestellt?', back: 'Im Januar 2007 von Steve Jobs. Es machte das Smartphone mit Touchscreen zum Massenprodukt.', note: 'Smartphones gab es schon vorher, etwa den IBM Simon von 1994.' },
]);

export const inventionsDeck: SeedDeck = {
  id: 'erfindungen',
  name: 'Erfindungen & ihre Erfinder',
  description: 'Vom Buchdruck bis zum Gummibärchen: wer was erfunden hat – und wie es dazu kam.',
  icon: 'lightbulb',
  color: 2,
  frontLang: 'de-DE',
  backLang: 'de-DE',
  cards: [...media, ...power, ...everyday, ...digital],
};
