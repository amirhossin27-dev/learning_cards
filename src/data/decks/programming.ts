import type { SeedDeck } from '../seed';
import { added, group } from './util';

const BASICS = 'Grundlagen';
const CONCEPTS = 'Konzepte';
const DATA = 'Daten';
const WEB = 'Web & Netzwerk';
const TOOLS = 'Werkzeuge & Abläufe';
const SECURITY = 'Sicherheit';
const SHELL = 'Kommandozeile';
const STRUCTURES = 'Datenstrukturen';
const PYTHON = 'Python';
const GIT = 'Git im Alltag';
const JS = 'JavaScript';
const TESTING = 'Testen';
const FORMATS = 'Datenformate';
const SORTING = 'Sortieren & Suchen';
const CLEAN = 'Clean Code';
const REGEX = 'Reguläre Ausdrücke';
const WEBSEC = 'Web-Sicherheit';
const AUTH = 'Anmeldung & Tokens';
const CRYPTO = 'Verschlüsselung';
const DATABASES = 'Datenbanken';
const CLOUD = 'Cloud & DevOps';
const NETWORKS = 'Netzwerke';
const PATTERNS = 'Entwurfsmuster';
const CONCURRENCY = 'Nebenläufigkeit';
const VERSIONING = 'Versionierung';
const OBSERVABILITY = 'Logging & Monitoring';

// The first release.
const classics = [
  { front: 'Was ist eine API?', back: 'Eine Schnittstelle, über die Programme miteinander kommunizieren.', note: 'Application Programming Interface', tag: WEB },
  { front: 'Was macht Git?', back: 'Versionsverwaltung: speichert den Verlauf aller Änderungen am Code.', tag: TOOLS },
  { front: 'Unterschied: Frontend vs. Backend', back: 'Frontend = was der Nutzer sieht (UI). Backend = Server, Datenbank, Logik dahinter.', tag: WEB },
  { front: 'Was ist ein Bug?', back: 'Ein Fehler im Programm, der zu falschem Verhalten führt.', note: '1947 fand man eine echte Motte in einem Computer.', tag: BASICS },
  { front: 'Was bedeutet HTTP-Status 404?', back: 'Not Found – die angeforderte Seite existiert nicht.', tag: WEB },
  { front: 'Was ist JSON?', back: 'Ein Textformat für strukturierte Daten: { "name": "Amir" }', note: 'JavaScript Object Notation', tag: DATA },
  { front: 'Was ist eine Variable?', back: 'Ein benannter Speicherplatz für einen Wert.', tag: BASICS },
  { front: 'Was ist eine Schleife (Loop)?', back: 'Code, der wiederholt ausgeführt wird, solange eine Bedingung gilt.', note: 'for = feste Anzahl Durchläufe, while = solange eine Bedingung gilt.', tag: BASICS },
  { front: 'Was ist SQL?', back: 'Eine Sprache, um Daten in relationalen Datenbanken abzufragen und zu ändern.', note: 'Structured Query Language', tag: DATA },
  { front: 'Was ist Refactoring?', back: 'Code verbessern, ohne sein Verhalten zu ändern.', tag: CONCEPTS },
  { front: 'Was ist CI/CD?', back: 'Continuous Integration / Delivery: Code wird automatisch getestet und ausgeliefert.', tag: TOOLS },
  { front: 'Was ist ein Pull Request?', back: 'Ein Vorschlag, Änderungen in den Hauptzweig zu übernehmen – mit Review.', tag: TOOLS },
];

const basics = group(BASICS, [
  { front: 'Was ist eine Funktion?', back: 'Ein benannter, wiederverwendbarer Codeblock, der Eingaben (Parameter) annimmt und oft ein Ergebnis zurückgibt.' },
  { front: 'Was ist eine Bedingung (if/else)?', back: 'Code, der nur ausgeführt wird, wenn eine Bedingung wahr ist – sonst läuft der else-Zweig.' },
  { front: 'Was ist ein Datentyp?', back: 'Die Art eines Werts, z. B. Zahl (Integer, Float), Text (String) oder Wahrheitswert (Boolean).' },
  { front: 'Was ist ein Boolean?', back: 'Ein Wahrheitswert: true oder false.', note: 'Benannt nach dem Mathematiker George Boole.' },
  { front: 'Was ist ein String?', back: 'Eine Zeichenkette, also Text wie "Hallo Welt".' },
  { front: 'Was ist ein Array (Liste)?', back: 'Eine geordnete Sammlung von Werten, auf die man über einen Index zugreift.', note: 'In den meisten Sprachen beginnt der Index bei 0.' },
  { front: 'Compiler vs. Interpreter', back: 'Ein Compiler übersetzt den ganzen Code vorab in Maschinencode (z. B. C, Go). Ein Interpreter führt ihn beim Ausführen Schritt für Schritt aus (z. B. Python).', note: 'Viele Sprachen mischen beides, z. B. Java mit Bytecode oder JavaScript mit JIT-Compiler.' },
  { front: 'Was ist ein Algorithmus?', back: 'Eine eindeutige Schritt-für-Schritt-Anleitung, die ein Problem löst.', note: 'Wie ein Kochrezept.' },
  { front: 'Was ist Rekursion?', back: 'Eine Funktion ruft sich selbst auf, bis ein Abbruchfall erreicht ist.', note: 'Ohne Abbruchfall läuft der Speicher voll: Stack Overflow.' },
  { front: 'Wozu dienen Kommentare im Code?', back: 'Text für Menschen, den das Programm ignoriert. Gute Kommentare erklären das Warum, nicht das Was.' },
  { front: 'Was ist eine Exception?', back: 'Ein Fehler zur Laufzeit, der den normalen Ablauf unterbricht und sich mit try/catch abfangen lässt.' },
  { front: 'Was ist Debugging?', back: 'Fehler systematisch suchen und beheben, z. B. mit Breakpoints, an denen das Programm anhält.' },
]);

const concepts = group(CONCEPTS, [
  { front: 'Was ist objektorientierte Programmierung (OOP)?', back: 'Programme bestehen aus Objekten, die Daten (Attribute) und Verhalten (Methoden) bündeln.' },
  { front: 'Klasse vs. Objekt', back: 'Die Klasse ist der Bauplan, das Objekt ein konkretes Exemplar (Instanz) nach diesem Bauplan.', note: 'Klasse „Auto“, Objekt „mein roter Golf“.' },
  { front: 'Was ist Vererbung?', back: 'Eine Klasse übernimmt Eigenschaften und Methoden einer anderen Klasse und kann sie erweitern.' },
  { front: 'Was ist eine Bibliothek (Library)?', back: 'Fertiger, wiederverwendbarer Code, den man ins eigene Programm einbindet.' },
  { front: 'Bibliothek vs. Framework', back: 'Eine Bibliothek rufst du selbst auf. Ein Framework gibt die Struktur vor und ruft deinen Code auf.', note: 'Hollywood-Prinzip: „Don’t call us, we’ll call you.“' },
  { front: 'Was ist ein Unit-Test?', back: 'Ein automatischer Test, der eine kleine Einheit, z. B. eine Funktion, für sich allein prüft.' },
  { front: 'Was bedeutet DRY?', back: 'Don’t Repeat Yourself: Jede Logik steht nur an einer Stelle im Code.' },
  { front: 'Was sind technische Schulden?', back: 'Spätere Mehrarbeit, die durch schnelle, unsaubere Lösungen von heute entsteht.', note: 'Englisch: technical debt' },
  { front: 'Was ist Open Source?', back: 'Software, deren Quellcode öffentlich ist und die man je nach Lizenz nutzen, ändern und weitergeben darf.' },
  { front: 'Was bedeutet O(n)?', back: 'Die Laufzeit wächst linear mit der Datenmenge n (Big-O-Notation).', note: 'O(1) = konstant, O(log n) = z. B. binäre Suche, O(n²) = z. B. zwei verschachtelte Schleifen.' },
]);

const data = group(DATA, [
  { front: 'Relationale vs. NoSQL-Datenbank', back: 'Relational: Tabellen mit festem Schema und Beziehungen (z. B. PostgreSQL). NoSQL: flexible Formate wie Dokumente oder Schlüssel-Wert-Paare (z. B. MongoDB, Redis).' },
  { front: 'Was ist ein Primärschlüssel?', back: 'Eine Spalte, die jede Zeile einer Tabelle eindeutig kennzeichnet, z. B. eine ID.' },
  { front: 'Was ist ein Fremdschlüssel?', back: 'Ein Feld, das auf den Primärschlüssel einer anderen Tabelle verweist und so Tabellen verknüpft.' },
  { front: "Was liefert SELECT * FROM kunden WHERE stadt = 'Berlin'?", back: 'Alle Spalten aller Kunden, deren Stadt Berlin ist.', note: '* = alle Spalten, WHERE = Filter' },
  { front: 'Was ist ein Datenbank-Index?', back: 'Eine Hilfsstruktur, die Suchen stark beschleunigt – wie das Stichwortverzeichnis eines Buchs.', note: 'Kostet Speicher und macht Schreiben etwas langsamer.' },
]);

const web = group(WEB, [
  { front: 'Was ist HTML?', back: 'Die Auszeichnungssprache für Aufbau und Inhalt von Webseiten.', note: 'HTML = Struktur, CSS = Aussehen, JavaScript = Verhalten.' },
  { front: 'Was ist CSS?', back: 'Die Sprache, die das Aussehen von Webseiten festlegt: Farben, Schriften, Layout.', note: 'Cascading Style Sheets' },
  { front: 'Was ist DNS?', back: 'Das „Telefonbuch“ des Internets: übersetzt Namen wie example.com in IP-Adressen.', note: 'Domain Name System' },
  { front: 'HTTP vs. HTTPS', back: 'HTTPS ist HTTP mit Verschlüsselung (TLS), damit niemand die Daten mitlesen oder verändern kann.' },
  { front: 'HTTP-Statuscodes 2xx, 4xx, 5xx', back: '2xx = Erfolg (200 OK), 4xx = Fehler auf Client-Seite (z. B. 404), 5xx = Fehler auf dem Server (z. B. 500).', note: '3xx = Weiterleitung' },
  { front: 'GET vs. POST', back: 'GET ruft Daten ab, Parameter stehen in der URL. POST schickt Daten an den Server, z. B. ein Formular.' },
  { front: 'Was ist REST?', back: 'Ein Stil für Web-APIs: Ressourcen haben URLs, Aktionen laufen über HTTP-Methoden wie GET, POST, PUT und DELETE.' },
  { front: 'Was ist localhost?', back: 'Der eigene Rechner als Server, erreichbar unter der Adresse 127.0.0.1.' },
]);

const tools = group(TOOLS, [
  { front: 'Was macht git commit?', back: 'Speichert die vorgemerkten Änderungen als neuen Stand im lokalen Verlauf.', note: 'Erst git push bringt die Commits ins Remote-Repository.' },
  { front: 'Was ist ein Branch?', back: 'Ein eigener Entwicklungszweig, auf dem man arbeitet, ohne den Hauptzweig zu verändern.' },
  { front: 'Was ist ein Merge-Konflikt?', back: 'Zwei Branches haben dieselbe Stelle unterschiedlich geändert – ein Mensch muss entscheiden, was gilt.' },
  { front: 'Was ist eine IDE?', back: 'Eine integrierte Entwicklungsumgebung: Editor, Debugger und Werkzeuge in einem Programm, z. B. VS Code oder IntelliJ.' },
  { front: 'Was ist ein Container (Docker)?', back: 'Ein Paket aus Anwendung und allen Abhängigkeiten, das auf jedem Rechner gleich läuft.', note: 'Leichter als eine virtuelle Maschine, weil er den Kernel des Hosts mitbenutzt.' },
  { front: 'Was ist ein Paketmanager?', back: 'Ein Werkzeug, das Bibliotheken installiert und aktualisiert, z. B. npm, pip oder apt.' },
]);

const security = group(SECURITY, [
  { front: 'Was ist SQL-Injection?', back: 'Ein Angriff, bei dem Eingaben als SQL-Code ausgeführt werden.', note: 'Schutz: parametrisierte Abfragen (Prepared Statements).' },
  { front: 'Warum speichert man Passwörter nur als Hash?', back: 'Ein Hash lässt sich nicht zurückrechnen. Bei einem Datenleck liegen die Passwörter so nicht im Klartext vor.', note: 'Mit Salt und bewusst langsamen Verfahren wie bcrypt oder Argon2.' },
  { front: 'Was ist Cross-Site-Scripting (XSS)?', back: 'Angreifer schleusen eigenes JavaScript in eine Webseite ein, das dann im Browser anderer Nutzer läuft.', note: 'Schutz: Eingaben bei der Ausgabe immer maskieren (escapen).' },
]);

const shell = group(SHELL, [
  { front: 'Was macht ls?', back: 'Listet Dateien und Ordner im aktuellen Verzeichnis auf.', note: 'ls -la zeigt auch versteckte Dateien und Details wie Rechte und Größe.' },
  { front: 'Was macht cd?', back: 'Wechselt das Verzeichnis (change directory).', note: 'cd .. = eine Ebene höher, cd ~ = ins Home-Verzeichnis.' },
  { front: 'Was macht pwd?', back: 'Zeigt den Pfad des Verzeichnisses, in dem man gerade ist (print working directory).' },
  { front: 'Was macht sudo?', back: 'Führt einen Befehl mit Administratorrechten (als root) aus.', note: 'Kurz für „superuser do“. Vorsicht damit!' },
  { front: 'Was macht grep?', back: 'Durchsucht Text oder Dateien nach einem Muster und zeigt die passenden Zeilen.', note: 'grep "Fehler" log.txt zeigt alle Zeilen mit „Fehler“.' },
  { front: 'Was bedeutet chmod 755?', back: 'Der Besitzer darf lesen, schreiben und ausführen (7), Gruppe und alle anderen dürfen lesen und ausführen (5).', note: 'r = 4, w = 2, x = 1 – die Summe ergibt die Ziffer.' },
  { front: 'Was macht die Pipe | in der Kommandozeile?', back: 'Sie gibt die Ausgabe eines Befehls als Eingabe an den nächsten weiter.', note: 'Beispiel: ps aux | grep node' },
  { front: 'Absoluter vs. relativer Pfad', back: 'Absolut: vollständig ab dem Wurzelverzeichnis, z. B. /home/anna/notizen.txt. Relativ: vom aktuellen Ordner aus, z. B. notizen.txt oder ../bilder.' },
]);

const structures = group(STRUCTURES, [
  { front: 'Was ist ein Stack?', back: 'Ein Stapel nach dem Prinzip LIFO: Was zuletzt hineinkommt, kommt zuerst heraus.', note: 'Wie ein Tellerstapel. Die Operationen heißen push und pop.' },
  { front: 'Was ist eine Queue?', back: 'Eine Warteschlange nach dem Prinzip FIFO: Was zuerst hineinkommt, kommt zuerst heraus.', note: 'Wie die Schlange an der Supermarktkasse.' },
  { front: 'Was ist eine Hash-Map?', back: 'Sie speichert Schlüssel-Wert-Paare und findet einen Wert über seinen Schlüssel im Schnitt in konstanter Zeit, O(1).', note: 'In Python heißt sie dict, in Java HashMap, in JavaScript Map.' },
  { front: 'Was ist eine verkettete Liste?', back: 'Eine Folge von Knoten, in der jeder Knoten auf den nächsten zeigt.', note: 'Einfügen geht schnell, aber für das n-te Element muss man die Liste von vorne durchlaufen.' },
  { front: 'Was ist ein Baum (Datenstruktur)?', back: 'Eine hierarchische Struktur aus Knoten mit genau einer Wurzel; jeder Knoten kann Kindknoten haben.', note: 'Beispiele: Ordnerstruktur, HTML-Dokument (DOM).' },
  { front: 'Was ist ein Graph?', back: 'Knoten, die über Kanten verbunden sind – beliebig vernetzt, auch im Kreis.', note: 'Beispiele: Straßennetz, soziale Netzwerke.' },
]);

const python = group(PYTHON, [
  { front: 'Wie gibt man in Python etwas aus?', back: 'Mit print(), z. B. print("Hallo Welt")' },
  { front: 'Welche Rolle spielt die Einrückung in Python?', back: 'Sie gehört zur Syntax: Eingerückte Zeilen bilden einen Block, z. B. den Rumpf einer Schleife.', note: 'Üblich sind 4 Leerzeichen (Stilregel PEP 8).' },
  { front: 'Liste vs. Tupel in Python', back: 'Eine Liste [1, 2, 3] lässt sich ändern, ein Tupel (1, 2, 3) nicht.' },
  { front: 'Was liefert range(5) in Python?', back: 'Die Zahlen 0, 1, 2, 3, 4 – die obere Grenze ist nicht enthalten.' },
  { front: 'Was ist eine List Comprehension?', back: 'Eine Kurzform, um Listen zu erzeugen: [x * 2 for x in zahlen]' },
  { front: 'Was bedeutet None in Python?', back: 'Der Wert für „kein Wert“, vergleichbar mit null in anderen Sprachen.' },
]);

const git = group(GIT, [
  { front: 'Was macht git status?', back: 'Zeigt, welche Dateien geändert, neu oder schon für den nächsten Commit vorgemerkt sind.' },
  { front: 'Was macht git add?', back: 'Merkt Änderungen für den nächsten Commit vor (Staging).', note: 'git add . nimmt alle Änderungen im aktuellen Ordner auf.' },
  { front: 'Was macht git pull?', back: 'Holt neue Commits vom Server und führt sie mit dem lokalen Stand zusammen.', note: 'git pull = git fetch + git merge.' },
  { front: 'Was macht git clone?', back: 'Lädt ein Repository komplett mit Verlauf herunter und legt eine lokale Kopie an.' },
  { front: 'Wozu dient die Datei .gitignore?', back: 'Sie listet Dateien und Ordner, die Git nicht verfolgen soll, z. B. node_modules oder Passwortdateien.' },
  { front: 'Was macht git stash?', back: 'Legt unfertige Änderungen beiseite, damit man sauber an etwas anderem arbeiten kann.', note: 'git stash pop holt sie zurück.' },
  { front: 'Was macht git log?', back: 'Zeigt den Verlauf der Commits mit Autor, Datum und Nachricht.', note: 'git log --oneline zeigt jeden Commit in einer Zeile.' },
]);

const javascript = group(JS, [
  { front: 'let vs. const in JavaScript', back: 'Eine mit let deklarierte Variable kann neu zugewiesen werden, eine mit const nicht.', note: 'Faustregel: immer const, außer der Wert muss sich ändern. var gilt als veraltet.' },
  { front: '== vs. === in JavaScript', back: '== vergleicht nach automatischer Typumwandlung, === vergleicht Wert und Typ.', note: '0 == "0" ist true, 0 === "0" ist false. Besser immer === verwenden.' },
  { front: 'Wozu dient console.log()?', back: 'Gibt Werte in der Konsole aus – das einfachste Mittel, um Code zu untersuchen.', note: 'Im Browser sieht man die Ausgabe in den Entwicklertools (F12).' },
  { front: 'Was ist eine Arrow Function?', back: 'Eine Kurzschreibweise für Funktionen in JavaScript: (a, b) => a + b.' },
  { front: 'Was ist das DOM?', back: 'Das Document Object Model: die Baumstruktur einer Webseite, die JavaScript lesen und verändern kann.' },
  { front: 'Was ist ein Promise?', back: 'Ein Objekt für ein Ergebnis, das erst später feststeht, z. B. die Antwort eines Servers.', note: 'Mit async/await lässt sich solcher Code wie normaler, der Reihe nach ablaufender Code schreiben.' },
  { front: 'Was ist Node.js?', back: 'Eine Laufzeitumgebung, mit der JavaScript außerhalb des Browsers läuft, z. B. auf Servern.' },
]);

const testing = group(TESTING, [
  { front: 'Was ist ein Integrationstest?', back: 'Ein Test, der prüft, ob mehrere Teile zusammen richtig funktionieren, z. B. Code und Datenbank.' },
  { front: 'Was ist ein End-to-End-Test?', back: 'Ein Test, der die ganze Anwendung wie ein Nutzer bedient, z. B. im Browser klicken und tippen.', note: 'Bekannte Werkzeuge: Playwright, Cypress.' },
  { front: 'Was ist die Testpyramide?', back: 'Ein Leitbild: viele schnelle Unit-Tests als Basis, weniger Integrationstests, ganz wenige End-to-End-Tests an der Spitze.' },
  { front: 'Was ist TDD?', back: 'Test-Driven Development: erst einen fehlschlagenden Test schreiben, dann den Code, der ihn bestehen lässt, dann aufräumen.', note: 'Merksatz: Red – Green – Refactor.' },
  { front: 'Was ist ein Mock?', back: 'Ein Platzhalter, der in Tests einen echten Teil ersetzt, z. B. eine Datenbank oder einen Server.' },
  { front: 'Was ist Testabdeckung (Code Coverage)?', back: 'Der Anteil des Codes, der beim Ausführen der Tests durchlaufen wird, meist in Prozent.', note: 'Hohe Abdeckung heißt nicht automatisch gute Tests.' },
]);

const formats = group(FORMATS, [
  { front: 'Was ist YAML?', back: 'Ein gut lesbares Textformat, vor allem für Konfigurationsdateien. Die Struktur ergibt sich aus der Einrückung.', note: 'Verwendet z. B. von Docker Compose, Kubernetes und GitHub Actions. Tabs sind zum Einrücken nicht erlaubt.' },
  { front: 'Was ist CSV?', back: 'Comma-Separated Values: eine Tabelle als Text, eine Zeile pro Datensatz, die Werte durch Kommas getrennt.', note: 'In Deutschland ist oft das Semikolon das Trennzeichen, weil das Komma für Dezimalzahlen gebraucht wird.' },
  { front: 'Was ist XML?', back: 'Eine Auszeichnungssprache, die Daten mit selbst gewählten Tags beschreibt, z. B. <name>Anna</name>.', note: 'Ausführlicher als JSON, aber z. B. in Office-Dateien und vielen Firmenschnittstellen verbreitet.' },
  { front: 'Was ist Markdown?', back: 'Eine einfache Formatierungssprache für Text: # für Überschriften, **fett**, - für Listenpunkte.', note: 'README-Dateien auf GitHub sind meist in Markdown geschrieben.' },
  { front: 'Was ist UTF-8?', back: 'Die verbreitetste Zeichenkodierung. Sie kann alle Unicode-Zeichen darstellen, von Umlauten bis zu Emojis.', note: 'Kaputte Umlaute wie „Ã¤“ statt „ä“ deuten auf eine falsche Kodierung hin.' },
  { front: 'Was ist Serialisierung?', back: 'Daten aus einem Programm in ein speicher- oder übertragbares Format umwandeln, z. B. ein Objekt in JSON.', note: 'Der Rückweg heißt Deserialisierung.' },
]);

const sorting = group(SORTING, [
  { front: 'Was ist lineare Suche?', back: 'Man prüft jedes Element der Reihe nach, bis man das gesuchte findet. Aufwand: O(n).' },
  { front: 'Was ist binäre Suche?', back: 'Suche in einer sortierten Liste: Man prüft das mittlere Element und sucht dann nur in der passenden Hälfte weiter. Aufwand: O(log n).', note: 'Bei einer Million Einträgen reichen höchstens 20 Schritte.' },
  { front: 'Was bedeutet O(log n)?', back: 'Der Aufwand wächst nur sehr langsam: Verdoppelt sich die Datenmenge, kommt nur ein Schritt dazu.', note: 'Typisch für binäre Suche.' },
  { front: 'Wie funktioniert Bubble Sort?', back: 'Benachbarte Elemente werden immer wieder verglichen und vertauscht, bis alles sortiert ist. Einfach, aber langsam: O(n²).' },
  { front: 'Wie funktioniert Merge Sort?', back: 'Die Liste wird so lange halbiert, bis nur einzelne Elemente übrig sind. Diese werden dann sortiert zusammengeführt. Aufwand: O(n log n).', note: 'Ein Beispiel für das Prinzip „Teile und herrsche“.' },
  { front: 'Wie funktioniert Quicksort?', back: 'Man wählt ein Pivot-Element, legt kleinere Elemente links und größere rechts davon ab und sortiert beide Seiten genauso weiter. Im Schnitt O(n log n).', note: 'Im ungünstigsten Fall O(n²).' },
  { front: 'Was ist ein stabiles Sortierverfahren?', back: 'Eines, bei dem gleich große Elemente ihre ursprüngliche Reihenfolge behalten.', note: 'Wichtig, wenn man nacheinander nach mehreren Kriterien sortiert. Merge Sort ist stabil, Quicksort meist nicht.' },
]);

const cleanCode = group(CLEAN, [
  { front: 'Was bedeutet KISS?', back: 'Keep it simple, stupid: Lösungen so einfach wie möglich halten.' },
  { front: 'Was bedeutet YAGNI?', back: "You aren't gonna need it: nichts auf Vorrat einbauen, was (noch) niemand braucht." },
  { front: 'Was sind sprechende Namen?', back: 'Namen, die sagen, was etwas ist oder tut: anzahlKunden statt x, berechneSumme() statt calc().' },
  { front: 'Wofür steht SOLID?', back: 'Für fünf Prinzipien guten objektorientierten Designs: Single Responsibility, Open-Closed, Liskov Substitution, Interface Segregation, Dependency Inversion.' },
  { front: 'Was ist das Single-Responsibility-Prinzip?', back: 'Das S in SOLID: Eine Klasse oder Funktion hat genau eine Aufgabe – und damit nur einen Grund, sich zu ändern.' },
  { front: 'Was ist das Open-Closed-Prinzip?', back: 'Das O in SOLID: Code soll offen für Erweiterungen, aber geschlossen für Änderungen sein. Neues kommt hinzu, ohne Bestehendes umzuschreiben.' },
  { front: 'Was ist ein Code-Review?', back: 'Andere lesen den Code gegen, bevor er übernommen wird, um Fehler zu finden und Wissen zu teilen.', note: 'Auf GitHub geschieht das meist im Pull Request.' },
]);

const regex = group(REGEX, [
  { front: 'Was ist ein regulärer Ausdruck (Regex)?', back: 'Ein Suchmuster für Text, z. B. um E-Mail-Adressen zu finden oder Eingaben zu prüfen.', note: 'Testen lassen sich Muster bequem auf Seiten wie regex101.com.' },
  { front: 'Was bedeuten . * + ? in einem regulären Ausdruck?', back: '. = ein beliebiges Zeichen, * = beliebig oft (auch keinmal), + = mindestens einmal, ? = keinmal oder einmal.', note: 'colou?r passt auf color und colour.' },
  { front: 'Was bedeuten ^ und $ in einem regulären Ausdruck?', back: '^ steht für den Anfang, $ für das Ende des Textes oder der Zeile.', note: '^\d+$ passt nur, wenn der ganze Text aus Ziffern besteht.' },
  { front: 'Was bedeuten \d, \w und \s in einem regulären Ausdruck?', back: '\d = eine Ziffer, \w = ein Buchstabe, eine Ziffer oder ein Unterstrich, \s = ein Leerraum (Leerzeichen, Tab, Zeilenumbruch).', note: 'Großgeschrieben bedeuten sie das Gegenteil: \D = keine Ziffer.' },
  { front: 'Was ist eine Zeichenklasse wie [abc]?', back: 'Sie passt auf genau ein Zeichen aus der Liste. [0-9] ist eine Ziffer, [^0-9] jedes Zeichen außer einer Ziffer.' },
  { front: 'Wozu dienen runde Klammern in einem regulären Ausdruck?', back: 'Sie bilden Gruppen: Man kann sie gemeinsam wiederholen, z. B. (ab)+, und den gefundenen Teil später auslesen.' },
  { front: 'Gierig vs. genügsam (Regex)', back: 'Gierige Muster wie .* nehmen so viel Text wie möglich, genügsame wie .*? so wenig wie möglich.', note: '<.*> findet in „<b>fett</b>“ den ganzen Text, <.*?> nur „<b>“.' },
]);

const webSecurity = group(WEBSEC, [
  { front: 'Was sind die OWASP Top 10?', back: 'Eine Liste der zehn häufigsten Sicherheitsrisiken in Webanwendungen, herausgegeben vom Open Worldwide Application Security Project.', note: 'Wird alle paar Jahre aktualisiert; ganz oben steht derzeit fehlerhafte Zugriffskontrolle.' },
  { front: 'Was ist CSRF?', back: 'Cross-Site Request Forgery: Eine fremde Seite bringt den Browser dazu, im Namen des angemeldeten Nutzers ungewollt Anfragen abzuschicken.', note: 'Schutz: CSRF-Tokens und das Cookie-Attribut SameSite.' },
  { front: 'Was ist die Same-Origin-Policy?', back: 'Eine Sicherheitsregel im Browser: JavaScript einer Seite darf nur Antworten von derselben Herkunft lesen (gleiches Protokoll, gleiche Domain, gleicher Port).' },
  { front: 'Was ist CORS?', back: 'Cross-Origin Resource Sharing: Ein Server erlaubt über HTTP-Header gezielt, dass bestimmte fremde Seiten seine Antworten lesen dürfen.', note: 'Die typische Fehlermeldung „blocked by CORS policy“ kommt vom Browser, nicht vom Server.' },
  { front: 'Was ist eine Content Security Policy (CSP)?', back: 'Ein HTTP-Header, der festlegt, aus welchen Quellen eine Seite Skripte, Bilder usw. laden darf. Er erschwert XSS-Angriffe.' },
  { front: 'Was sind Prepared Statements?', back: 'SQL-Abfragen mit Platzhaltern, deren Werte getrennt übergeben werden. So kann eine Eingabe nie als SQL-Code ausgeführt werden.', note: 'Der wichtigste Schutz gegen SQL-Injection.' },
  { front: 'Was ist ein Salt beim Passwort-Hashing?', back: 'Ein zufälliger Wert, der vor dem Hashen an jedes Passwort gehängt wird. Gleiche Passwörter ergeben so verschiedene Hashes.', note: 'Dafür nimmt man langsame Verfahren wie bcrypt oder Argon2, nicht MD5 oder SHA-1.' },
]);

const auth = group(AUTH, [
  { front: 'Authentifizierung vs. Autorisierung', back: 'Authentifizierung prüft, wer jemand ist (Anmeldung). Autorisierung prüft, was diese Person darf (Rechte).' },
  { front: 'Was ist Zwei-Faktor-Authentifizierung (2FA)?', back: 'Eine Anmeldung mit zwei verschiedenen Nachweisen, z. B. Passwort plus Code aus einer App.', note: 'Die Faktoren: etwas, das man weiß, besitzt oder ist (z. B. Fingerabdruck).' },
  { front: 'Session-Cookie vs. Token', back: 'Bei einer Session speichert der Server den Anmeldestatus, der Browser hat nur eine Session-ID im Cookie. Bei einem Token trägt der Client selbst einen signierten Nachweis mit.' },
  { front: 'Was ist ein JWT?', back: 'Ein JSON Web Token: ein signierter Ausweis aus drei Teilen (Header, Inhalt, Signatur), mit dem ein Server ohne Datenbankabfrage prüfen kann, wer anfragt.', note: 'Der Inhalt ist nur kodiert, nicht verschlüsselt – keine Geheimnisse hineinschreiben.' },
  { front: 'Was ist OAuth 2.0?', back: 'Ein Standard, mit dem eine App Zugriff auf Daten bei einem anderen Dienst bekommt, ohne das Passwort zu erfahren.', note: 'Beispiel: „Mit Google anmelden“. Die Anmeldung selbst regelt OpenID Connect, das auf OAuth aufbaut.' },
  { front: 'Was ist Single Sign-On (SSO)?', back: 'Einmal anmelden und dann viele Anwendungen nutzen, ohne sich jeweils neu einzuloggen.', note: 'In Firmen typisch mit Microsoft Entra ID (früher Azure AD) oder Okta.' },
]);

const crypto = group(CRYPTO, [
  { front: 'Symmetrische vs. asymmetrische Verschlüsselung', back: 'Symmetrisch: Ein und derselbe Schlüssel ver- und entschlüsselt. Asymmetrisch: Ein öffentlicher Schlüssel verschlüsselt, nur der passende private Schlüssel entschlüsselt.', note: 'Symmetrisch ist viel schneller. Darum vereinbart man oft asymmetrisch einen Schlüssel und verschlüsselt die Daten dann symmetrisch.' },
  { front: 'Was ist ein Schlüsselpaar?', back: 'Ein öffentlicher und ein privater Schlüssel, die zusammengehören. Den öffentlichen darf jeder kennen, den privaten nur der Besitzer.', note: 'Bekannt z. B. von SSH-Schlüsseln (id_ed25519 und id_ed25519.pub).' },
  { front: 'Was ist AES?', back: 'Der Advanced Encryption Standard: das weltweit gängigste symmetrische Verschlüsselungsverfahren, z. B. für WLAN, Festplatten und HTTPS.' },
  { front: 'Was ist TLS?', back: 'Transport Layer Security: das Protokoll, das Verbindungen im Internet verschlüsselt, z. B. bei HTTPS.', note: 'Der Vorgänger hieß SSL. Der Name hält sich noch in „SSL-Zertifikat“.' },
  { front: 'Was ist ein TLS-Zertifikat?', back: 'Ein digitaler Ausweis einer Website: Er enthält ihren öffentlichen Schlüssel und ist von einer vertrauenswürdigen Stelle (Zertifizierungsstelle) unterschrieben.', note: 'Kostenlose Zertifikate gibt es z. B. bei Let’s Encrypt.' },
  { front: 'Was ist eine digitale Signatur?', back: 'Ein Nachweis, dass Daten von einem bestimmten Absender stammen und unverändert sind. Signiert wird mit dem privaten, geprüft mit dem öffentlichen Schlüssel.' },
  { front: 'Was ist Ende-zu-Ende-Verschlüsselung?', back: 'Nachrichten werden beim Absender ver- und erst beim Empfänger entschlüsselt. Auch der Anbieter dazwischen kann sie nicht lesen.', note: 'Bekannt von Messengern wie Signal und WhatsApp.' },
]);

const databases = group(DATABASES, [
  { front: 'Was ist ein JOIN in SQL?', back: 'Eine Verknüpfung, die Zeilen aus zwei Tabellen über eine gemeinsame Spalte zusammenführt, z. B. Bestellungen mit den Kundendaten.' },
  { front: 'INNER JOIN vs. LEFT JOIN', back: 'INNER JOIN liefert nur Zeilen mit Treffer in beiden Tabellen. LEFT JOIN liefert alle Zeilen der linken Tabelle, fehlende Werte rechts sind NULL.', note: 'Beispiel: LEFT JOIN zeigt auch Kunden ohne Bestellung.' },
  { front: 'Was macht GROUP BY in SQL?', back: 'Fasst Zeilen mit gleichem Wert zu Gruppen zusammen, meist mit Funktionen wie COUNT, SUM oder AVG.', note: 'SELECT land, COUNT(*) FROM kunden GROUP BY land' },
  { front: 'WHERE vs. HAVING in SQL', back: 'WHERE filtert einzelne Zeilen vor dem Gruppieren, HAVING filtert die Gruppen danach.', note: '… GROUP BY land HAVING COUNT(*) > 10' },
  { front: 'Was ist eine Datenbank-Transaktion?', back: 'Mehrere Änderungen, die nur gemeinsam gelten: Entweder klappen alle (COMMIT), oder keine wird übernommen (ROLLBACK).', note: 'Klassisches Beispiel: eine Überweisung, bei der ein Konto belastet und ein anderes gutgeschrieben wird.' },
  { front: 'Wofür steht ACID?', back: 'Für vier Eigenschaften zuverlässiger Transaktionen: Atomicity (ganz oder gar nicht), Consistency (Regeln bleiben erfüllt), Isolation (keine gegenseitige Störung), Durability (Gespeichertes bleibt).' },
  { front: 'Was ist Normalisierung (Datenbank)?', back: 'Tabellen so aufteilen, dass jede Information nur an einer Stelle steht. Das vermeidet Widersprüche und doppelte Daten.', note: 'Die Stufen heißen Normalformen (1NF, 2NF, 3NF …).' },
]);

const cloud = group(CLOUD, [
  { front: 'Was ist Cloud Computing?', back: 'Rechenleistung, Speicher und Software über das Internet nutzen, statt eigene Server zu betreiben – meist nach Verbrauch bezahlt.', note: 'Größte Anbieter: Amazon Web Services (AWS), Microsoft Azure, Google Cloud.' },
  { front: 'IaaS, PaaS und SaaS', back: 'IaaS: gemietete Infrastruktur wie virtuelle Server. PaaS: Plattform, auf der man nur noch die eigene Anwendung betreibt. SaaS: fertige Software im Browser, z. B. Microsoft 365.', note: 'Von IaaS zu SaaS kümmert sich der Anbieter um immer mehr.' },
  { front: 'Was ist DevOps?', back: 'Eine Arbeitsweise, bei der Entwicklung (Development) und Betrieb (Operations) eng zusammenarbeiten und vieles automatisieren, um Software schneller und zuverlässiger auszuliefern.' },
  { front: 'Was ist Infrastructure as Code?', back: 'Server, Netzwerke und andere Infrastruktur werden in Dateien beschrieben und automatisch angelegt, statt sie von Hand einzurichten.', note: 'Bekannte Werkzeuge: Terraform, Ansible, AWS CloudFormation.' },
  { front: 'Was bedeutet „Serverless“?', back: 'Man lädt nur einzelne Funktionen hoch. Der Cloud-Anbieter kümmert sich um die Server, startet sie bei Bedarf und berechnet nur die tatsächliche Laufzeit.', note: 'Server gibt es natürlich trotzdem – man sieht sie nur nicht. Beispiel: AWS Lambda.' },
  { front: 'Horizontale vs. vertikale Skalierung', back: 'Vertikal: einen Server stärker machen (mehr CPU, mehr RAM). Horizontal: mehr Server dazunehmen und die Last verteilen.', note: 'Horizontal skaliert weiter, verlangt aber eine Anwendung, die auf mehreren Rechnern laufen kann.' },
]);

const networks = group(NETWORKS, [
  { front: 'Was ist eine IP-Adresse?', back: 'Die Adresse eines Geräts im Netzwerk, z. B. 192.168.0.10. Über sie finden Datenpakete ihr Ziel.' },
  { front: 'IPv4 vs. IPv6', back: 'IPv4-Adressen haben 32 Bit (rund 4,3 Milliarden Adressen) und sind knapp geworden. IPv6 hat 128 Bit – praktisch unbegrenzt viele.', note: 'IPv6 sieht z. B. so aus: 2001:db8::1' },
  { front: 'Was ist ein Port?', back: 'Eine Nummer, die auf einem Rechner den richtigen Dienst auswählt. Die IP-Adresse ist das Haus, der Port die Wohnungstür.', note: 'Bekannte Ports: 22 (SSH), 80 (HTTP), 443 (HTTPS).' },
  { front: 'TCP vs. UDP', back: 'TCP stellt sicher, dass alle Daten vollständig und in der richtigen Reihenfolge ankommen. UDP schickt schneller, aber ohne Garantie.', note: 'TCP für Webseiten und E-Mail, UDP für Videoanrufe und Spiele.' },
  { front: 'Was macht ein Router?', back: 'Er verbindet Netzwerke und leitet Datenpakete auf dem richtigen Weg weiter, z. B. zwischen Heimnetz und Internet.' },
  { front: 'Was ist DHCP?', back: 'Ein Dienst, der Geräten im Netzwerk automatisch eine IP-Adresse und weitere Einstellungen zuteilt.', note: 'Darum muss man zu Hause keine Adressen von Hand eintragen.' },
  { front: 'Was macht ping?', back: 'Prüft, ob ein Rechner erreichbar ist, und misst, wie lange eine Antwort braucht.', note: 'ping example.com' },
]);

const patterns = group(PATTERNS, [
  { front: 'Was ist ein Entwurfsmuster (Design Pattern)?', back: 'Eine bewährte Lösungsvorlage für ein häufiges Problem im Softwareentwurf.', note: 'Bekannt gemacht 1994 durch das Buch der „Gang of Four“.' },
  { front: 'Was ist das Singleton-Muster?', back: 'Von einer Klasse gibt es nur genau ein Objekt, auf das alle zugreifen, z. B. für eine Konfiguration.', note: 'Sparsam einsetzen: Es erschwert das Testen.' },
  { front: 'Was ist das Observer-Muster?', back: 'Objekte melden sich bei einem anderen an und werden automatisch benachrichtigt, wenn sich dort etwas ändert.', note: 'Event-Listener im Browser funktionieren so.' },
  { front: 'Was ist das Factory-Muster?', back: 'Eine eigene Methode oder Klasse erzeugt Objekte. Der aufrufende Code muss nicht wissen, welche Klasse genau entsteht.' },
  { front: 'Was ist das Strategy-Muster?', back: 'Austauschbare Algorithmen hinter einer gemeinsamen Schnittstelle, z. B. verschiedene Versandarten, die man zur Laufzeit wählt.' },
  { front: 'Was ist das Adapter-Muster?', back: 'Eine Zwischenschicht, die eine Schnittstelle so übersetzt, dass sie zu einer anderen passt – wie ein Reisestecker.' },
  { front: 'Was ist MVC?', back: 'Model-View-Controller: Daten (Model), Anzeige (View) und Steuerung (Controller) werden getrennt.', note: 'Verbreitet in Web-Frameworks wie Ruby on Rails, Django und ASP.NET.' },
]);

const concurrency = group(CONCURRENCY, [
  { front: 'Prozess vs. Thread', back: 'Ein Prozess ist ein laufendes Programm mit eigenem Speicher. Threads sind Ausführungsstränge innerhalb eines Prozesses und teilen sich dessen Speicher.' },
  { front: 'Nebenläufig vs. parallel', back: 'Nebenläufig: Mehrere Aufgaben wechseln sich ab und kommen gleichzeitig voran. Parallel: Sie laufen wirklich zur selben Zeit, z. B. auf mehreren Prozessorkernen.' },
  { front: 'Was ist eine Race Condition?', back: 'Ein Fehler, bei dem das Ergebnis davon abhängt, welcher Thread zufällig zuerst auf gemeinsame Daten zugreift.', note: 'Typisch: Zwei Threads erhöhen gleichzeitig denselben Zähler, und eine Erhöhung geht verloren.' },
  { front: 'Was ist ein Lock (Mutex)?', back: 'Eine Sperre, die sicherstellt, dass immer nur ein Thread einen bestimmten Codeabschnitt oder Datenbereich nutzt.', note: 'Mutex = mutual exclusion, gegenseitiger Ausschluss.' },
  { front: 'Was ist ein Deadlock?', back: 'Zwei oder mehr Threads warten gegenseitig auf eine Sperre, die der andere hält – und keiner kommt mehr weiter.' },
  { front: 'Was ist die Event Loop in JavaScript?', back: 'Der Mechanismus, mit dem JavaScript in nur einem Thread viele Aufgaben abarbeitet: Fertige Ereignisse und Rückrufe werden nacheinander aus einer Warteschlange ausgeführt.', note: 'Darum blockiert eine lange Berechnung die ganze Seite.' },
]);

const moreJs = group(JS, [
  { front: 'Was machen map(), filter() und reduce() in JavaScript?', back: 'map() wandelt jedes Element um, filter() behält nur passende Elemente, reduce() fasst alle zu einem Wert zusammen.', note: '[1, 2, 3].map(x => x * 2) ergibt [2, 4, 6].' },
  { front: 'Was ist ein Template Literal in JavaScript?', back: 'Ein String in Backticks, in den man Werte mit ${…} einsetzt: `Hallo ${name}`', note: 'Er darf auch über mehrere Zeilen gehen.' },
  { front: 'Was ist Destructuring in JavaScript?', back: 'Werte direkt aus Objekten oder Arrays in Variablen holen: const { name, alter } = person;' },
  { front: 'Was macht der Spread-Operator ... in JavaScript?', back: 'Er entpackt die Elemente eines Arrays oder Objekts, z. B. zum Kopieren oder Zusammenfügen: [...a, ...b]' },
  { front: 'null vs. undefined in JavaScript', back: 'undefined: Es wurde (noch) kein Wert zugewiesen. null: bewusst „kein Wert“.' },
  { front: 'Was macht ?. (Optional Chaining) in JavaScript?', back: 'Greift nur dann auf eine Eigenschaft zu, wenn der Wert davor nicht null oder undefined ist – sonst kommt undefined statt eines Fehlers.', note: 'kunde?.adresse?.ort. Dazu passt ?? für einen Ersatzwert: name ?? "unbekannt".' },
  { front: 'Wozu dient fetch() in JavaScript?', back: 'Damit holt der Browser Daten von einem Server, z. B. von einer API. Das Ergebnis ist ein Promise.', note: 'const res = await fetch(url); const daten = await res.json();' },
]);

const solidMore = group(CLEAN, [
  { front: 'Was ist das Liskovsche Substitutionsprinzip?', back: 'Das L in SOLID: Eine Unterklasse muss sich überall dort verwenden lassen, wo ihre Oberklasse erwartet wird, ohne dass etwas kaputtgeht.', note: 'Klassisches Gegenbeispiel: ein Quadrat als Unterklasse von Rechteck.' },
  { front: 'Was ist das Interface-Segregation-Prinzip?', back: 'Das I in SOLID: Lieber mehrere kleine, passgenaue Schnittstellen als eine große, von der jeder nur einen Teil braucht.' },
  { front: 'Was ist das Dependency-Inversion-Prinzip?', back: 'Das D in SOLID: Code soll von Abstraktionen (Schnittstellen) abhängen, nicht von konkreten Klassen.', note: 'Dadurch lassen sich Teile austauschen, z. B. eine echte Datenbank gegen einen Mock im Test.' },
]);

const versioning = group(VERSIONING, [
  { front: 'Was bedeutet Semantic Versioning (z. B. 2.4.1)?', back: 'MAJOR.MINOR.PATCH: MAJOR steigt bei inkompatiblen Änderungen, MINOR bei neuen Funktionen, PATCH bei Fehlerkorrekturen.' },
  { front: 'Was ist ein Breaking Change?', back: 'Eine Änderung, nach der bestehender Code, der die Software nutzt, nicht mehr funktioniert – z. B. eine umbenannte Funktion.', note: 'Nach Semantic Versioning erhöht man dafür die erste Zahl.' },
  { front: 'Was bedeutet ^1.2.3 in der package.json?', back: 'Erlaubt sind alle Versionen ab 1.2.3 bis ausschließlich 2.0.0 – also neue Minor- und Patch-Versionen.', note: '~1.2.3 erlaubt nur Patch-Versionen (bis ausschließlich 1.3.0).' },
]);

const observability = group(OBSERVABILITY, [
  { front: 'Welche Log-Level gibt es typischerweise?', back: 'DEBUG, INFO, WARN, ERROR (manchmal auch TRACE und FATAL) – von ausführlich bis kritisch.', note: 'In Produktion schreibt man meist ab INFO oder WARN mit.' },
  { front: 'Was ist strukturiertes Logging?', back: 'Log-Einträge als Felder statt als freier Text, z. B. im JSON-Format. So lassen sie sich leicht durchsuchen und auswerten.', note: '{"level": "error", "user": 42, "msg": "Zahlung fehlgeschlagen"}' },
  { front: 'Was ist ein Stacktrace?', back: 'Die Liste der Funktionsaufrufe, die zu einem Fehler geführt haben, mit Datei und Zeilennummer. Der wichtigste Hinweis beim Debugging.' },
  { front: 'Logging vs. Monitoring', back: 'Logging hält einzelne Ereignisse fest. Monitoring beobachtet laufend Kennzahlen wie Antwortzeit oder Fehlerrate und schlägt bei Problemen Alarm.' },
  { front: 'Was ist Alerting?', back: 'Automatische Benachrichtigung, wenn ein Messwert eine Schwelle überschreitet, z. B. eine E-Mail, wenn die Fehlerrate über 5 % steigt.', note: 'Zu viele Alarme stumpfen ab – Fachwort: alert fatigue.' },
  { front: 'Was ist ein SLA?', back: 'Ein Service Level Agreement: eine vertragliche Zusage zur Qualität eines Dienstes, z. B. 99,9 % Verfügbarkeit.', note: '99,9 % erlauben rund 8,8 Stunden Ausfall im Jahr.' },
  { front: 'Was ist Distributed Tracing?', back: 'Eine Anfrage wird auf ihrem Weg durch mehrere Dienste verfolgt. So sieht man, wo Zeit verloren geht oder ein Fehler entsteht.', note: 'Verbreitet ist der Standard OpenTelemetry.' },
]);

export const programmingDeck: SeedDeck = {
  id: 'programming',
  name: 'Programmieren Basics',
  description: 'Grundbegriffe der Softwareentwicklung – jede Woche 20 neue Karten.',
  oldDescriptions: ['Grundbegriffe aus der Softwareentwicklung, kurz erklärt.'],
  icon: 'code',
  color: 2,
  frontLang: 'de-DE',
  backLang: 'de-DE',
  cards: [
    ...classics,
    ...added('2026-10-25', [...basics, ...concepts, ...data, ...web, ...tools, ...security]),
    ...added('2026-10-31', [...shell, ...structures, ...python]),
    ...added('2026-11-07', [...git, ...javascript, ...testing]),
    ...added('2026-11-14', [...formats, ...sorting, ...cleanCode]),
    ...added('2026-12-12', [...regex, ...webSecurity, ...auth]),
    ...added('2026-12-19', [...crypto, ...databases, ...cloud]),
    ...added('2026-12-26', [...networks, ...patterns, ...concurrency]),
    ...added('2027-01-02', [...moreJs, ...solidMore, ...versioning, ...observability]),
  ],
};
