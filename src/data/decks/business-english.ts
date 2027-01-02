import type { SeedDeck } from '../seed';
import { added, group } from './util';

const meetings = group('Meetings', [
  { front: 'to kick off', back: '(ein Meeting / Projekt) starten', example: "Let's kick off the meeting with a quick round of introductions.", note: 'kick-off meeting = Auftaktmeeting' },
  { front: 'agenda', back: 'Tagesordnung', example: 'Is there anything else to add to the agenda?', note: 'Achtung: dt. „Agenda“ im Sinne von Terminkalender heißt diary / calendar.' },
  { front: 'to circle back', back: 'später auf etwas zurückkommen', example: "Let's circle back to this point after lunch." },
  { front: 'to take something offline', back: 'etwas außerhalb des Meetings klären', example: "Can we take this offline? It only concerns the two of us.", note: 'Hat nichts mit dem Internet zu tun!' },
  { front: 'action items', back: 'Aufgaben / To-dos aus einem Meeting', example: "I'll send round the action items after the call." },
  { front: 'to be on the same page', back: 'auf demselben Stand sein, sich einig sein', example: "Before we decide, let's make sure we're all on the same page." },
  { front: 'to wrap up', back: 'abschließen, zum Ende kommen', example: "Let's wrap up – we're running out of time." },
  { front: 'to run over', back: '(zeitlich) überziehen', example: 'Sorry I am late, the previous meeting ran over.' },
  { front: 'to chair a meeting', back: 'ein Meeting leiten', example: "Sarah will chair today's meeting." },
  { front: 'minutes', back: 'Protokoll (eines Meetings)', example: "Who's taking the minutes today?", note: 'minutes = Minuten UND Protokoll' },
  { front: 'AOB (any other business)', back: 'Sonstiges (letzter Tagesordnungspunkt)', example: 'Is there any other business before we close?' },
  { front: 'to bring someone up to speed', back: 'jemanden auf den neuesten Stand bringen', example: 'Could you bring Tom up to speed on the project?' },
  { front: 'a quick sync', back: 'eine kurze Abstimmung', example: 'Do you have time for a quick sync tomorrow morning?' },
  { front: 'to raise a concern', back: 'Bedenken äußern', example: "I'd like to raise a concern about the timeline." },
  { front: 'Could you elaborate on that?', back: 'Könnten Sie das näher ausführen?', example: "Could you elaborate on what you mean by 'quick win'?" },
  { front: 'to build on a point', back: 'an einen Punkt anknüpfen', example: "Building on Anna's point, I'd suggest a pilot phase." },
]);

const communication = group('E-Mail & Calls', [
  { front: 'to follow up on', back: 'nachhaken, nachfassen', example: "I'm just following up on my email from last week." },
  { front: 'Please find attached …', back: 'Anbei finden Sie …', example: 'Please find attached the updated proposal.', note: 'attached = bei E-Mails, enclosed = bei Briefen' },
  { front: 'FYI (for your information)', back: 'zur Info', example: 'FYI – the client meeting has moved to 3 pm.' },
  { front: 'to loop someone in', back: 'jemanden einbeziehen (z. B. in CC setzen)', example: "I've looped in Mark from Finance." },
  { front: 'ASAP (as soon as possible)', back: 'so schnell wie möglich', example: 'Could you send me the figures ASAP?', note: 'Höflicher: „at your earliest convenience“' },
  { front: 'at your earliest convenience', back: 'sobald es Ihnen möglich ist', example: 'Please confirm the date at your earliest convenience.' },
  { front: 'I look forward to hearing from you.', back: 'Ich freue mich auf Ihre Rückmeldung.', example: 'Thank you for your time. I look forward to hearing from you.', note: 'look forward to + -ing, nie „to hear“' },
  { front: 'to reach out to', back: 'sich melden, Kontakt aufnehmen', example: 'Feel free to reach out if you have any questions.' },
  { front: 'to get back to someone', back: 'sich bei jemandem zurückmelden', example: "I'll get back to you by Friday." },
  { front: 'Kind regards / Best regards', back: 'Viele Grüße / Mit freundlichen Grüßen', example: 'Kind regards, Amir', note: '„Yours sincerely“ nur in sehr formellen Briefen' },
  { front: 'heads-up', back: 'Vorwarnung, kurzer Hinweis', example: 'Just a heads-up: the server will be down tonight.' },
  { front: 'to touch base', back: 'sich kurz abstimmen, kurz Kontakt aufnehmen', example: "Let's touch base next week to see how things are going." },
  { front: "Sorry, you're breaking up.", back: 'Entschuldigung, die Verbindung bricht ab.', example: "Sorry, you're breaking up – could you repeat the last part?" },
  { front: "You're on mute.", back: 'Du bist stummgeschaltet.', example: "I think you're on mute, we can't hear you." },
  { front: 'Could you share your screen?', back: 'Kannst du deinen Bildschirm teilen?', example: 'Could you share your screen so we can all see the slides?' },
  { front: 'out of office (OOO)', back: 'abwesend / Abwesenheitsnotiz', example: "I'll be out of office until Monday with limited access to email." },
]);

const projects = group('Projekt & Management', [
  { front: 'deadline', back: 'Frist, Abgabetermin', example: 'The deadline for the report is Friday.' },
  { front: 'EOD / COB', back: 'bis Feierabend (end of day / close of business)', example: "I'll send you the draft by EOD." },
  { front: 'stakeholder', back: 'Beteiligter, Interessenvertreter', example: 'We need to keep all key stakeholders informed.' },
  { front: 'buy-in', back: 'Zustimmung, Rückhalt', example: "Without management buy-in, the project won't get funding." },
  { front: 'milestone', back: 'Meilenstein', example: "We've reached the first milestone ahead of schedule." },
  { front: 'scope creep', back: 'schleichende Ausweitung des Projektumfangs', example: 'Every extra feature request adds to scope creep.' },
  { front: 'bottleneck', back: 'Engpass', example: 'The approval process has become a bottleneck.' },
  { front: 'to prioritize', back: 'priorisieren', example: 'We need to prioritize the security fixes this sprint.' },
  { front: 'workload', back: 'Arbeitspensum', example: 'My workload is quite heavy this week.' },
  { front: 'to delegate', back: 'delegieren, übertragen', example: 'A good manager knows when to delegate.' },
  { front: 'to be on track', back: 'im Plan liegen', example: 'The project is on track for a June launch.' },
  { front: 'to fall behind schedule', back: 'in Verzug geraten', example: "We've fallen behind schedule because of the supplier delay." },
  { front: 'low-hanging fruit', back: 'schnelle, einfache Erfolge', example: "Let's start with the low-hanging fruit to show quick results." },
  { front: 'to escalate', back: 'eskalieren, an höhere Stelle weitergeben', example: "If we can't solve it by Friday, we'll escalate it to management." },
  { front: 'roadmap', back: 'Fahrplan, langfristige Planung', example: 'The new feature is on our roadmap for Q3.' },
  { front: 'lessons learned', back: 'gewonnene Erkenntnisse', example: "Let's schedule a lessons-learned session after go-live." },
  { front: 'KPI (key performance indicator)', back: 'Leistungskennzahl', example: 'Customer satisfaction is one of our main KPIs.' },
  { front: 'to streamline', back: 'straffen, effizienter machen', example: 'We want to streamline our onboarding process.' },
]);

const finance = group('Verhandlung & Finanzen', [
  { front: 'budget constraints', back: 'Budgetbeschränkungen', example: "Due to budget constraints, we can't hire this year." },
  { front: 'revenue', back: 'Umsatz, Erlöse', example: 'Revenue grew by 12 % last quarter.', note: 'revenue = Umsatz, profit = Gewinn' },
  { front: 'profit margin', back: 'Gewinnmarge', example: 'Our profit margin on this product is about 20 %.' },
  { front: 'forecast', back: 'Prognose', example: 'The sales forecast for next year looks promising.' },
  { front: 'quote', back: 'Kostenvoranschlag, Angebot', example: 'Could you send us a quote for 500 units?' },
  { front: 'invoice', back: 'Rechnung', example: 'The invoice is due within 30 days.' },
  { front: 'to negotiate', back: 'verhandeln', example: 'We managed to negotiate a better price.' },
  { front: 'to meet someone halfway', back: 'jemandem auf halbem Weg entgegenkommen', example: "If you can meet us halfway on the price, we'll sign today." },
  { front: 'win-win situation', back: 'Situation, in der beide Seiten gewinnen', example: 'This partnership is a win-win situation for both companies.' },
  { front: 'ROI (return on investment)', back: 'Kapitalrendite', example: 'The new software paid off with an ROI of 150 %.' },
  { front: 'headcount', back: 'Personalstärke, Mitarbeiterzahl', example: "We can't increase headcount until next year." },
  { front: 'fiscal year', back: 'Geschäftsjahr', example: 'Our fiscal year runs from April to March.' },
  { front: 'to cut costs', back: 'Kosten senken', example: 'The company needs to cut costs by 10 %.' },
  { front: 'to leverage', back: 'nutzen, einsetzen (Hebelwirkung)', example: 'We can leverage our existing customer base.' },
]);

const grammar = group('Grammatik-Eselsbrücken', [
  { front: "since or for? – I've worked here ___ 2019.", back: 'since', example: "I've worked here since 2019. / I've worked here for five years.", note: 'since + Zeitpunkt (Startpunkt), for + Zeitraum (Dauer).' },
  { front: 'If it ___ (rain) tomorrow, we will cancel.', back: 'rains', example: 'If it rains tomorrow, we will cancel the event.', note: 'If-Satz Typ 1: If + Present, will + Verb. Eselsbrücke: „If und will vertragen sich nicht.“' },
  { front: 'If I ___ (be) the CEO, I would change that.', back: 'were', example: 'If I were you, I would accept the offer.', note: 'If-Satz Typ 2: If + Past, would + Verb. Auch bei I/he/she heißt es „were“.' },
  { front: 'I ___ (finish) the report yesterday.', back: 'finished (Simple Past)', example: 'I finished the report yesterday. / I have just finished the report.', note: 'Zeitpunkt genannt und vorbei (yesterday, last week) → Simple Past. Wirkt bis jetzt → Present Perfect.' },
  { front: 'make or do? – ___ a decision', back: 'make a decision', example: 'We need to make a decision today. / Let’s do some research first.', note: 'make = etwas erschaffen (a decision, a mistake, an offer). do = eine Tätigkeit ausführen (business, a job, research).' },
  { front: 'say or tell? – Can you ___ me the time?', back: 'tell', example: 'Can you tell me the time? / She said that she was busy.', note: 'tell braucht ein „Wem“ (tell me). say steht ohne Person (say something).' },
  { front: 'fewer or less? – ___ meetings', back: 'fewer meetings', example: 'We need fewer meetings and less paperwork.', note: 'fewer = zählbar (meetings), less = unzählbar (time, money).' },
  { front: 'affect or effect?', back: 'affect = Verb (beeinflussen), effect = Nomen (Wirkung)', example: 'The delay will affect the launch. / The effect was huge.', note: 'Eselsbrücke RAVEN: Remember Affect Verb, Effect Noun.' },
  { front: "its or it's?", back: "it's = it is / it has; its = sein / dessen", example: "It's a great product. Its price is fair.", note: 'Apostroph nur, wenn etwas weggelassen wurde (it is → it’s).' },
  { front: 'The client ___ (want) a discount.', back: 'wants', example: 'The client wants a discount.', note: 'Eselsbrücke: „He, she, it – das s muss mit!“' },
  { front: 'I ___ (work) on the budget right now.', back: 'am working', example: "I'm working on the budget right now, can I call you back?", note: 'Gerade im Gange → be + -ing. Signalwörter: now, at the moment, currently.' },
  { front: 'Signal words for the Present Perfect', back: 'already, yet, ever, never, just, so far, since, for', example: 'Have you sent the invoice yet?', note: 'Diese Wörter verbinden Vergangenheit und Gegenwart.' },
  { front: 'information, advice, feedback – plural?', back: 'Kein Plural! Kein -s, kein „a“.', example: 'Thanks for the feedback. / Can I give you some advice?', note: 'Statt „an advice“: a piece of advice. Nie: informations, advices, feedbacks.' },
  { front: 'She did a ___ job. She worked ___. (good)', back: 'good job / worked well', example: 'She did a good job. She worked really well.', note: 'Adjektiv beschreibt Nomen (good job), Adverb beschreibt Verb (worked well).' },
  { front: 'I look forward to ___ (meet) you.', back: 'meeting', example: 'I look forward to meeting you next week.', note: '„to“ ist hier eine Präposition – danach kommt -ing.' },
  { front: 'in, on or at? – ___ Monday, ___ 3 pm, ___ June', back: 'on Monday, at 3 pm, in June', example: "Let's meet on Monday at 3 pm. The launch is in June.", note: 'Vom Kleinen zum Großen: at (Uhrzeit) → on (Tag) → in (Monat, Jahr).' },
  { front: 'We ___ (inform) about the change yesterday.', back: 'were informed (Passiv)', example: 'All employees were informed about the change yesterday.', note: 'Passiv = be + 3. Form. Klingt in Berichten sachlich und neutral.' },
  { front: 'Polite requests: how to ask nicely?', back: 'Could you …? / Would you mind + -ing …?', example: 'Would you mind sending me the slides?', note: 'Statt „Give me …“ oder „I want …“ – klingt im Business viel höflicher.' },
]);

const falseFriends = group('False Friends', [
  { front: 'eventually', back: 'schließlich, letztendlich', example: 'Eventually, we found a solution.', note: 'eventuell = possibly / perhaps' },
  { front: 'actually', back: 'eigentlich, tatsächlich', example: "Actually, I think we're ahead of schedule.", note: 'aktuell = current / currently' },
  { front: 'to become', back: 'werden', example: 'She became head of sales last year.', note: 'bekommen = to get / to receive. „I become a steak“ = Ich werde ein Steak 🥩' },
  { front: 'chef', back: 'Koch, Küchenchef', example: 'The chef prepared a great lunch for the conference.', note: 'Chef (Vorgesetzter) = boss / manager' },
  { front: 'handy', back: 'praktisch, nützlich', example: 'This shortcut is really handy.', note: 'Handy = mobile phone (UK) / cell phone (US)' },
  { front: 'to control', back: 'steuern, beherrschen', example: 'We need to control costs more tightly.', note: 'kontrollieren (prüfen) = to check' },
  { front: 'gift', back: 'Geschenk', example: 'Thank you for the lovely gift!', note: 'Gift = poison ☠️' },
  { front: 'meaning', back: 'Bedeutung', example: "What's the meaning of this abbreviation?", note: 'Meinung = opinion' },
  { front: 'sensible', back: 'vernünftig', example: 'That sounds like a sensible approach.', note: 'sensibel = sensitive' },
  { front: 'consequent', back: 'daraus folgend', example: 'The delay and the consequent costs were a problem.', note: 'konsequent = consistent' },
  { front: 'to spend', back: '(Geld) ausgeben; (Zeit) verbringen', example: 'We spent two days on the workshop.', note: 'spenden = to donate' },
  { front: 'brief', back: 'kurz, knapp', example: 'Could you give us a brief update?', note: 'Brief = letter' },
  { front: 'concurrent', back: 'gleichzeitig', example: 'The system supports 1,000 concurrent users.', note: 'Konkurrent = competitor' },
  { front: 'irritated', back: 'verärgert, genervt', example: 'The client was irritated by the delay.', note: 'irritiert (verwirrt) = confused' },
  { front: 'billion', back: 'Milliarde', example: 'The company is worth two billion dollars.', note: 'Billion (dt.) = trillion' },
  { front: 'to overhear', back: 'zufällig mithören', example: 'I overheard them talking about the merger.', note: 'überhören = to miss / not to hear' },
  { front: 'provision', back: 'Bereitstellung; Vorkehrung', example: 'The contract includes a provision for early termination.', note: 'Provision (Vergütung) = commission' },
  { front: 'fabric', back: 'Stoff, Gewebe', example: 'The fabric of these chairs is very durable.', note: 'Fabrik = factory' },
]);

// --- Added after the first release, 20 cards per week -------------------------

const presentations = group('Präsentationen', [
  { front: 'to give a presentation', back: 'eine Präsentation halten', example: "I'm giving a presentation to the board on Monday.", note: 'Nicht „hold a presentation“ – ein typischer Fehler von Deutschsprachigen.' },
  { front: 'to outline', back: 'umreißen, skizzieren', example: "First, I'll outline the main challenges." },
  { front: 'As you can see on this slide, …', back: 'Wie Sie auf dieser Folie sehen, …', example: 'As you can see on this slide, sales doubled in the second quarter.', note: 'Folie = slide, nicht „foil“ (das ist Alufolie).' },
  { front: 'to highlight', back: 'hervorheben', example: "I'd like to highlight three key figures." },
  { front: 'to move on to', back: 'zu etwas übergehen', example: "Let's move on to the next point." },
  { front: 'to back up a claim', back: 'eine Behauptung belegen', example: 'Can you back up that claim with data?' },
  { front: 'key takeaway', back: 'wichtigste Erkenntnis, Kernaussage', example: 'The key takeaway is that we need to act now.' },
  { front: 'to sum up', back: 'zusammenfassen', example: 'To sum up, the pilot was a success.', note: 'Auch: to summarize, in a nutshell.' },
  { front: 'to take questions', back: 'Fragen beantworten', example: "I'll take questions at the end of the presentation." },
  { front: 'handout', back: 'Handout, Tischvorlage', example: "I'll send you the handout after the session." },
]);

const networking = group('Small Talk & Networking', [
  { front: 'Nice to meet you.', back: 'Freut mich, Sie kennenzulernen.', example: "Hi, I'm Amir. – Nice to meet you, I'm Sarah.", note: 'Beim Abschied: „Nice meeting you.“' },
  { front: 'What do you do?', back: 'Was machen Sie beruflich?', example: 'So, what do you do? – I work in IT security.', note: 'Klingt natürlicher als „What is your job?“' },
  { front: 'I work for …', back: 'Ich arbeite bei … (Firma)', example: 'I work for a software company in Frankfurt.', note: 'work for + Firma, work in + Abteilung oder Branche, work as + Beruf.' },
  { front: 'to introduce someone to someone', back: 'jemanden jemandem vorstellen', example: 'Let me introduce you to our CFO, Lisa.', note: 'Personen stellt man mit introduce vor, nicht mit „present“.' },
  { front: 'to break the ice', back: 'das Eis brechen', example: 'A short story about the trip helped to break the ice.' },
  { front: 'to network', back: 'Kontakte knüpfen', example: 'The trade fair is a great place to network.' },
  { front: 'business card', back: 'Visitenkarte', example: "Here's my business card – feel free to call me.", note: 'Nicht „visit card“.' },
  { front: 'to catch up', back: 'sich (wieder) austauschen, Neuigkeiten erzählen', example: "Let's grab a coffee and catch up next week." },
  { front: 'to keep in touch', back: 'in Kontakt bleiben', example: "It was great talking to you – let's keep in touch." },
  { front: 'referral', back: 'Empfehlung (z. B. für eine Stelle oder einen Kunden)', example: 'I got the job through a referral from a former colleague.' },
]);

const phone = group('Telefonieren', [
  { front: 'to put someone through', back: 'jemanden durchstellen', example: 'Could you put me through to the sales department, please?' },
  { front: 'to hold the line', back: 'am Apparat bleiben, dranbleiben', example: "Please hold the line – I'll check if she's available.", note: 'Kürzer: „Hold on, please.“' },
  { front: 'to leave a message', back: 'eine Nachricht hinterlassen', example: "She's in a meeting. Would you like to leave a message?" },
  { front: 'to call someone back', back: 'jemanden zurückrufen', example: 'Can I call you back in ten minutes?' },
  { front: 'This is … speaking.', back: 'Hier spricht …', example: 'Hello, this is Anna Schmidt from Bosch speaking.', note: 'Am Telefon nicht „I am …“, sondern „This is …“.' },
  { front: 'Speaking.', back: 'Am Apparat. (Ich bin es selbst.)', example: 'Could I speak to Mr Weber, please? – Speaking.' },
  { front: 'Could you spell that, please?', back: 'Könnten Sie das bitte buchstabieren?', example: 'Could you spell your last name, please?' },
  { front: "I didn't catch that.", back: 'Das habe ich (akustisch) nicht verstanden.', example: "Sorry, I didn't catch your name." },
  { front: 'to hang up', back: 'auflegen', example: "Please don't hang up, I'll transfer you now.", note: 'Nicht verwechseln: to hang on = dranbleiben.' },
  { front: 'voicemail', back: 'Mailbox, Sprachnachricht', example: 'I left you a voicemail this morning.', note: 'Ein „mailbox“ ist im amerikanischen Englisch ein Briefkasten.' },
]);

const hiring = group('Bewerbung & HR', [
  { front: 'job interview', back: 'Vorstellungsgespräch', example: 'I have a job interview at a bank on Thursday.' },
  { front: 'CV (curriculum vitae)', back: 'Lebenslauf', example: 'Please send us your CV and a cover letter.', note: 'In den USA sagt man meist „résumé“.' },
  { front: 'cover letter', back: 'Anschreiben (einer Bewerbung)', example: 'Your cover letter should be no longer than one page.' },
  { front: 'vacancy', back: 'offene Stelle', example: 'We have a vacancy in our IT department.', note: 'Auch: job opening, open position.' },
  { front: 'notice period', back: 'Kündigungsfrist', example: 'My notice period is three months.' },
  { front: "to hand in one's notice", back: 'kündigen (als Arbeitnehmer)', example: 'She handed in her notice last Friday.', note: 'Gekündigt werden: to be fired (wegen Fehlverhaltens) oder to be laid off (betriebsbedingt).' },
  { front: 'salary expectations', back: 'Gehaltsvorstellungen', example: 'What are your salary expectations?' },
  { front: 'probation period', back: 'Probezeit', example: 'The probation period is six months.', note: 'Auch: probationary period.' },
  { front: 'strengths and weaknesses', back: 'Stärken und Schwächen', example: 'What would you say are your greatest strengths and weaknesses?' },
  { front: 'perks', back: 'Extras, Zusatzleistungen (z. B. Firmenwagen)', example: 'The job comes with great perks, like flexible hours and a company car.', note: 'Förmlicher: fringe benefits.' },
]);

const service = group('Kundenservice & Beschwerden', [
  { front: 'to file a complaint', back: 'eine Beschwerde einreichen', example: 'The customer filed a complaint about the late delivery.', note: 'Auch: to make a complaint.' },
  { front: 'We apologize for the inconvenience.', back: 'Wir bitten die Unannehmlichkeiten zu entschuldigen.', example: 'Your order has been delayed. We apologize for the inconvenience.' },
  { front: 'refund', back: 'Rückerstattung', example: 'If you are not satisfied, you will get a full refund.', note: 'Als Verb: to refund something = etwas zurückerstatten.' },
  { front: 'to look into something', back: 'einer Sache nachgehen, etwas prüfen', example: "Thanks for letting us know – we'll look into it right away." },
  { front: 'to sort something out', back: 'etwas klären, in Ordnung bringen', example: "Don't worry, we'll sort out the problem with your invoice today." },
  { front: 'faulty', back: 'fehlerhaft, defekt', example: 'The printer we received was faulty, so we sent it back.' },
  { front: 'replacement', back: 'Ersatz (z. B. ein Ersatzgerät)', example: "We'll send you a replacement free of charge." },
  { front: 'to be entitled to something', back: 'Anspruch auf etwas haben', example: 'You are entitled to a refund within 14 days.', note: 'Ähnlich: to be eligible for something.' },
  { front: 'customer satisfaction', back: 'Kundenzufriedenheit', example: 'Customer satisfaction has improved since we extended our support hours.' },
  { front: 'to compensate someone for something', back: 'jemanden für etwas entschädigen', example: 'We will compensate you for the delay with a 10 % discount.' },
]);

const travel = group('Geschäftsreise', [
  { front: 'business trip', back: 'Geschäftsreise, Dienstreise', example: "I'm on a business trip to London next week.", note: 'Allgemein heißt es „business travel“ (ohne a, nicht zählbar).' },
  { front: 'to book a flight', back: 'einen Flug buchen', example: 'Could you book a flight to Munich for Monday morning?' },
  { front: 'boarding pass', back: 'Bordkarte', example: 'Please have your boarding pass and passport ready.' },
  { front: 'carry-on (luggage)', back: 'Handgepäck', example: 'I only travel with carry-on luggage on short trips.', note: 'Britisch: hand luggage.' },
  { front: 'layover', back: 'Zwischenstopp, Aufenthalt beim Umsteigen', example: 'The flight has a two-hour layover in Amsterdam.', note: 'Britisch auch: stopover.' },
  { front: 'to check in', back: 'einchecken (am Flughafen oder im Hotel)', example: 'You can check in online 24 hours before departure.' },
  { front: 'expense report', back: 'Reisekostenabrechnung, Spesenabrechnung', example: 'Please submit your expense report by the end of the month.' },
  { front: 'receipt', back: 'Beleg, Quittung', example: 'Keep all your receipts – you need them for your expense report.', note: 'Das p wird nicht gesprochen: [rɪˈsiːt].' },
  { front: 'to be reimbursed', back: '(Kosten) erstattet bekommen', example: 'Travel costs will be reimbursed by the company.' },
  { front: 'per diem', back: 'Tagespauschale, Tagegeld (für Verpflegung)', example: 'The per diem for trips abroad is 50 euros.', note: 'Lateinisch für „pro Tag“.' },
]);

const contracts = group('Verträge', [
  { front: 'to sign a contract', back: 'einen Vertrag unterschreiben', example: 'We signed the contract with the new supplier last week.' },
  { front: 'terms and conditions', back: 'Geschäftsbedingungen, AGB', example: 'Please read the terms and conditions carefully before you accept.', note: 'Kurz: T&Cs.' },
  { front: 'clause', back: 'Klausel, Vertragsbestimmung', example: 'There is a clause that allows either party to cancel the order.' },
  { front: 'party (to a contract)', back: 'Vertragspartei', example: 'Both parties have agreed to the new terms.', note: 'Nicht nur „Feier“: Im Vertrag ist party jede beteiligte Seite.' },
  { front: 'binding', back: 'verbindlich, bindend', example: 'The offer is binding for 30 days.', note: 'legally binding = rechtsverbindlich.' },
  { front: 'to terminate a contract', back: 'einen Vertrag kündigen, beenden', example: "Either party may terminate the contract with three months' notice.", note: 'to cancel passt eher zu Bestellungen, Terminen und Abos.' },
  { front: 'to renew', back: 'verlängern (Vertrag, Abo)', example: 'The contract renews automatically every year unless you cancel it.' },
  { front: 'liability', back: 'Haftung', example: 'Our liability is limited to the value of the order.', note: 'to be liable for something = für etwas haften.' },
  { front: 'to amend', back: '(einen Vertrag) ändern, ergänzen', example: 'We need to amend the contract to include the new prices.', note: 'Die Änderung selbst heißt amendment.' },
  { front: 'the fine print', back: 'das Kleingedruckte', example: 'Always read the fine print before you sign anything.', note: 'Britisch auch: the small print.' },
]);

const feedback = group('Feedback geben', [
  { front: 'Can I give you some feedback?', back: 'Darf ich dir/Ihnen ein Feedback geben?', example: 'Can I give you some feedback on your presentation?', note: 'Mit einer Frage einsteigen – so ist das Gegenüber vorbereitet.' },
  { front: 'constructive criticism', back: 'konstruktive Kritik', example: 'I appreciate constructive criticism – it helps me improve.' },
  { front: 'to point out', back: 'auf etwas hinweisen', example: "I'd like to point out a few things in the report." },
  { front: 'room for improvement', back: 'Verbesserungspotenzial', example: "The design is good, but there's still some room for improvement.", note: 'Diplomatisch für „Das ist noch nicht gut genug“.' },
  { front: 'to be on the right track', back: 'auf dem richtigen Weg sein', example: "You're on the right track – keep going." },
  { front: 'Keep up the good work!', back: 'Weiter so!', example: 'Great results this quarter – keep up the good work!' },
  { front: 'to appreciate', back: 'schätzen; dankbar sein für', example: 'I really appreciate your help with the project.', note: "I'd appreciate it if you could … = höfliche Bitte." },
  { front: 'to come across as', back: '(auf andere) wirken', example: 'Your email might come across as a bit harsh.', note: 'So kritisiert man die Wirkung, nicht die Person.' },
  { front: 'to take something on board', back: 'etwas annehmen, beherzigen', example: "Thanks for the feedback – I'll take it on board.", note: 'Vor allem britisch.' },
  { front: 'performance review', back: 'Mitarbeitergespräch, Leistungsbeurteilung', example: 'My annual performance review is next week.', note: 'Auch: appraisal.' },
]);

const remote = group('Remote Work', [
  { front: 'to work remotely', back: 'von außerhalb des Büros arbeiten, ortsunabhängig arbeiten', example: 'Most of our developers work remotely.', note: 'Das Nomen: remote work.' },
  { front: 'hybrid work', back: 'hybrides Arbeiten (teils im Büro, teils zu Hause)', example: 'We have a hybrid work model: two days in the office, three at home.' },
  { front: 'to work from home (WFH)', back: 'von zu Hause arbeiten, im Homeoffice sein', example: "I'm working from home today, so let's do a video call.", note: 'Das deutsche „Homeoffice machen“ heißt auf Englisch to work from home.' },
  { front: 'home office', back: 'Arbeitszimmer zu Hause', example: 'I set up a small home office in the spare room.', note: 'Falle: „the Home Office“ ist in Großbritannien das Innenministerium.' },
  { front: 'time zone', back: 'Zeitzone', example: "Our team in Singapore is in a different time zone, so let's meet at 9 am our time." },
  { front: 'to commute', back: 'pendeln (zur Arbeit)', example: 'I used to commute an hour each way – now I work from home.', note: 'Der Pendler: commuter.' },
  { front: 'work-life balance', back: 'Gleichgewicht zwischen Arbeit und Privatleben', example: 'Flexible hours have really improved my work-life balance.' },
  { front: 'bandwidth', back: 'Kapazität, Zeit (für weitere Aufgaben)', example: "I don't have the bandwidth to take on another project right now.", note: 'Eigentlich die Bandbreite einer Datenleitung – im Büro-Englisch gern für die eigene Kapazität.' },
  { front: 'asynchronous (async)', back: 'zeitversetzt (nicht gleichzeitig)', example: "Let's discuss this async in the chat instead of scheduling another meeting." },
  { front: 'to log off', back: 'sich abmelden; Feierabend machen', example: "I'm logging off for today – see you tomorrow!" },
]);

const numbers = group('Zahlen & Berichte', [
  { front: 'figures', back: 'Zahlen, Zahlenwerte', example: 'The sales figures for March look promising.', note: 'Achtung Komma und Punkt: 3.5 % heißt „three point five per cent“, 1,000 sind tausend.' },
  { front: 'to rise', back: 'steigen', example: 'Revenue rose by 12 % last year.', note: 'rise – rose – risen. Mit Objekt (etwas erhöhen): to raise prices.' },
  { front: 'to decline', back: 'zurückgehen, sinken', example: 'Demand declined sharply in the second half of the year.', note: 'Auch: to drop, to fall, to decrease.' },
  { front: 'to peak', back: 'den Höchststand erreichen', example: 'Website traffic peaked in December.' },
  { front: 'to level off', back: 'sich einpendeln, stagnieren (nach Anstieg oder Rückgang)', example: 'After two years of growth, sales have levelled off.', note: 'Amerikanisch: leveled off.' },
  { front: 'a sharp rise', back: 'ein starker, plötzlicher Anstieg', example: 'There was a sharp rise in costs in the third quarter.', note: 'Gegenstück: a slight rise = ein leichter Anstieg.' },
  { front: 'year-on-year (YoY)', back: 'im Vergleich zum Vorjahr', example: 'Profits grew by 8 % year-on-year.', note: 'Amerikanisch meist: year-over-year.' },
  { front: 'quarter (Q1–Q4)', back: 'Quartal', example: 'Our results for Q3 will be published next week.' },
  { front: 'percentage point', back: 'Prozentpunkt', example: 'Unemployment fell by two percentage points, from 7 % to 5 %.', note: 'Von 7 % auf 5 % sind zwei Prozentpunkte, aber knapp 29 Prozent weniger.' },
  { front: 'to account for', back: 'ausmachen (einen Anteil); erklären', example: 'Online sales account for 40 % of our revenue.' },
]);

const phrasalVerbs = group('Phrasal Verbs', [
  { front: 'to carry out', back: 'durchführen, ausführen', example: 'We carried out a survey among our customers.' },
  { front: 'to come up with', back: 'sich etwas ausdenken, auf etwas kommen', example: 'She came up with a great idea for the campaign.' },
  { front: 'to set up', back: 'einrichten, gründen, organisieren', example: "I'll set up a meeting with the client for next week.", note: 'Als Nomen: a setup = ein Aufbau, eine Konfiguration.' },
  { front: 'to put off', back: 'verschieben, aufschieben', example: "Let's put off the decision until we have the final figures.", note: 'Ähnlich: to postpone (förmlicher).' },
  { front: 'to call off', back: 'absagen', example: 'The conference was called off because of the strike.', note: 'Ähnlich: to cancel.' },
  { front: 'to figure out', back: 'herausfinden, verstehen, lösen', example: "We still need to figure out why the server crashed." },
  { front: 'to run out of', back: 'etwas aufbrauchen, ausgehen (Vorrat, Zeit)', example: "We're running out of time – let's skip the last point.", note: 'Das Subjekt ist die Person: We ran out of paper = Uns ist das Papier ausgegangen.' },
  { front: 'to turn down', back: 'ablehnen', example: 'He turned down the job offer because of the long commute.', note: 'Auch: leiser stellen (turn down the music).' },
  { front: 'to bring up', back: '(ein Thema) ansprechen, zur Sprache bringen', example: "I'd like to bring up the budget issue in the next meeting.", note: 'Auch: Kinder großziehen.' },
  { front: 'to fill in for someone', back: 'jemanden vertreten, für jemanden einspringen', example: "Can you fill in for me at tomorrow's meeting?" },
]);

const marketing = group('Marketing & Vertrieb', [
  { front: 'target audience', back: 'Zielgruppe', example: 'Our target audience is small and medium-sized businesses.', note: 'Auch: target group.' },
  { front: 'lead', back: 'Interessent, potenzieller Kunde (Vertriebskontakt)', example: 'The trade fair generated over 200 new leads.' },
  { front: 'sales pitch', back: 'Verkaufsgespräch, Verkaufsargumentation', example: 'He gave a short sales pitch at the start of the meeting.' },
  { front: 'unique selling point (USP)', back: 'Alleinstellungsmerkmal', example: 'Our USP is the 24-hour customer service.', note: 'Amerikanisch auch: unique selling proposition.' },
  { front: 'to close a deal', back: 'einen Abschluss machen, ein Geschäft abschließen', example: 'We finally closed the deal with the Spanish distributor.' },
  { front: 'market share', back: 'Marktanteil', example: 'The company increased its market share to 15 %.' },
  { front: 'brand awareness', back: 'Markenbekanntheit', example: 'The campaign aims to increase brand awareness among young people.' },
  { front: 'conversion rate', back: 'Konversionsrate (Anteil der Besucher, die z. B. kaufen)', example: 'The new checkout page improved our conversion rate by 2 %.' },
  { front: 'upselling', back: 'Verkauf einer höherwertigen oder zusätzlichen Leistung', example: 'Upselling to the premium plan is a key goal for our sales team.', note: 'Verwandt: cross-selling = ergänzende Produkte anbieten.' },
  { front: 'word of mouth', back: 'Mundpropaganda', example: 'Most of our new customers find us through word of mouth.' },
]);

const itProjects = group('IT-Projekte', [
  { front: 'requirements', back: 'Anforderungen', example: "Let's collect the requirements before we start coding.", note: 'Das Lastenheft heißt oft requirements specification.' },
  { front: 'backlog', back: 'Backlog, Liste offener Aufgaben', example: 'This feature is in the backlog, but not planned yet.' },
  { front: 'sprint', back: 'Sprint (feste Arbeitsphase, meist zwei Wochen)', example: "We'll fix the login bug in the next sprint.", note: 'Aus Scrum. Am Ende steht ein sprint review.' },
  { front: 'proof of concept (PoC)', back: 'Machbarkeitsnachweis', example: 'We built a quick proof of concept to test the new API.' },
  { front: 'go-live', back: 'Produktivstart, Inbetriebnahme', example: 'The go-live of the new CRM is planned for March.', note: 'Als Verb: to go live.' },
  { front: 'to roll out', back: 'einführen, ausrollen', example: 'We will roll out the update to all users next week.', note: 'Als Nomen: a rollout.' },
  { front: 'downtime', back: 'Ausfallzeit, Stillstand', example: 'The migration will cause about two hours of downtime.' },
  { front: 'workaround', back: 'Behelfslösung, Umgehungslösung', example: "There's no fix yet, but we found a workaround." },
  { front: 'legacy system', back: 'Altsystem', example: 'Our billing still runs on a legacy system from the 1990s.' },
  { front: 'to migrate', back: 'migrieren, umziehen (Daten oder Systeme)', example: "We're migrating all our data to the cloud." },
]);

const purchasing = group('Einkauf & Lieferanten', [
  { front: 'supplier', back: 'Lieferant, Zulieferer', example: 'We are looking for a new supplier for packaging.' },
  { front: 'purchase order (PO)', back: 'Bestellung, Bestellschein', example: 'Please send us a purchase order so we can process your request.' },
  { front: 'to place an order', back: 'eine Bestellung aufgeben', example: "We'd like to place an order for 500 units." },
  { front: 'lead time', back: 'Lieferzeit, Vorlaufzeit', example: 'The lead time for custom parts is six weeks.' },
  { front: 'out of stock', back: 'nicht vorrätig, ausverkauft', example: 'This model is currently out of stock.', note: 'Gegenteil: in stock = vorrätig.' },
  { front: 'backorder', back: 'Rückstand (bestellt, aber noch nicht lieferbar)', example: 'Your item is on backorder and will ship next month.' },
  { front: 'volume discount', back: 'Mengenrabatt', example: 'We offer a 10 % volume discount on orders over 1,000 units.' },
  { front: 'shipment', back: 'Lieferung, Sendung', example: 'The shipment left our warehouse this morning.' },
  { front: 'payment terms', back: 'Zahlungsbedingungen', example: 'Our payment terms are 30 days net.', note: '„30 days net“ = zahlbar innerhalb von 30 Tagen ohne Abzug.' },
  { front: 'to source', back: 'beschaffen, einkaufen (bei einem Lieferanten)', example: 'We source most of our components from Asia.' },
]);

const idioms = group('Idioms', [
  { front: 'to think outside the box', back: 'über den Tellerrand hinausdenken, unkonventionell denken', example: 'We need to think outside the box to reach younger customers.' },
  { front: 'a ballpark figure', back: 'eine grobe Schätzung, ein Richtwert', example: "Can you give me a ballpark figure for the project costs?", note: 'Aus dem Baseball: ballpark = Stadion.' },
  { front: 'to get the ball rolling', back: 'etwas ins Rollen bringen, den Anfang machen', example: "Let's get the ball rolling with a short introduction round." },
  { front: 'to hit the ground running', back: 'sofort voll loslegen (ohne Anlaufzeit)', example: 'Our new colleague hit the ground running and closed two deals in her first week.' },
  { front: 'the bottom line', back: 'das Entscheidende, unterm Strich; auch: der Gewinn', example: 'The bottom line is that we need more staff.', note: 'Eigentlich die letzte Zeile einer Bilanz, in der der Gewinn steht.' },
  { front: 'to call it a day', back: 'Schluss machen (für heute), Feierabend machen', example: "It's almost seven – let's call it a day." },
  { front: 'to cut corners', back: 'an der falschen Stelle sparen, pfuschen', example: "We can't cut corners on safety." },
  { front: 'back to the drawing board', back: 'zurück auf Anfang, noch einmal von vorn planen', example: "The client rejected the design, so it's back to the drawing board." },
  { front: 'to go the extra mile', back: 'mehr tun als nötig, sich besonders anstrengen', example: 'Our support team always goes the extra mile for customers.' },
  { front: 'a steep learning curve', back: 'viel Neues in kurzer Zeit lernen müssen', example: 'The new software has a steep learning curve.', note: 'Falle: „steep“ meint hier viel Aufwand, nicht schnellen Erfolg.' },
]);

const leadership = group('Personal & Führung', [
  { front: 'line manager', back: 'direkte Führungskraft, Vorgesetzte(r)', example: 'Please ask your line manager to approve your holiday request.', note: 'Amerikanisch meist: direct manager oder supervisor.' },
  { front: 'direct report', back: 'direkt unterstellte(r) Mitarbeiter(in)', example: 'She has five direct reports in her team.' },
  { front: 'one-on-one (1:1)', back: 'Einzelgespräch (zwischen Führungskraft und Mitarbeiter)', example: 'I have a one-on-one with my manager every Monday.', note: 'Britisch auch: one-to-one.' },
  { front: 'onboarding', back: 'Einarbeitung neuer Mitarbeiter', example: 'Our onboarding programme takes two weeks.' },
  { front: 'to lead by example', back: 'mit gutem Beispiel vorangehen', example: 'A good manager leads by example and is never late to meetings.' },
  { front: 'to micromanage', back: 'jedes Detail kontrollieren, übermäßig kontrollieren', example: 'Nobody likes a boss who micromanages every email.' },
  { front: 'to empower', back: 'befähigen, ermächtigen, Verantwortung übertragen', example: 'We want to empower our teams to make their own decisions.' },
  { front: 'to give someone credit', back: 'jemandem Anerkennung zollen, jemandem etwas zugutehalten', example: 'Let me give Tom credit for the idea – it was his.' },
  { front: 'staff turnover', back: 'Personalfluktuation', example: 'High staff turnover is costing us a lot of money.', note: 'Falle: turnover allein heißt im britischen Englisch oft Umsatz.' },
  { front: 'morale', back: 'Moral, Stimmung (im Team)', example: 'Team morale has improved since we introduced flexible hours.', note: 'Nicht verwechseln mit moral = Moral im ethischen Sinn.' },
]);

export const businessEnglishDeck: SeedDeck = {
  id: 'business-english',
  name: 'Corporate Business English',
  description: 'Meetings, E-Mails, Grammatik, False Friends – jede Woche 20 neue Karten.',
  oldDescriptions: ['100 Karten: Meetings, E-Mails, Projekte, Verhandlungen, Grammatik-Eselsbrücken und False Friends.'],
  icon: 'briefcase',
  color: 0,
  frontLang: 'en-US',
  backLang: 'de-DE',
  cards: [
    ...meetings,
    ...communication,
    ...projects,
    ...finance,
    ...grammar,
    ...falseFriends,
    ...added('2026-10-25', [...presentations, ...networking]),
    ...added('2026-10-31', [...phone, ...hiring]),
    ...added('2026-11-07', [...service, ...travel]),
    ...added('2026-11-14', [...contracts, ...feedback]),
    ...added('2026-12-12', [...remote, ...numbers]),
    ...added('2026-12-19', [...phrasalVerbs, ...marketing]),
    ...added('2026-12-26', [...itProjects, ...purchasing]),
    ...added('2027-01-02', [...idioms, ...leadership]),
  ],
};
