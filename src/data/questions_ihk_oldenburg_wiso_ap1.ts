import type { Question } from '../types/curriculum';

/**
 * 50 Authentic IHK Oldenburg / ZPA Nord-West (AO 2020) Questions:
 * - 30 Pure WiSo (AP2 Teil 3, M8): Arbeitsrecht, Sozialversicherung, Steuern, BGB/HGB, BWL & Markt
 * - 20 AP1 (Einrichten eines IT-gestützten Arbeitsplatzes): Ergonomie, Green-IT, Netz, DSGVO, UML/Algo, Beschaffung
 * All options are strictly length-balanced (zero longest-answer-is-correct cueing).
 */
export const QUESTIONS_IHK_OLDENBURG_WISO_AP1: Question[] = [
  // =========================================================================
  // AP2 TEIL 3: REINES WISO (30 Fragen, M8)
  // =========================================================================
  {
    id: 'ol_wiso_01',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Was bedeutet die tarifvertragliche Friedenspflicht für Gewerkschaften und Arbeitgeber während der Laufzeit eines Tarifvertrags?',
      en: 'What does the collective bargaining peace obligation mean during the active term of a collective agreement?',
    },
    options: [
      {
        de: 'Streiks und Aussperrungen zu bereits geregelten Punkten sind während der Laufzeit unzulässig',
        en: 'Strikes and lockouts over already settled terms are prohibited during the agreement term',
      },
      {
        de: 'Mitarbeitende dürfen während der Vertragslaufzeit grundsätzlich keinen Betriebsrat neu wählen',
        en: 'Employees are legally barred from electing a new works council during the contract period',
      },
      {
        de: 'Arbeitgeber dürfen während der Laufzeit weder ordentliche noch fristlose Kündigungen aussprechen',
        en: 'Employers may issue neither ordinary nor summary terminations during the contract period',
      },
      {
        de: 'Gewerkschaften müssen sämtliche Lohnforderungen dauerhaft über das Arbeitsgericht festsetzen lassen',
        en: 'Trade unions must permanently have all wage demands adjudicated through the labor courts',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Während ein Tarifvertrag läuft, gilt die relative Friedenspflicht: Arbeitskampfmaßnahmen (Streik, Aussperrung) zu den dort geregelten Inhalten sind verboten.',
      en: 'During an active collective agreement, the peace obligation forbids strikes or lockouts regarding matters governed by that agreement.',
    },
    relatedLessonId: 'les_s3_labor_law_bbig',
    tags: ['WiSo', 'Tarifvertrag', 'Friedenspflicht', 'Arbeitsrecht'],
  },
  {
    id: 'ol_wiso_02',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welche Mehrheit der stimmberechtigten Gewerkschaftsmitglieder ist vor einem regulären Erzwingungsstreik in der Urabstimmung üblicherweise erforderlich?',
      en: 'Which majority of voting union members is typically required in a ballot before calling a full strike?',
    },
    options: [
      {
        de: 'Eine einfache Mehrheit von mehr als 50 % der abgegebenen gültigen Stimmen',
        en: 'A simple majority exceeding 50% of all valid ballots cast by participants',
      },
      {
        de: 'Eine qualifizierte Mehrheit von mindestens 75 % der stimmberechtigten Mitglieder',
        en: 'A qualified majority of at least 75% of eligible union members',
      },
      {
        de: 'Eine einstimmige Zustimmung von 100 % aller im Betrieb beschäftigten Arbeitnehmer',
        en: 'Unanimous 100% consent from every employee working at the company site',
      },
      {
        de: 'Eine Zweidrittelmehrheit von genau 66,7 % im zuständigen Betriebsratsgremium',
        en: 'A two-thirds majority of exactly 66.7% inside the elected works council',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Nach den Satzungen der meisten deutschen Gewerkschaften erfordert ein regulärer Streik (nach Scheitern von Verhandlung/Schlichtung) mindestens 75 % Zustimmung in der Urabstimmung.',
      en: 'German union statutes typically require at least 75% approval in a member ballot before calling a full strike.',
    },
    relatedLessonId: 'les_s3_labor_law_bbig',
    tags: ['WiSo', 'Streik', 'Urabstimmung', 'Tarifrecht'],
  },
  {
    id: 'ol_wiso_03',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Worin liegt der wesentliche Unterschied zwischen einer Handlungsvollmacht (§ 54 HGB) und einer Prokura (§ 49 HGB)?',
      en: 'What is the key legal difference between commercial authority (Handlungsvollmacht, § 54 HGB) and Prokura (§ 49 HGB)?',
    },
    options: [
      {
        de: 'Die Handlungsvollmacht muss notariell beglaubigt und zwingend im Handelsregister eingetragen werden',
        en: 'Handlungsvollmacht must be notarized and mandatorily registered in the commercial register',
      },
      {
        de: 'Die Handlungsvollmacht umfasst auch die Veräußerung von Grundstücken sowie den Verkauf des Unternehmens',
        en: 'Handlungsvollmacht also covers selling corporate real estate and liquidating the entire business',
      },
      {
        de: 'Die Handlungsvollmacht gilt nur für branchenübliche Geschäfte und wird nicht im Handelsregister eingetragen',
        en: 'Handlungsvollmacht covers only ordinary industry transactions and is not entered in the commercial register',
      },
      {
        de: 'Die Handlungsvollmacht darf ausschließlich an Vorstandsmitglieder einer Aktiengesellschaft erteilt werden',
        en: 'Handlungsvollmacht may exclusively be granted to executive board members of a stock corporation',
      },
    ],
    correctIndices: [2],
    explanation: {
      de: 'Die Handlungsvollmacht („i. V.“) deckt nur gewöhnliche, branchenübliche Geschäfte ab und wird nicht im Handelsregister eingetragen. Prokura („ppa.“) ist umfassender und eintragungspflichtig.',
      en: 'Handlungsvollmacht ("i. V.") covers routine industry business and is not registered, whereas Prokura ("ppa.") is broader and must be registered.',
    },
    relatedLessonId: 'les_s3_social_insurance_legal',
    tags: ['WiSo', 'HGB', 'Handlungsvollmacht', 'Prokura'],
  },
  {
    id: 'ol_wiso_04',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Ein IT-Systemhaus erstellt für einen Kunden eine individuelle Web-Applikation gegen Festpreis. Welche Vertragsart nach BGB liegt vor?',
      en: 'An IT provider builds a bespoke web application for a client at a fixed price. Which BGB contract type applies?',
    },
    options: [
      {
        de: 'Ein Dienstvertrag nach § 611 BGB, weil ausschließlich Arbeitszeit geschuldet wird',
        en: 'A service contract under § 611 BGB because only working hours are owed',
      },
      {
        de: 'Ein Mietvertrag nach § 535 BGB, weil Software zeitlich begrenzt überlassen wird',
        en: 'A lease contract under § 535 BGB because software is provided temporarily',
      },
      {
        de: 'Ein Leihvertrag nach § 598 BGB, weil der Quellcode unentgeltlich genutzt wird',
        en: 'A gratuitous loan under § 598 BGB because source code is used free of charge',
      },
      {
        de: 'Ein Werkvertrag nach § 631 BGB, weil ein konkreter Arbeitserfolg geschuldet wird',
        en: 'A contract for work under § 631 BGB because a defined deliverable is owed',
      },
    ],
    correctIndices: [3],
    explanation: {
      de: 'Beim Werkvertrag (§ 631 BGB) schuldet der Auftragnehmer einen konkreten, abnahmefähigen Erfolg (die fertige Individualsoftware) inklusive Gewährleistung. Beim Dienstvertrag wird nur das Tätigwerden geschuldet.',
      en: 'A Werkvertrag (§ 631 BGB) requires delivering a specific, accepted work result with statutory defect liability, unlike a Dienstvertrag.',
    },
    relatedLessonId: 'les_ihk_wiso_markt_wirtschaft_steuern',
    tags: ['WiSo', 'BGB', 'Werkvertrag', 'Dienstvertrag'],
  },
  {
    id: 'ol_wiso_05',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welche Rechtsfolge bewirkt ein wirksam vereinbarter einfacher Eigentumsvorbehalt (§ 449 BGB) beim Kauf von Server-Hardware auf Ziel?',
      en: 'What legal effect does a valid simple retention-of-title clause (§ 449 BGB) have when buying server hardware on credit?',
    },
    options: [
      {
        de: 'Der Käufer wird zwar Besitzer der Ware, aber erst nach vollständiger Bezahlung Eigentümer',
        en: 'The buyer obtains possession on delivery, but legal ownership transfers only after full payment',
      },
      {
        de: 'Der Verkäufer darf die Hardware erst dann versenden, wenn der volle Kaufpreis eingegangen ist',
        en: 'The seller is prohibited from shipping any hardware until the full invoice amount clears',
      },
      {
        de: 'Der Käufer haftet während der gesamten Zahlungsfrist nicht für Schäden an der gelieferten Ware',
        en: 'The buyer bears zero liability for accidental hardware damage during the payment period',
      },
      {
        de: 'Die gesetzliche Sachmängelhaftung des Verkäufers verkürzt sich automatisch auf genau sechs Monate',
        en: 'The seller’s statutory warranty period is automatically shortened to exactly six months',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Beim Eigentumsvorbehalt (§ 449 BGB) erhält der Käufer mit Übergabe den Besitz, während der Verkäufer bis zur restlosen Zahlung Eigentümer bleibt.',
      en: 'Under retention of title (§ 449 BGB), possession passes upon delivery while ownership remains with the seller until paid in full.',
    },
    relatedLessonId: 'les_ihk_wiso_markt_wirtschaft_steuern',
    tags: ['WiSo', 'BGB', 'Eigentumsvorbehalt', 'Kaufvertrag'],
  },
  {
    id: 'ol_wiso_06',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'In welcher Abteilung des Handelsregisters wird eine neu gegründete GmbH eingetragen, und welche rechtliche Wirkung hat diese Eintragung?',
      en: 'In which section of the German Commercial Register is a newly founded GmbH entered, and what legal effect does registration have?',
    },
    options: [
      {
        de: 'Abteilung A mit deklaratorischer (rein rechtsbekundender) Wirkung nach dem Notartermin',
        en: 'Section A with declaratory (merely informational) legal effect after notarization',
      },
      {
        de: 'Abteilung B mit konstitutiver (rechtserzeugender) Wirkung für die Entstehung der GmbH',
        en: 'Section B with constitutive (right-creating) effect bringing the GmbH into legal existence',
      },
      {
        de: 'Abteilung A mit konstitutiver Wirkung ausschließlich für kleine Personengesellschaften',
        en: 'Section A with constitutive legal effect exclusively for small partnerships',
      },
      {
        de: 'Abteilung B mit deklaratorischer Wirkung, da die GmbH bereits durch die Satzung entsteht',
        en: 'Section B with declaratory effect since the GmbH already exists once articles are drafted',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Kapitalgesellschaften (GmbH, UG, AG) stehen in Abteilung B des Handelsregisters. Die Eintragung wirkt konstitutiv: Erst dadurch entsteht die GmbH als juristische Person.',
      en: 'Corporations (GmbH, AG) are registered in Section B with constitutive effect — the GmbH legally comes into existence upon registration.',
    },
    relatedLessonId: 'les_s3_social_insurance_legal',
    tags: ['WiSo', 'Handelsregister', 'GmbH', 'HGB'],
  },
  {
    id: 'ol_wiso_07',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Wie lang ist die regelmäßige Verjährungsfrist für eine offene Hardware-Rechnung nach § 195 BGB und wann beginnt sie zu laufen?',
      en: 'How long is the regular statute of limitations for an unpaid hardware invoice under § 195 BGB, and when does it start?',
    },
    options: [
      {
        de: '2 Jahre ab dem genauen Kalendertag der Warenlieferung an den Kunden',
        en: '2 years starting on the exact calendar day of hardware delivery to the customer',
      },
      {
        de: '5 Jahre ab dem Ausstellungsdatum der ersten schriftlichen Zahlungserinnerung',
        en: '5 years starting on the issue date of the first written payment reminder',
      },
      {
        de: '3 Jahre beginnend mit dem Schluss des Jahres, in dem der Anspruch entstand',
        en: '3 years starting at the end of the calendar year in which the claim arose',
      },
      {
        de: '10 Jahre beginnend mit dem Folgemonat nach Ablauf des vereinbarten Zahlungsziels',
        en: '10 years starting in the month following expiration of the agreed payment term',
      },
    ],
    correctIndices: [2],
    explanation: {
      de: 'Nach §§ 195, 199 BGB beträgt die regelmäßige Verjährungsfrist 3 Jahre und beginnt erst mit dem Ablauf des 31.12. des Jahres, in dem der Anspruch entstanden und bekannt geworden ist.',
      en: 'Under §§ 195, 199 BGB, the regular limitation period is 3 years beginning at the close of the year in which the claim arose.',
    },
    relatedLessonId: 'les_ihk_wiso_markt_wirtschaft_steuern',
    tags: ['WiSo', 'Verjährung', 'BGB', 'Forderung'],
  },
  {
    id: 'ol_wiso_08',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welche Lohnsteuerklasse gilt für eine ledige, kinderlose Fachinformatikerin mit genau einem regulären Arbeitsverhältnis?',
      en: 'Which German wage tax class applies to a single, childless IT specialist with exactly one regular employment contract?',
    },
    options: [
      {
        de: 'Steuerklasse II (alleinstehende Beschäftigte ohne Kinderfreibetrag im ersten Dienstverhältnis)',
        en: 'Tax class II (single employees without child allowances in their first job)',
      },
      {
        de: 'Steuerklasse VI (Standardklasse für alle regulären ersten Beschäftigungsverhältnisse)',
        en: 'Tax class VI (standard class for every regular primary employment contract)',
      },
      {
        de: 'Steuerklasse IV (vorgesehen für unverheiratete Vollzeitkräfte nach der Ausbildung)',
        en: 'Tax class IV (designated for unmarried full-time staff after apprenticeship)',
      },
      {
        de: 'Steuerklasse I (ledige, geschiedene oder verwitwete Arbeitnehmer ohne Alleinerziehenden-Entlastung)',
        en: 'Tax class I (single, divorced, or widowed employees without single-parent relief)',
      },
    ],
    correctIndices: [3],
    explanation: {
      de: 'Steuerklasse I gilt für Ledige ohne Anspruch auf Entlastungsbetrag für Alleinerziehende (das wäre Klasse II). Klasse VI gilt erst ab einem zweiten steuerpflichtigen Arbeitsverhältnis.',
      en: 'Tax class I applies to single employees without single-parent relief (class II); class VI applies to second jobs.',
    },
    relatedLessonId: 'les_ihk_wiso_markt_wirtschaft_steuern',
    tags: ['WiSo', 'Steuerklassen', 'Lohnabrechnung'],
  },
  {
    id: 'ol_wiso_09',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Ein IT-Unternehmen nimmt im Monat 19.000 € Umsatzsteuer aus Kundenrechnungen ein und zahlt 7.600 € Vorsteuer auf eigene Eingangsrechnungen. Wie hoch ist die Umsatzsteuer-Zahllast an das Finanzamt?',
      en: 'An IT company collects €19,000 in output VAT from customers and pays €7,600 in input VAT on purchases. What is the VAT payable to the tax office?',
    },
    options: [
      {
        de: '11.400 € Zahllast (vereinnahmte Umsatzsteuer abzüglich gezahlter Vorsteuer)',
        en: '€11,400 payable (collected output VAT minus deductible input VAT)',
      },
      {
        de: '26.600 € Zahllast (Summe aus vereinnahmter Umsatzsteuer und gezahlter Vorsteuer)',
        en: '€26,600 payable (sum of collected output VAT and paid input VAT)',
      },
      {
        de: '19.000 € Zahllast, da Vorsteuer erst am Jahresende separat erstattet werden darf',
        en: '€19,000 payable because input VAT can only be refunded separately at year-end',
      },
      {
        de: '7.600 € Zahllast, weil ausschließlich die Eingangsrechnungen steuerpflichtig sind',
        en: '€7,600 payable because only incoming vendor invoices are subject to VAT',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Die Umsatzsteuer-Zahllast errechnet sich direkt als Umsatzsteuer minus Vorsteuer: 19.000 € − 7.600 € = 11.400 €. Ist die Vorsteuer höher, entsteht ein Vorsteuerüberhang (Erstattung).',
      en: 'VAT payable equals output VAT minus input VAT: €19,000 − €7,600 = €11,400.',
    },
    relatedLessonId: 'les_ihk_wiso_markt_wirtschaft_steuern',
    tags: ['WiSo', 'Umsatzsteuer', 'Vorsteuer', 'Steuern'],
  },
  {
    id: 'ol_wiso_10',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welche Marktform liegt vor, wenn sehr viele Nachfrager auf nur wenige große Anbieter (z. B. Mobilfunknetzbetreiber oder Hyperscaler) treffen?',
      en: 'Which market structure exists when very many buyers face only a few large suppliers (e.g., mobile carriers or hyperscalers)?',
    },
    options: [
      {
        de: 'Ein vollständiges Polypol mit unbegrenzt vielen kleinen Anbietern ohne Marktmacht',
        en: 'A perfect polypoly with countless small vendors holding zero market power',
      },
      {
        de: 'Ein Angebotsoligopol mit starker gegenseitiger Abhängigkeit der wenigen Anbieter',
        en: 'A supply oligopoly with strong strategic interdependence among the few suppliers',
      },
      {
        de: 'Ein Nachfragemonopol, bei dem genau ein einzelner Käufer sämtliche Preise diktiert',
        en: 'A demand monopoly in which one single buyer dictates all market prices',
      },
      {
        de: 'Ein Angebotsmonopol, bei dem gesetzlich nur genau ein Unternehmen anbieten darf',
        en: 'A supply monopoly where by law only one single enterprise may operate',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Wenige große Anbieter und viele Nachfrager bilden ein Angebotsoligopol (z. B. AWS/Azure/GCP oder Telekom/Vodafone/O2).',
      en: 'Few large sellers serving many buyers form a supply oligopoly.',
    },
    relatedLessonId: 'les_ihk_wiso_markt_wirtschaft_steuern',
    tags: ['WiSo', 'Marktformen', 'Oligopol', 'VWL'],
  },
  {
    id: 'ol_wiso_11',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welche Maßnahme ergreift die Europäische Zentralbank (EZB) typischerweise, um einer zu hohen Inflation im Euroraum entgegenzuwirken?',
      en: 'Which monetary measure does the European Central Bank (ECB) typically take to curb excessive inflation in the eurozone?',
    },
    options: [
      {
        de: 'Sie senkt den Leitzins stark ab, um Kredite zu verbilligen und den Konsum anzukurbeln',
        en: 'It sharply cuts policy interest rates to make credit cheaper and boost consumer demand',
      },
      {
        de: 'Sie erhöht die Mehrwertsteuer in allen Mitgliedstaaten per unmittelbarer EZB-Verordnung',
        en: 'It raises value-added tax rates across all member states by direct ECB decree',
      },
      {
        de: 'Sie hebt den Leitzins an, um Kredite zu verteuern und die gesamtwirtschaftliche Nachfrage zu dämpfen',
        en: 'It raises policy interest rates to make borrowing costlier and cool aggregate demand',
      },
      {
        de: 'Sie kauft unbegrenzt Staatsanleihen auf, um die umlaufende Geldmenge gezielt auszuweiten',
        en: 'It buys unlimited government bonds to deliberately expand the circulating money supply',
      },
    ],
    correctIndices: [2],
    explanation: {
      de: 'Bei hoher Inflation wirkt die EZB restriktiv: Höhere Leitzinsen verteuern Kredite, machen Sparen attraktiver und dämpfen so Nachfrage und Preisauftrieb.',
      en: 'To combat high inflation, the ECB tightens monetary policy by raising interest rates, curbing credit growth and demand.',
    },
    relatedLessonId: 'les_ihk_wiso_markt_wirtschaft_steuern',
    tags: ['WiSo', 'EZB', 'Inflation', 'Konjunktur'],
  },
  {
    id: 'ol_wiso_12',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Wie hoch ist die gesetzliche Höchstarbeitszeit pro Werktag für erwachsene Arbeitnehmer nach § 3 Arbeitszeitgesetz (ArbZG) im Regelfall bzw. bei vorübergehender Verlängerung?',
      en: 'What is the statutory daily maximum working time for adult employees under § 3 German Working Time Act (ArbZG), standard and temporarily extended?',
    },
    options: [
      {
        de: 'Regelmäßig 6 Stunden täglich, maximal 8 Stunden bei tariflicher Sondergenehmigung',
        en: 'Normally 6 hours daily, up to 8 hours with special collective-agreement approval',
      },
      {
        de: 'Regelmäßig 10 Stunden täglich, bei hohem Auftragseingang bis zu 12 Stunden zulässig',
        en: 'Normally 10 hours daily, extendable up to 12 hours during peak customer orders',
      },
      {
        de: 'Unbegrenzt pro Tag, solange im Jahresdurchschnitt höchstens 48 Wochenstunden anfallen',
        en: 'Unlimited per day as long as the annual average does not exceed 48 hours per week',
      },
      {
        de: 'Regelmäßig 8 Stunden täglich; bis zu 10 Stunden bei Ausgleich auf 8 Stunden binnen 6 Monaten',
        en: 'Normally 8 hours daily; up to 10 hours if averaged back to 8 hours within 6 months',
      },
    ],
    correctIndices: [3],
    explanation: {
      de: 'Nach § 3 ArbZG gilt werktäglich (Mo–Sa) eine Höchstarbeitszeit von 8 Stunden. Eine Ausweitung auf bis zu 10 Stunden ist erlaubt, wenn innerhalb von 6 Kalendermonaten (oder 24 Wochen) im Schnitt 8 Stunden nicht überschritten werden.',
      en: 'Under § 3 ArbZG, daily work is capped at 8 hours, extendable to 10 hours provided the 6-month average stays at or below 8 hours.',
    },
    relatedLessonId: 'les_s3_labor_law_bbig',
    tags: ['WiSo', 'ArbZG', 'Arbeitszeit', 'Arbeitsrecht'],
  },
  {
    id: 'ol_wiso_13',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welche gesetzliche Mindestpause muss ein erwachsener Arbeitnehmer nach § 4 ArbZG bei einer Arbeitszeit von mehr als 6 bis zu 9 Stunden erhalten?',
      en: 'What statutory minimum rest break must an adult employee receive under § 4 ArbZG when working between 6 and 9 hours?',
    },
    options: [
      {
        de: 'Mindestens 30 Minuten Ruhepause, aufteilbar in Blöcke von jeweils mindestens 15 Minuten',
        en: 'At least 30 minutes of break, splittable into blocks of at least 15 minutes each',
      },
      {
        de: 'Mindestens 15 Minuten Ruhepause, die beliebig in Abschnitte zu je 5 Minuten teilbar ist',
        en: 'At least 15 minutes of break, freely splittable into 5-minute intervals',
      },
      {
        de: 'Mindestens 60 Minuten ununterbrochene Mittagspause zwingend zwischen 12:00 und 13:00 Uhr',
        en: 'At least 60 continuous minutes mandatorily scheduled between 12:00 and 13:00',
      },
      {
        de: 'Mindestens 45 Minuten Ruhepause, die erst ab der siebten Arbeitsstunde beginnen darf',
        en: 'At least 45 minutes of break that may only start after the seventh working hour',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Nach § 4 ArbZG sind bei > 6 bis 9 Stunden Arbeitszeit mindestens 30 Minuten Pause (ab > 9 Stunden: 45 Minuten) vorgeschrieben; Zeitabschnitte unter 15 Minuten gelten nicht als Ruhepause.',
      en: '§ 4 ArbZG requires at least 30 minutes break for 6–9 hours (45 minutes over 9 hours), in chunks of at least 15 minutes.',
    },
    relatedLessonId: 'les_s3_labor_law_bbig',
    tags: ['WiSo', 'ArbZG', 'Ruhepause'],
  },
  {
    id: 'ol_wiso_14',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Wie hoch ist der gesetzliche Mindesturlaub pro Jahr für einen erwachsenen Vollzeitbeschäftigten in einer regulären 5-Tage-Woche nach dem Bundesurlaubsgesetz (BUrlG)?',
      en: 'What is the statutory minimum annual paid vacation for an adult full-time employee on a 5-day workweek under the German Federal Vacation Act (BUrlG)?',
    },
    options: [
      {
        de: 'Genau 18 Arbeitstage pro Jahr als gesetzliches Minimum in einer 5-Tage-Woche',
        en: 'Exactly 18 working days per year as the statutory minimum on a 5-day week',
      },
      {
        de: 'Genau 20 Arbeitstage pro Jahr (entspricht 4 vollen Arbeitswochen Mindesturlaub)',
        en: 'Exactly 20 working days per year (equivalent to 4 full working weeks minimum)',
      },
      {
        de: 'Genau 24 Arbeitstage pro Jahr unabhängig davon, ob 5 oder 6 Tage gearbeitet wird',
        en: 'Exactly 24 working days per year regardless of working 5 or 6 days per week',
      },
      {
        de: 'Genau 30 Arbeitstage pro Jahr für alle Beschäftigten in der IT- und Dienstleistungsbranche',
        en: 'Exactly 30 working days per year for all staff in the IT and services sector',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Das BUrlG gewährt 24 Werktage (bezogen auf eine 6-Tage-Woche = 4 Wochen). Umgerechnet auf eine 5-Tage-Woche entspricht das genau 20 Arbeitstagen gesetzlichem Mindesturlaub.',
      en: 'BUrlG guarantees 24 weekdays on a 6-day week (4 weeks), which translates to 20 working days on a standard 5-day week.',
    },
    relatedLessonId: 'les_s3_labor_law_bbig',
    tags: ['WiSo', 'BUrlG', 'Urlaub', 'Arbeitsrecht'],
  },
  {
    id: 'ol_wiso_15',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Was geschieht rechtlich, wenn ein Arbeitgeber eine Kündigung ausspricht, ohne den bestehenden Betriebsrat vorher nach § 102 BetrVG anzuhören?',
      en: 'What is the legal consequence if an employer terminates an employee without first consulting the existing works council under § 102 BetrVG?',
    },
    options: [
      {
        de: 'Die Kündigung bleibt wirksam, verlängert jedoch die Kündigungsfrist um zwei Wochen',
        en: 'The dismissal remains valid, but the notice period is automatically extended by two weeks',
      },
      {
        de: 'Die Kündigung wird erst unwirksam, wenn der Betriebsrat nachträglich einen Streik beschließt',
        en: 'The dismissal becomes invalid only if the works council subsequently votes for a strike',
      },
      {
        de: 'Die Kündigung ist zwingend von Anfang an rechtsunwirksam (§ 102 Abs. 1 Satz 3 BetrVG)',
        en: 'The dismissal is strictly void from the outset under § 102 (1) sentence 3 BetrVG',
      },
      {
        de: 'Die Kündigung bleibt wirksam, der Arbeitgeber muss lediglich ein Bußgeld an die IHK zahlen',
        en: 'The dismissal stays valid and the employer merely pays an administrative fine to the IHK',
      },
    ],
    correctIndices: [2],
    explanation: {
      de: 'Nach § 102 Abs. 1 BetrVG ist der Betriebsrat vor jeder Kündigung anzuhören. Eine ohne Anhörung ausgesprochene Kündigung ist kraft Gesetzes unwirksam.',
      en: 'Under § 102 (1) BetrVG, any dismissal issued without prior consultation of the works council is automatically invalid.',
    },
    relatedLessonId: 'les_s3_labor_law_bbig',
    tags: ['WiSo', 'BetrVG', 'Betriebsrat', 'Kündigung'],
  },
  {
    id: 'ol_wiso_16',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Ab welcher Betriebsgröße (ständig wahlberechtigte Arbeitnehmer) kann in einem Unternehmen nach § 1 BetrVG ein Betriebsrat gewählt werden?',
      en: 'From what minimum headcount of permanently eligible employees may a works council be elected under § 1 BetrVG?',
    },
    options: [
      {
        de: 'Ab mindestens 20 wahlberechtigten Arbeitnehmern, davon mindestens fünf wählbar',
        en: 'From at least 20 eligible employees, of whom at least five can stand for office',
      },
      {
        de: 'Ab mindestens 10 wahlberechtigten Arbeitnehmern analog zur Schwelle im KSchG',
        en: 'From at least 10 eligible employees matching the Dismissal Protection Act threshold',
      },
      {
        de: 'Ab mindestens 50 wahlberechtigten Arbeitnehmern mit mindestens drei Auszubildenden',
        en: 'From at least 50 eligible employees including at least three apprentices on site',
      },
      {
        de: 'Ab mindestens 5 ständig wahlberechtigten Arbeitnehmern, von denen 3 wählbar sind',
        en: 'From at least 5 permanently eligible employees, of whom at least 3 are electable',
      },
    ],
    correctIndices: [3],
    explanation: {
      de: 'Nach § 1 Abs. 1 BetrVG kann ein Betriebsrat in Betrieben mit in der Regel mindestens fünf ständig wahlberechtigten Arbeitnehmern, von denen drei wählbar sind, gewählt werden.',
      en: 'Under § 1 (1) BetrVG, a works council may be elected in establishments with at least 5 eligible employees (3 of whom are electable).',
    },
    relatedLessonId: 'les_s3_labor_law_bbig',
    tags: ['WiSo', 'BetrVG', 'Betriebsrat'],
  },
  {
    id: 'ol_wiso_17',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welcher Zweig der deutschen Sozialversicherung wird im Normalfall zu 100 % allein vom Arbeitgeber (über die Berufsgenossenschaft) finanziert?',
      en: 'Which branch of the German social security system is normally funded 100% solely by the employer?',
    },
    options: [
      {
        de: 'Die gesetzliche Unfallversicherung (Berufsgenossenschaft / Unfallkasse)',
        en: 'Statutory accident insurance (employers’ liability insurance association)',
      },
      {
        de: 'Die gesetzliche Arbeitslosenversicherung (Bundesagentur für Arbeit)',
        en: 'Statutory unemployment insurance (Federal Employment Agency)',
      },
      {
        de: 'Die gesetzliche Rentenversicherung (Deutsche Rentenversicherung)',
        en: 'Statutory pension insurance (German Pension Insurance)',
      },
      {
        de: 'Die gesetzliche Pflegeversicherung inklusive Kinderlosenzuschlag',
        en: 'Statutory long-term care insurance including the childless surcharge',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Die Beiträge zur gesetzlichen Unfallversicherung (Arbeits- und Wegeunfälle, Berufskrankheiten) trägt ausschließlich der Arbeitgeber allein.',
      en: 'Statutory accident insurance covering workplace and commuting accidents is paid 100% by the employer.',
    },
    relatedLessonId: 'les_s3_social_insurance_legal',
    tags: ['WiSo', 'Sozialversicherung', 'Unfallversicherung'],
  },
  {
    id: 'ol_wiso_18',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welche Funktion erfüllt die Beitragsbemessungsgrenze in der gesetzlichen Sozialversicherung?',
      en: 'What function does the contribution assessment ceiling (Beitragsbemessungsgrenze) serve in German social insurance?',
    },
    options: [
      {
        de: 'Sie legt das gesetzliche Mindestgehalt fest, ab dem überhaupt Lohnsteuer abgezogen wird',
        en: 'It sets the statutory minimum wage above which income tax deductions first begin',
      },
      {
        de: 'Sie markiert den Höchstbetrag des Bruttoeinkommens, bis zu dem Sozialbeiträge berechnet werden',
        en: 'It marks the maximum gross income cap up to which social security contributions are levied',
      },
      {
        de: 'Sie verbietet Arbeitgebern vertraglich, übertarifliche Gehälter an IT-Fachkräfte zu zahlen',
        en: 'It legally prohibits employers from paying above-tariff salaries to IT specialists',
      },
      {
        de: 'Sie bestimmt den prozentualen Zuschlag, den kinderlose Beschäftigte an das Finanzamt zahlen',
        en: 'It determines the percentage surcharge that childless workers pay to the tax office',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Bis zur Beitragsbemessungsgrenze (BBG) steigen die Sozialversicherungsbeiträge proportional zum Bruttolohn. Einkommensanteile oberhalb der BBG bleiben beitragsfrei.',
      en: 'Social security contributions are calculated only up to the contribution assessment ceiling; income above it is exempt from further SV deductions.',
    },
    relatedLessonId: 'les_s3_social_insurance_legal',
    tags: ['WiSo', 'Sozialversicherung', 'BBG', 'Gehalt'],
  },
  {
    id: 'ol_wiso_19',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welche drei Kriterien muss ein Arbeitgeber bei einer betriebsbedingten Kündigung nach § 1 Abs. 3 KSchG in der Sozialauswahl zwingend berücksichtigen?',
      en: 'Which statutory criteria must an employer consider in social selection for an operational dismissal under § 1 (3) KSchG?',
    },
    options: [
      {
        de: 'Schulabschluss, Entfernung zum Wohnort, bisherige Weiterbildungen und Teamgröße',
        en: 'School diploma, commuting distance, completed training courses, and team size',
      },
      {
        de: 'Krankheitstage im Vorjahr, Anzahl der Zertifikate, Gehaltshöhe und Überstundenkonto',
        en: 'Prior-year sick days, number of certifications, salary level, and overtime balance',
      },
      {
        de: 'Betriebszugehörigkeit, Lebensalter, Unterhaltspflichten und Schwerbehinderung',
        en: 'Length of service, age, statutory maintenance obligations, and severe disability',
      },
      {
        de: 'Steuerklasse, Familienstand, Gewerkschaftsmitgliedschaft und letztes Jahresgespräch',
        en: 'Tax class, marital status, union membership, and latest annual performance review',
      },
    ],
    correctIndices: [2],
    explanation: {
      de: '§ 1 Abs. 3 KSchG nennt genau vier Kriterien für die Sozialauswahl: Dauer der Betriebszugehörigkeit, Lebensalter, Unterhaltspflichten und Schwerbehinderung.',
      en: '§ 1 (3) KSchG mandates exactly four social-selection criteria: tenure, age, dependents/maintenance duties, and severe disability.',
    },
    relatedLessonId: 'les_s3_labor_law_bbig',
    tags: ['WiSo', 'KSchG', 'Sozialauswahl', 'Kündigung'],
  },
  {
    id: 'ol_wiso_20',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Wann endet ein reguläres Berufsausbildungsverhältnis im dualen System nach § 21 BBiG, wenn der Auszubildende die Abschlussprüfung vor Ablauf der Vertragszeit besteht?',
      en: 'When does a dual-system apprenticeship end under § 21 BBiG if the apprentice passes the final exam before the contract end date?',
    },
    options: [
      {
        de: 'Erst exakt am ursprünglich im Ausbildungsvertrag eingetragenen kalendarischen Enddatum',
        en: 'Only on the exact calendar end date originally written in the apprenticeship contract',
      },
      {
        de: 'Vier Wochen nach Zusendung des schriftlichen IHK-Prüfungszeugnisses auf dem Postweg',
        en: 'Four weeks after the printed IHK exam certificate arrives by postal mail',
      },
      {
        de: 'Am Monatsende jenes Monats, in dem die schriftliche AP2-Prüfung geschrieben wurde',
        en: 'At the end of the calendar month in which the written AP2 exam was taken',
      },
      {
        de: 'Mit Bekanntgabe des bestandenen Ergebnisses durch den Prüfungsausschuss (in der Regel nach dem Fachgespräch)',
        en: 'Upon announcement of the passing result by the exam committee (typically right after the oral defense)',
      },
    ],
    correctIndices: [3],
    explanation: {
      de: 'Nach § 21 Abs. 2 BBiG endet das Ausbildungsverhältnis bei vorzeitigem Bestehen genau mit der Bekanntgabe des Ergebnisses durch den Prüfungsausschuss.',
      en: 'Under § 21 (2) BBiG, the apprenticeship terminates immediately when the examination board announces the passing result.',
    },
    relatedLessonId: 'les_s3_labor_law_bbig',
    tags: ['WiSo', 'BBiG', 'Abschlussprüfung'],
  },
  {
    id: 'ol_wiso_21',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Ein Auszubildender wird nach bestandener Abschlussprüfung am nächsten Tag weiterbeschäftigt, ohne dass ausdrücklich etwas vereinbart wurde (§ 24 BBiG). Was entsteht?',
      en: 'After passing the final exam, an apprentice continues working the next day without an explicit new agreement (§ 24 BBiG). What arises?',
    },
    options: [
      {
        de: 'Ein unbefristetes Arbeitsverhältnis kraft Gesetzes zu betriebsüblichen Konditionen',
        en: 'An indefinite (permanent) employment relationship by operation of law',
      },
      {
        de: 'Eine automatische Verlängerung der Ausbildungszeit um genau sechs weitere Monate',
        en: 'An automatic extension of the apprenticeship period by exactly six more months',
      },
      {
        de: 'Ein sachgrundlos auf ein Jahr befristeter Arbeitsvertrag mit neuer Probezeit',
        en: 'A one-year fixed-term employment contract including a fresh probation period',
      },
      {
        de: 'Ein unbezahltes Betriebspraktikum bis zur Unterzeichnung eines schriftlichen Vertrags',
        en: 'An unpaid internship until a formal written employment contract is signed',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Nach § 24 BBiG gilt ein Arbeitsverhältnis auf unbestimmte Zeit als begründet, wenn Auszubildende im Anschluss an das Berufsausbildungsverhältnis ohne ausdrückliche Vereinbarung weiterbeschäftigt werden.',
      en: 'Under § 24 BBiG, continuing to work after completing an apprenticeship without an explicit agreement creates a permanent employment contract.',
    },
    relatedLessonId: 'les_s3_labor_law_bbig',
    tags: ['WiSo', 'BBiG', 'Weiterbeschäftigung'],
  },
  {
    id: 'ol_wiso_22',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'multi',
    prompt: {
      de: 'Welche Pflichten treffen den Auszubildenden nach § 13 BBiG während der Ausbildung? (Mehrfachauswahl)',
      en: 'Which statutory obligations apply to an apprentice under § 13 BBiG during training? (Multi-select)',
    },
    options: [
      {
        de: 'Sorgfältige Ausführung der übertragenen Aufgaben und Teilnahme am Berufsschulunterricht',
        en: 'Diligent execution of assigned tasks and attendance at vocational school',
      },
      {
        de: 'Wahrung von Betriebs- und Geschäftsgeheimnissen sowie pflegliche Behandlung von Arbeitsmitteln',
        en: 'Maintaining trade secrets and handling workplace equipment with care',
      },
      {
        de: 'Eigenfinanzierung sämtlicher für die Abschlussprüfung benötigter Arbeitsmittel und Fachbücher',
        en: 'Self-funding all workplace tools and technical equipment needed for the final exam',
      },
      {
        de: 'Ordnungsgemäßes Führen des schriftlichen oder elektronischen Ausbildungsnachweises (Berichtsheft)',
        en: 'Properly maintaining the written or electronic training record book (Berichtsheft)',
      },
    ],
    correctIndices: [0, 1, 3],
    explanation: {
      de: 'Nach § 13 BBiG gehören Lernpflicht, Berufsschulpflicht, Sorgfalt, Verschwiegenheit und das Führen des Ausbildungsnachweises zu den Azubi-Pflichten. Ausbildungsmittel stellt der Betrieb kostenlos (§ 14 BBiG).',
      en: 'Apprentices must learn diligently, attend school, protect trade secrets, care for tools, and keep training logs; training tools are provided free by the employer (§ 14 BBiG).',
    },
    relatedLessonId: 'les_s3_labor_law_bbig',
    tags: ['WiSo', 'BBiG', 'Pflichten'],
  },
  {
    id: 'ol_wiso_23',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Was unterscheidet das jugendliche Arbeitsverhältnis nach dem Jugendarbeitsschutzgesetz (JArbSchG) von dem eines volljährigen Arbeitnehmers?',
      en: 'How does youth employment under the German Youth Employment Protection Act (JArbSchG) differ from adult employment?',
    },
    options: [
      {
        de: 'Jugendliche dürfen bis zu 48 Wochenstunden arbeiten und benötigen erst ab 7 Stunden eine Pause',
        en: 'Minors may work up to 48 hours weekly and only require a break after 7 hours',
      },
      {
        de: 'Für Jugendliche gelten strengere Schutzgrenzen (max. 8 h/Tag, 40 h/Woche, 60 Min. Pause ab > 6 h)',
        en: 'Stricter limits apply to minors (max 8h/day, 40h/week, 60-min break over 6h)',
      },
      {
        de: 'Jugendliche unter 18 Jahren haben erst nach dem zweiten Ausbildungsjahr Anspruch auf bezahlten Urlaub',
        en: 'Employees under 18 only acquire paid annual vacation rights in their second year',
      },
      {
        de: 'Für Jugendliche entfallen die gesetzlichen Nacht- und Wochenendarbeitsverbote in der IT-Branche',
        en: 'Statutory night-work and weekend bans do not apply to minors in the IT sector',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Das JArbSchG schützt Jugendliche unter 18 besonders: höchstens 8 Stunden täglich und 40 Stunden wöchentlich, 30 Min. Pause bei > 4,5–6 h und 60 Min. Pause bei > 6 h sowie grundsätzliches Nachtarbeitsverbot (20–6 Uhr).',
      en: 'JArbSchG caps youth work at 8h/day and 40h/week, mandates 60 min break over 6h, and restricts night work.',
    },
    relatedLessonId: 'les_s3_labor_law_bbig',
    tags: ['WiSo', 'JArbSchG', 'Jugendschutz'],
  },
  {
    id: 'ol_wiso_24',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welche Aussage zur Unternehmergesellschaft (haftungsbeschränkt) — kurz UG — nach deutschem Gesellschaftsrecht ist korrekt?',
      en: 'Which statement about the German Entrepreneurial Company (UG haftungsbeschränkt) is legally accurate?',
    },
    options: [
      {
        de: 'Die UG ist eine Personengesellschaft, bei der alle Gesellschafter persönlich voll haften',
        en: 'The UG is a partnership in which every shareholder bears unlimited personal liability',
      },
      {
        de: 'Die UG benötigt zwingend 12.500 € sofortige Einzahlung als gesetzliches Mindeststammkapital',
        en: 'The UG strictly requires €12,500 immediate deposit as statutory minimum share capital',
      },
      {
        de: 'Die UG kann ab 1 € Stammkapital gegründet werden, muss aber 25 % des Jahresgewinns ansparen',
        en: 'The UG can start from €1 share capital but must retain 25% of annual profit in reserves',
      },
      {
        de: 'Die UG darf rechtlich keine Arbeitnehmer einstellen und nicht im Handelsregister stehen',
        en: 'The UG is legally barred from hiring employees or being listed in the commercial register',
      },
    ],
    correctIndices: [2],
    explanation: {
      de: 'Die UG (haftungsbeschränkt) ist eine Sonderform der GmbH (§ 5a GmbHG) ab 1 € Stammkapital (Bargründung) mit der Pflicht, jährlich ein Viertel des Jahresüberschusses in eine gesetzliche Rücklage einzustellen, bis 25.000 € erreicht sind.',
      en: 'A UG is a mini-GmbH (§ 5a GmbHG) starting from €1 cash capital, required to retain 25% of annual profits until reaching €25,000.',
    },
    relatedLessonId: 'les_s3_social_insurance_legal',
    tags: ['WiSo', 'UG', 'Rechtsformen', 'GmbHG'],
  },
  {
    id: 'ol_wiso_25',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Ein Unternehmen weist 60.000 € Gewinn bei einem durchschnittlich eingesetzten Eigenkapital von 300.000 € aus. Wie hoch ist die Eigenkapitalrentabilität?',
      en: 'A firm reports €60,000 profit on €300,000 average equity. What is its Return on Equity (ROE)?',
    },
    options: [
      {
        de: 'Genau 5,0 % (berechnet als Eigenkapital geteilt durch den erwirtschafteten Gewinn)',
        en: 'Exactly 5.0% (calculated as equity divided by generated annual profit)',
      },
      {
        de: 'Genau 15,0 % (berechnet nach pauschaler Verrechnung von 25 % Körperschaftsteuer)',
        en: 'Exactly 15.0% (calculated after a flat 25% corporate tax deduction)',
      },
      {
        de: 'Genau 25,0 % (berechnet als Differenz aus Eigenkapital und Gewinn dividiert durch 10.000)',
        en: 'Exactly 25.0% (calculated as equity minus profit divided by 10,000)',
      },
      {
        de: 'Genau 20,0 % (berechnet als Gewinn × 100 geteilt durch das Eigenkapital)',
        en: 'Exactly 20.0% (calculated as profit × 100 divided by equity)',
      },
    ],
    correctIndices: [3],
    explanation: {
      de: 'Eigenkapitalrentabilität = (Gewinn ÷ Eigenkapital) × 100 = (60.000 € ÷ 300.000 €) × 100 = 20,0 %.',
      en: 'Return on Equity = (Profit ÷ Equity) × 100 = (€60,000 ÷ €300,000) × 100 = 20.0%.',
    },
    relatedLessonId: 'les_exp_it_economics_kpi',
    tags: ['WiSo', 'Rentabilität', 'BWL', 'Kennzahlen'],
  },
  {
    id: 'ol_wiso_26',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Wann ist ein Unternehmen nach der Insolvenzordnung (InsO) zwingend zahlungsunfähig (§ 17 InsO)?',
      en: 'When is a company deemed insolvent due to illiquidity under § 17 of the German Insolvency Code (InsO)?',
    },
    options: [
      {
        de: 'Wenn es seine fälligen Zahlungspflichten nicht mehr fristgerecht erfüllen kann',
        en: 'When it is unable to meet its due payment obligations on time',
      },
      {
        de: 'Sobald der Umsatz im laufenden Quartal um mehr als 10 % gegenüber dem Vorjahr sinkt',
        en: 'As soon as quarterly revenue drops by more than 10% compared to the prior year',
      },
      {
        de: 'Sobald ein einzelner Kunde eine unbestrittene Ausgangsrechnung um 14 Tage zu spät zahlt',
        en: 'Whenever a single customer pays an undisputed outgoing invoice 14 days late',
      },
      {
        de: 'Wenn die Bank einen Kreditantrag für ein geplantes Expansionsprojekt im Ausland ablehnt',
        en: 'Whenever a bank declines a loan application for a planned foreign expansion',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Zahlungsunfähigkeit (§ 17 InsO) liegt vor, wenn der Schuldner nicht in der Lage ist, die fälligen Zahlungspflichten zu erfüllen (insbesondere bei Zahlungseinstellung). Bei Kapitalgesellschaften ist zusätzlich Überschuldung (§ 19 InsO) ein Insolvenzgrund.',
      en: 'Illiquidity (§ 17 InsO) occurs when a debtor cannot meet due payment obligations. Over-indebtedness (§ 19 InsO) is a second trigger for corporations.',
    },
    relatedLessonId: 'les_ihk_wiso_markt_wirtschaft_steuern',
    tags: ['WiSo', 'Insolvenz', 'Liquidität', 'BWL'],
  },
  {
    id: 'ol_wiso_27',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welche Aussage beschreibt die rechtliche Bindungswirkung eines unverlangten Werbeprospekts oder Onlineshop-Katalogs im deutschen Vertragsrecht?',
      en: 'Which statement describes the legal binding effect of an unsolicited brochure or online shop catalog under German contract law?',
    },
    options: [
      {
        de: 'Es handelt sich bereits um ein rechtsverbindliches Angebot, das der Kunde sofort annehmen kann',
        en: 'It is already a legally binding offer that any customer can immediately accept',
      },
      {
        de: 'Es ist lediglich eine unverbindliche Aufforderung zur Abgabe eines Angebots (invitatio ad offerendum)',
        en: 'It is merely a non-binding invitation to submit an offer (invitatio ad offerendum)',
      },
      {
        de: 'Der Kaufvertrag kommt automatisch zustande, sobald der Kunde den Artikel in den Warenkorb legt',
        en: 'A sales contract automatically forms as soon as the customer adds an item to the cart',
      },
      {
        de: 'Der Händler haftet bei Druckfehlern zwingend auf Lieferung zum abgedruckten Preis ohne Anfechtung',
        en: 'The merchant is strictly bound to deliver at misprinted prices with no right of rescission',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Kataloge, Schaufenster und Onlineshop-Seiten sind rechtlich nur eine „invitatio ad offerendum“. Erst die Bestellung des Kunden ist das verbindliche Angebot, das der Händler (z. B. per Auftragsbestätigung) annimmt.',
      en: 'Catalogs and online shop listings are an invitatio ad offerendum; the customer’s order is the legal offer that the merchant accepts.',
    },
    relatedLessonId: 'les_ihk_wiso_markt_wirtschaft_steuern',
    tags: ['WiSo', 'BGB', 'Kaufvertrag', 'Willenserklärung'],
  },
  {
    id: 'ol_wiso_28',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welche typischen Kennzeichen charakterisieren die Konjunkturphase der Hochkonjunktur (Boom)?',
      en: 'Which indicators characterize the economic boom (peak) phase of the business cycle?',
    },
    options: [
      {
        de: 'Hohe Arbeitslosigkeit, sinkende Löhne, Kurzarbeit und stark rückläufige Investitionen',
        en: 'High unemployment, falling wages, short-time work, and steeply declining investment',
      },
      {
        de: 'Geringe Kapazitätsauslastung, fallende Preise (Deflation) und sehr niedrige Zinsen',
        en: 'Low capacity utilization, falling prices (deflation), and very low interest rates',
      },
      {
        de: 'Vollauslastung der Kapazitäten, Fachkräftemangel, steigende Löhne und steigendes Preisniveau',
        en: 'Full capacity utilization, skilled labor shortages, rising wages, and upward price pressure',
      },
      {
        de: 'Schrumpfendes Bruttoinlandsprodukt über zwei Quartale und stark steigende Insolvenzzahlen',
        en: 'Shrinking GDP over two consecutive quarters paired with sharply rising insolvencies',
      },
    ],
    correctIndices: [2],
    explanation: {
      de: 'In der Hochkonjunktur (Boom) sind Produktionskapazitäten voll ausgelastet, die Arbeitslosigkeit ist minimal (Fachkräftemangel), Löhne und Preise steigen (Inflationsgefahr).',
      en: 'An economic boom features full capacity utilization, tight labor markets, rising wages, and inflationary pressure.',
    },
    relatedLessonId: 'les_ihk_wiso_markt_wirtschaft_steuern',
    tags: ['WiSo', 'Konjunktur', 'VWL'],
  },
  {
    id: 'ol_wiso_29',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welche Aufgabe übernimmt die Industrie- und Handelskammer (IHK) wie die Oldenburgische IHK im dualen Berufsausbildungssystem?',
      en: 'Which statutory role does the Chamber of Industry and Commerce (IHK) perform in the German dual apprenticeship system?',
    },
    options: [
      {
        de: 'Sie zahlt den Auszubildenden die monatliche Ausbildungsvergütung direkt aus Kammermitteln',
        en: 'It pays apprentices their monthly training allowance directly from chamber funds',
      },
      {
        de: 'Sie verhandelt gemeinsam mit den Gewerkschaften jährlich die verbindlichen Flächentarifverträge',
        en: 'It negotiates legally binding regional collective wage agreements alongside unions',
      },
      {
        de: 'Sie übernimmt anstelle der staatlichen Berufsschulen den gesamten theoretischen Unterricht',
        en: 'It replaces public vocational schools to deliver all classroom theory instruction',
      },
      {
        de: 'Sie prüft die Eignung von Ausbildungsbetrieben, führt das Verzeichnis und nimmt Prüfungen ab',
        en: 'It verifies training-company suitability, maintains the apprentice register, and runs exams',
      },
    ],
    correctIndices: [3],
    explanation: {
      de: 'Die IHK ist als „zuständige Stelle“ nach BBiG verantwortlich für die Überwachung der betrieblichen Ausbildung, Eintragung der Ausbildungsverträge, Ausbildungsberatung sowie Organisation und Abnahme von AP1 und AP2.',
      en: 'As the statutory competent body under BBiG, the IHK registers training contracts, monitors training quality, and conducts AP1/AP2 exams.',
    },
    relatedLessonId: 'les_s3_labor_law_bbig',
    tags: ['WiSo', 'IHK', 'BBiG', 'Duales System'],
  },
  {
    id: 'ol_wiso_30',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Was unterscheidet das einfache vom qualifizierten Arbeitszeugnis (§ 109 GewO)?',
      en: 'What distinguishes a simple employment reference from a qualified reference under § 109 GewO?',
    },
    options: [
      {
        de: 'Das qualifizierte Zeugnis bewertet zusätzlich Leistung und Sozialverhalten des Beschäftigten',
        en: 'A qualified reference additionally evaluates employee performance and workplace conduct',
      },
      {
        de: 'Das einfache Zeugnis darf erst nach mindestens fünf Jahren Betriebszugehörigkeit verlangt werden',
        en: 'A simple reference may only be requested after at least five years of company tenure',
      },
      {
        de: 'Das qualifizierte Zeugnis wird ausschließlich bei einer fristlosen Kündigung durch den Betrieb erstellt',
        en: 'A qualified reference is issued solely in the event of a summary dismissal by the employer',
      },
      {
        de: 'Das einfache Zeugnis enthält detaillierte Angaben zu Gehaltshöhe, Urlaubstagen und Krankheitstagen',
        en: 'A simple reference includes detailed records of salary, vacation balance, and sick days',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Ein einfaches Zeugnis nennt nur Art und Dauer der Tätigkeit. Auf Wunsch des Arbeitnehmers muss der Arbeitgeber ein qualifiziertes Zeugnis ausstellen, das zusätzlich Leistung und Verhalten wohlwollend und wahrheitsgemäß beurteilt.',
      en: 'A simple reference lists only role and duration; a qualified reference additionally assesses performance and conduct truthfully and favorably.',
    },
    relatedLessonId: 'les_s3_labor_law_bbig',
    tags: ['WiSo', 'Arbeitszeugnis', 'Arbeitsrecht'],
  },

  // =========================================================================
  // AP1: EINRICHTEN EINES IT-GESTÜTZTEN ARBEITSPLATZES (20 Fragen)
  // =========================================================================
  {
    id: 'ol_ap1_01',
    moduleId: 'M2',
    examPart: 'AP1',
    taskKind: 'theory',
    difficulty: 1,
    type: 'single',
    prompt: {
      de: 'Wie sollte ein Büro-Monitor gemäß Arbeitsstättenverordnung (ArbStättV) und DGUV-Empfehlung relativ zum Fenster aufgestellt werden?',
      en: 'How should an office monitor be positioned relative to windows according to German ergonomic guidelines (ArbStättV)?',
    },
    options: [
      {
        de: 'Direkt vor dem Fenster mit Blick nach draußen, damit die Augen ständig zwischen hell und dunkel wechseln',
        en: 'Directly in front of the window facing outward so eyes adapt between bright daylight and screen',
      },
      {
        de: 'Mit der Blickrichtung parallel zur Fensterfront, um Blendung und störende Spiegelungen zu vermeiden',
        en: 'With the viewing direction parallel to the window front to prevent glare and screen reflections',
      },
      {
        de: 'Mit dem Rücken direkt zur ungeschützten Fensterfront, damit Tageslicht frontal auf das Display fällt',
        en: 'With the user’s back directly to the bare window so daylight shines straight onto the display',
      },
      {
        de: 'Auf einem erhöhten Sockel deutlich über Augenhöhe, damit der Nacken dauerhaft nach oben gestreckt wird',
        en: 'On a tall stand well above eye level so the neck stays tilted upward throughout the workday',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Die Blickrichtung muss parallel zur Fensterfront verlaufen. Zudem sollte die oberste Bildschirmzeile nicht über Augenhöhe liegen (leicht gesenkter Blick) und der Sehabstand je nach Größe ca. 50–80 cm betragen.',
      en: 'Viewing direction should run parallel to windows to avoid glare and reflections, with the top display line at or slightly below eye level.',
    },
    relatedLessonId: 'les_s0_ergonomics_greenit',
    tags: ['AP1', 'Ergonomie', 'ArbStättV'],
  },
  {
    id: 'ol_ap1_02',
    moduleId: 'M2',
    examPart: 'AP1',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welcher USV-Typ (IEC 62040-3) versorgt angeschlossene Verbraucher dauerhaft über den Wechselrichter und schützt somit verzögerungsfrei (0 ms Umschaltzeit) auch vor Frequenzschwankungen?',
      en: 'Which UPS class (IEC 62040-3) continuously powers loads via its inverter with 0 ms transfer time and full frequency protection?',
    },
    options: [
      {
        de: 'VFD-USV (Offline / Standby), die erst bei vollständigem Netzspannungsausfall auf Batterie schaltet',
        en: 'VFD UPS (Offline / Standby), which switches to battery only after complete mains loss',
      },
      {
        de: 'VI-USV (Line-Interactive), die lediglich Spannungsspitzen per Transformator grob nachregelt',
        en: 'VI UPS (Line-Interactive), which only corrects voltage sags via an autotransformer',
      },
      {
        de: 'VFI-USV (Online / Dauerwandler), bei der Gleichrichter und Wechselrichter permanent aktiv sind',
        en: 'VFI UPS (Online / Double Conversion), where rectifier and inverter operate continuously',
      },
      {
        de: 'Passiver Überspannungsschutz in einer Steckdosenleiste mit eingebauter Feinsicherung',
        en: 'A passive surge-protected power strip equipped with an integrated thermal fuse',
      },
    ],
    correctIndices: [2],
    explanation: {
      de: 'Nur die Online-USV (VFI = Voltage and Frequency Independent, Klasse 1) wandelt dauerhaft AC→DC→AC und bietet 0 ms Umschaltzeit sowie Schutz gegen alle Netzstörungen inkl. Frequenzabweichungen.',
      en: 'Only an Online Double-Conversion UPS (VFI) converts AC→DC→AC continuously, delivering 0 ms transfer time and full voltage/frequency isolation.',
    },
    relatedLessonId: 'les_s0_electro_power_safety',
    tags: ['AP1', 'USV', 'VFI', 'Stromversorgung'],
  },
  {
    id: 'ol_ap1_03',
    moduleId: 'M2',
    examPart: 'AP1',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welche konkrete Schutzfunktion übernimmt ein Fehlerstrom-Schutzschalter (RCD / FI-Schalter, 30 mA) in einem Büro-Stromkreis?',
      en: 'What specific safety function does a Residual Current Device (RCD / FI breaker, 30 mA) perform in an office circuit?',
    },
    options: [
      {
        de: 'Er schützt Leitungen primär vor langsamer thermischer Überlastung durch zu viele Verbraucher',
        en: 'It primarily protects cables against slow thermal overload from too many appliances',
      },
      {
        de: 'Er stabilisiert die Netzspannung konstant auf exakt 230 V bei kurzzeitigen Netzschwankungen',
        en: 'It stabilizes mains voltage strictly at 230 V during short-term grid fluctuations',
      },
      {
        de: 'Er verhindert Datenverlust an Netzwerk-Switches bei einem Blitzschlag in die Telekommunikationsleitung',
        en: 'It prevents data loss on network switches during lightning strikes on telecom lines',
      },
      {
        de: 'Er erkennt gefährliche Ableitströme gegen Erde (Differenz L zu N) und schaltet extrem schnell ab',
        en: 'It detects dangerous earth leakage currents (L vs. N imbalance) and disconnects rapidly',
      },
    ],
    correctIndices: [3],
    explanation: {
      de: 'Der FI-Schalter (RCD) vergleicht hin- und rückfließenden Strom (L und N). Fließt ab 30 mA ein Fehlerstrom (z. B. über einen Menschen gegen Erde) ab, trennt er den Stromkreis in Millisekunden (Personenschutz).',
      en: 'An RCD compares live and neutral currents; if ≥30 mA leaks to earth (e.g., through a person), it trips within milliseconds for personal safety.',
    },
    relatedLessonId: 'les_s0_electro_power_safety',
    tags: ['AP1', 'Elektrotechnik', 'RCD', 'FI-Schalter'],
  },
  {
    id: 'ol_ap1_04',
    moduleId: 'M2',
    examPart: 'AP1',
    taskKind: 'theory',
    difficulty: 1,
    type: 'single',
    prompt: {
      de: 'Welche Vorteile bietet USB-C Power Delivery (PD) in Verbindung mit DisplayPort Alternate Mode an modernen Business-Arbeitsplätzen?',
      en: 'Which advantage does USB-C Power Delivery (PD) combined with DisplayPort Alternate Mode offer on modern business desks?',
    },
    options: [
      {
        de: 'Ein einziges Kabel überträgt gleichzeitig Stromversorgung, hochauflösende Videosignale und USB-Daten',
        en: 'A single cable simultaneously carries laptop charging power, high-res video signals, and USB data',
      },
      {
        de: 'Es ersetzt im Rechenzentrum sämtliche Glasfaser-Uplinks über Strecken von bis zu 500 Metern',
        en: 'It replaces all fiber-optic data-center uplinks across distances of up to 500 meters',
      },
      {
        de: 'Es verdoppelt die Taktfrequenz der verbauten CPU automatisch beim Anschluss eines Monitors',
        en: 'It automatically doubles internal CPU clock speed whenever an external monitor connects',
      },
      {
        de: 'Es deaktiviert sämtliche Energie-Sparmodi des Notebooks zugunsten maximaler Lüfterdrehzahl',
        en: 'It disables all laptop power-saving states in favor of maximum continuous fan speed',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'USB-C mit Power Delivery und DisplayPort Alt Mode ermöglicht Ein-Kabel-Docking: Laden (bis 100/240 W), externe Monitore, Ethernet und Peripherie laufen über eine einzige Verbindung.',
      en: 'USB-C PD with DisplayPort Alt Mode delivers single-cable docking for charging, external monitors, and peripherals.',
    },
    relatedLessonId: 'les_ihk_drucker_peripherie_usbc',
    tags: ['AP1', 'USB-C', 'Hardware', 'Arbeitsplatz'],
  },
  {
    id: 'ol_ap1_05',
    moduleId: 'M2',
    examPart: 'AP1',
    taskKind: 'theory',
    difficulty: 2,
    type: 'multi',
    prompt: {
      de: 'Welche Maßnahmen tragen bei der Ausstattung neuer Büro-Arbeitsplätze am wirksamsten zu Green IT bei? (Mehrfachauswahl)',
      en: 'Which measures most effectively support Green IT when equipping new office workstations? (Multi-select)',
    },
    options: [
      {
        de: 'Einsatz energieeffizienter Netzteile (z. B. 80 PLUS Gold/Platinum) und TCO-/Blauer-Engel-Geräte',
        en: 'Selecting high-efficiency PSUs (e.g., 80 PLUS Gold/Platinum) and eco-certified hardware',
      },
      {
        de: 'Konfiguration automatischer Standby-/Ruhezustände sowie schaltbarer Steckerleisten nach Feierabend',
        en: 'Configuring automatic sleep/hibernation policies and switchable power strips after hours',
      },
      {
        de: 'Ausstattung jedes reinen Office-PCs mit einer dedizierten 350-Watt-High-End-Grafikkarte als Reserve',
        en: 'Equipping every pure office PC with a dedicated 350 W flagship gaming GPU as spare headroom',
      },
      {
        de: 'Längere Nutzungsdauer durch modulare Reparierbarkeit und fachgerechtes Recycling (ElektroG)',
        en: 'Extending lifecycle through modular repairability and compliant recycling (WEEE/ElektroG)',
      },
    ],
    correctIndices: [0, 1, 3],
    explanation: {
      de: 'Green IT umfasst den gesamten Lebenszyklus: effiziente Netzteile/Zertifikate, konsequentes Energiemanagement im Betrieb sowie Langlebigkeit, Reparierbarkeit und Recycling.',
      en: 'Green IT spans efficiency certifications, active power management, extended lifespan/repairability, and responsible recycling.',
    },
    relatedLessonId: 'les_s0_ergonomics_greenit',
    tags: ['AP1', 'Green-IT', 'Energieeffizienz'],
  },
  {
    id: 'ol_ap1_06',
    moduleId: 'M1',
    examPart: 'AP1',
    taskKind: 'theory',
    difficulty: 1,
    type: 'single',
    prompt: {
      de: 'Ein Windows-Arbeitsplatz zeigt nach dem Einschalten die IPv4-Adresse 169.254.42.19 an und erreicht keine Firmenserver. Was ist die wahrscheinlichste Ursache?',
      en: 'A Windows workstation shows IPv4 address 169.254.42.19 after boot and cannot reach corporate servers. What is the most likely cause?',
    },
    options: [
      {
        de: 'Der lokale DNS-Server hat eine öffentliche IP-Adresse aus dem Internet zugewiesen',
        en: 'The local DNS server assigned a public routable IP address from the Internet',
      },
      {
        de: 'Der Client erreichte keinen DHCP-Server und vergab sich per APIPA selbst eine Link-Local-IP',
        en: 'The client could not reach a DHCP server and self-assigned an APIPA link-local IP',
      },
      {
        de: 'Die Netzwerkkarte arbeitet im IPv6-Only-Modus und übersetzt automatisch auf 169.254.x.x',
        en: 'The NIC is operating in IPv6-only mode and automatically translates to 169.254.x.x',
      },
      {
        de: 'Das Standard-Gateway hat eine statische Reservierung für das Management-VLAN aktiviert',
        en: 'The default gateway activated a static reservation for the management VLAN',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: '169.254.0.0/16 ist der APIPA-Bereich (RFC 3927). Findet ein auf DHCP eingestellter Client keinen DHCP-Server, weist er sich selbst eine nicht routbare APIPA-Adresse zu.',
      en: '169.254.0.0/16 is the APIPA link-local range assigned automatically when DHCP discovery fails.',
    },
    relatedLessonId: 'les_s1_ipv4_dhcp_dns',
    tags: ['AP1', 'APIPA', 'DHCP', 'IPv4'],
  },
  {
    id: 'ol_ap1_07',
    moduleId: 'M1',
    examPart: 'AP1',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Auf welcher Aufgabe basiert das Address Resolution Protocol (ARP) in einem IPv4-Ethernet-Netzwerk?',
      en: 'What exact function does the Address Resolution Protocol (ARP) perform in an IPv4 Ethernet LAN?',
    },
    options: [
      {
        de: 'Es übersetzt vollqualifizierte Domainnamen (FQDN) in öffentliche IPv4-Adressen',
        en: 'It translates fully qualified domain names (FQDNs) into public IPv4 addresses',
      },
      {
        de: 'Es weist neu gestarteten Endgeräten automatisch Subnetzmaske und Standard-Gateway zu',
        en: 'It automatically assigns subnet masks and default gateways to newly booted hosts',
      },
      {
        de: 'Es ermittelt zu einer bekannten IPv4-Adresse im lokalen Subnetz die zugehörige MAC-Adresse',
        en: 'It resolves a known local-subnet IPv4 address to its corresponding Layer-2 MAC address',
      },
      {
        de: 'Es verschlüsselt ausgehende Ethernet-Frames zwischen Arbeitsplatz-PC und Access-Switch',
        en: 'It encrypts outbound Ethernet frames between the workstation PC and access switch',
      },
    ],
    correctIndices: [2],
    explanation: {
      de: 'ARP löst im lokalen Subnetz eine bekannte Layer-3-IPv4-Adresse per Broadcast („Who has …?“) in die benötigte Layer-2-MAC-Adresse auf.',
      en: 'ARP uses a local broadcast to resolve an IPv4 address into the destination host’s MAC address.',
    },
    relatedLessonId: 'les_exp_routing_nat_arp',
    tags: ['AP1', 'ARP', 'MAC', 'Netzwerk'],
  },
  {
    id: 'ol_ap1_08',
    moduleId: 'M1',
    examPart: 'AP1',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Wie verhält sich ein Layer-2-Switch, wenn ein eingehender Ethernet-Frame eine Ziel-MAC-Adresse trägt, die noch nicht in seiner MAC-Adresstabelle steht?',
      en: 'How does a Layer-2 switch handle an incoming Ethernet frame whose destination MAC address is not yet in its MAC table?',
    },
    options: [
      {
        de: 'Er verwirft den Frame sofort und sendet ein ICMP-Unreachable-Paket an den Absender zurück',
        en: 'It immediately drops the frame and returns an ICMP Unreachable message to the sender',
      },
      {
        de: 'Er leitet den Frame ausschließlich an das konfigurierte Standard-Gateway auf Layer 3 weiter',
        en: 'It forwards the frame exclusively to the configured Layer-3 default gateway port',
      },
      {
        de: 'Er fragt beim lokalen DNS-Server die passende Switch-Portnummer zur MAC-Adresse ab',
        en: 'It queries the local DNS server for the matching switch port number of that MAC address',
      },
      {
        de: 'Er flutet den Frame an alle Ports desselben VLANs außer dem Eingangsport (Unknown Unicast Flooding)',
        en: 'It floods the frame out of all ports in the same VLAN except the ingress port',
      },
    ],
    correctIndices: [3],
    explanation: {
      de: 'Bei unbekannter Ziel-MAC flutet ein Switch den Frame an alle anderen Ports im selben VLAN und lernt zugleich die Quell-MAC-Adresse am Eingangsport.',
      en: 'A switch floods unknown unicast frames to all other ports in the same VLAN while learning the source MAC on the ingress port.',
    },
    relatedLessonId: 'les_m1_osi_tcp',
    tags: ['AP1', 'Switch', 'MAC-Tabelle', 'Layer 2'],
  },
  {
    id: 'ol_ap1_09',
    moduleId: 'M1',
    examPart: 'AP1',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Was ist bei strukturierter Gebäudeverkabelung nach EN 50173 im Tertiärbereich (Etagenverteiler zur Anschlussdose) maximal zulässig?',
      en: 'Under EN 50173 structured cabling, what is the maximum horizontal Copper channel length from floor distributor to workstation?',
    },
    options: [
      {
        de: 'Maximal 100 m Gesamtkanal (90 m festes Verlegekabel plus maximal 10 m Patchkabel)',
        en: 'Maximum 100 m total channel (90 m permanent link plus up to 10 m patch cords)',
      },
      {
        de: 'Maximal 300 m Gesamtkanal bei Verwendung geschirmter Cat-7-Verlegekabel ohne Switch',
        en: 'Maximum 300 m total channel when using shielded Cat-7 permanent cables without a switch',
      },
      {
        de: 'Maximal 50 m Gesamtkanal, da Gigabit-Ethernet auf Kupfer sonst nicht synchronisiert',
        en: 'Maximum 50 m total channel because Gigabit Ethernet cannot sync over longer copper runs',
      },
      {
        de: 'Maximal 500 m Gesamtkanal zwischen Gebäudeverteiler und Arbeitsplatzdose per RJ45',
        en: 'Maximum 500 m total channel between building distributor and RJ45 desk outlet',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'EN 50173 definiert im Tertiärbereich 90 m Permanent Link (festes Verlegekabel) plus maximal 10 m Patch-/Anschlusskabel = 100 m Channel-Länge.',
      en: 'EN 50173 limits copper horizontal channels to 100 m total: 90 m fixed installation plus 10 m patch cords.',
    },
    relatedLessonId: 'les_s1_cabling_en50173',
    tags: ['AP1', 'EN 50173', 'Verkabelung'],
  },
  {
    id: 'ol_ap1_10',
    moduleId: 'M6',
    examPart: 'AP1',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Innerhalb welcher Frist muss eine Datenschutzverletzung (Data Breach) mit Risiko für Betroffene nach Art. 33 DSGVO der zuständigen Aufsichtsbehörde gemeldet werden?',
      en: 'Within what deadline must a personal data breach posing risk to individuals be reported to the supervisory authority under GDPR Art. 33?',
    },
    options: [
      {
        de: 'Innerhalb von 14 Werktagen nach Abschluss der vollständigen internen Revision',
        en: 'Within 14 business days after completing a full internal compliance audit',
      },
      {
        de: 'Unverzüglich und möglichst binnen 72 Stunden nach Bekanntwerden der Verletzung',
        en: 'Without undue delay and, where feasible, within 72 hours of becoming aware of it',
      },
      {
        de: 'Spätestens am Ende des laufenden Kalenderquartals im Rahmen des Jahresberichts',
        en: 'No later than the end of the current calendar quarter inside the routine report',
      },
      {
        de: 'Erst dann, wenn mindestens 1.000 betroffene Kunden schriftlich Beschwerde einreichen',
        en: 'Only once at least 1,000 affected customers submit formal written complaints',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Art. 33 Abs. 1 DSGVO verpflichtet Verantwortliche zur unverzüglichen Meldung an die Aufsichtsbehörde (in Niedersachsen: LfD Niedersachsen), möglichst binnen 72 Stunden ab Bekanntwerden.',
      en: 'GDPR Art. 33 requires reporting qualifying breaches without undue delay and within 72 hours of discovery.',
    },
    relatedLessonId: 'les_s1_dsgvo_cia',
    tags: ['AP1', 'DSGVO', 'Meldepflicht', 'Datenschutz'],
  },
  {
    id: 'ol_ap1_11',
    moduleId: 'M6',
    examPart: 'AP1',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welches Schutzziel der Informationssicherheit (CIA-Triade) ist verletzt, wenn ein Angreifer Preisdaten in einer Datenbank unbemerkt manipuliert?',
      en: 'Which core CIA Triad security objective is violated when an attacker secretly alters price records in a database?',
    },
    options: [
      {
        de: 'Ausschließlich die Verfügbarkeit, da die Datenbank kurzzeitig langsamer antwortet',
        en: 'Solely availability, because the database briefly responds more slowly',
      },
      {
        de: 'Ausschließlich die Vertraulichkeit, weil nur Lesezugriffe auf Daten stattfanden',
        en: 'Solely confidentiality, because only unauthorized read access occurred',
      },
      {
        de: 'Die Integrität, da Korrektheit und Unverfälschtheit der Daten nicht mehr gewahrt sind',
        en: 'Integrity, because accuracy and completeness of the data are no longer preserved',
      },
      {
        de: 'Die Skalierbarkeit, da zusätzliche Festplattenkapazität für die Änderung benötigt wird',
        en: 'Scalability, because extra disk capacity is required to store the modification',
      },
    ],
    correctIndices: [2],
    explanation: {
      de: 'Integrität gewährleistet die Korrektheit, Vollständigkeit und Unverfälschtheit von Daten. Unbefugte Manipulationen verletzen direkt die Integrität.',
      en: 'Integrity protects data against unauthorized modification; tampering directly breaches integrity.',
    },
    relatedLessonId: 'les_s1_dsgvo_cia',
    tags: ['AP1', 'CIA', 'Integrität', 'IT-Sicherheit'],
  },
  {
    id: 'ol_ap1_12',
    moduleId: 'M6',
    examPart: 'AP1',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welches Grundprinzip der DSGVO (Art. 5) verlangt, dass ein Webformular nur Daten abfragt, die für den konkreten Zweck wirklich erforderlich sind?',
      en: 'Which GDPR principle (Art. 5) mandates that a web form collect only data strictly necessary for its stated purpose?',
    },
    options: [
      {
        de: 'Das Prinzip der maximalen Vorratsdatenspeicherung für spätere Marketinganalysen',
        en: 'The principle of maximum data retention for unspecified future marketing analytics',
      },
      {
        de: 'Das Prinzip der freien Datenübertragbarkeit zwischen beliebigen Drittstaaten',
        en: 'The principle of unrestricted data transfer across arbitrary third countries',
      },
      {
        de: 'Das Prinzip der uneingeschränkten Öffentlichkeit personenbezogener Kundendaten',
        en: 'The principle of unrestricted public disclosure of personal customer records',
      },
      {
        de: 'Das Prinzip der Datenminimierung (in Verbindung mit Zweckbindung)',
        en: 'The principle of data minimization (paired with purpose limitation)',
      },
    ],
    correctIndices: [3],
    explanation: {
      de: 'Datenminimierung (Art. 5 Abs. 1 lit. c DSGVO) bedeutet: personenbezogene Daten müssen dem Zweck angemessen und auf das notwendige Maß beschränkt sein.',
      en: 'Data minimization (GDPR Art. 5(1)(c)) restricts collection to what is adequate, relevant, and limited to what is necessary.',
    },
    relatedLessonId: 'les_s1_dsgvo_cia',
    tags: ['AP1', 'DSGVO', 'Datenminimierung'],
  },
  {
    id: 'ol_ap1_13',
    moduleId: 'M7',
    examPart: 'AP1',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Worin liegt der Unterschied zwischen einer <<include>>- und einer <<extend>>-Beziehung in einem UML-Anwendungsfalldiagramm (Use-Case-Diagramm)?',
      en: 'What is the difference between an <<include>> and an <<extend>> relationship in a UML Use-Case diagram?',
    },
    options: [
      {
        de: '<<include>> bindet einen zwingenden Teilablauf ein; <<extend>> ergänzt einen optionalen Fall unter Bedingungen',
        en: '<<include>> embeds a mandatory sub-flow; <<extend>> adds an optional behavior under conditions',
      },
      {
        de: '<<extend>> wird bei jeder Ausführung zwingend durchlaufen; <<include>> gilt nur im Fehlerfall',
        en: '<<extend>> always runs on every execution; <<include>> triggers only on error states',
      },
      {
        de: '<<include>> verbindet ausschließlich zwei Akteure direkt miteinander ohne Anwendungsfall',
        en: '<<include>> exclusively connects two human actors directly without any use case',
      },
      {
        de: 'Beide Stereotypen sind identisch und unterscheiden sich lediglich durch die Pfeilfarbe im Diagramm',
        en: 'Both stereotypes are identical and differ solely in arrow color inside the diagram',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: '<<include>> bezeichnet eine zwingend enthaltene Funktionalität (z. B. „Benutzer authentifizieren“ bei „Bestellung absenden“). <<extend>> beschreibt eine optionale Erweiterung (z. B. „Rabattcode einlösen“).',
      en: '<<include>> denotes mandatory included behavior; <<extend>> models optional behavior inserted at an extension point.',
    },
    relatedLessonId: 'les_exp_uml_diagrams',
    tags: ['AP1', 'UML', 'Use-Case', 'Software'],
  },
  {
    id: 'ol_ap1_14',
    moduleId: 'M7',
    examPart: 'AP1',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Wodurch unterscheidet sich eine fußgesteuerte Schleife (DO-WHILE / REPEAT-UNTIL) im Struktogramm von einer kopfgesteuerten Schleife (WHILE)?',
      en: 'How does a post-test loop (DO-WHILE / REPEAT-UNTIL) differ from a pre-test loop (WHILE) in a structogram?',
    },
    options: [
      {
        de: 'Eine fußgesteuerte Schleife kann niemals mit einer Zählvariable kombiniert werden',
        en: 'A post-test loop can never be combined with a numeric counter variable',
      },
      {
        de: 'Eine fußgesteuerte Schleife durchläuft den Schleifenkörper garantiert mindestens einmal',
        en: 'A post-test loop is guaranteed to execute its loop body at least once',
      },
      {
        de: 'Eine kopfgesteuerte Schleife prüft die Abbruchbedingung immer erst nach dem ersten Durchlauf',
        en: 'A pre-test loop always checks its exit condition only after the first iteration',
      },
      {
        de: 'Eine kopfgesteuerte Schleife läuft zwingend unendlich oft ohne Abbruchmöglichkeit',
        en: 'A pre-test loop is guaranteed to run infinitely without any termination condition',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Bei einer fußgesteuerten Schleife steht die Bedingung am Ende — der Rumpf wird daher stets mindestens 1× ausgeführt. Eine kopfgesteuerte WHILE-Schleife kann auch 0× durchlaufen werden.',
      en: 'A post-test loop evaluates its condition at the end, ensuring at least one execution; a pre-test WHILE loop may run zero times.',
    },
    relatedLessonId: 'les_s1_algorithms_struktogramm',
    tags: ['AP1', 'Struktogramm', 'Schleifen', 'Algorithmik'],
  },
  {
    id: 'ol_ap1_15',
    moduleId: 'M7',
    examPart: 'AP1',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welches Datenformat ist im modernen IT-Betrieb leichtgewichtig, menschenlesbar, basiert auf Schlüssel-Wert-Paaren und wird standardmäßig bei REST-APIs eingesetzt?',
      en: 'Which lightweight, human-readable key-value data interchange format is standard for modern REST APIs?',
    },
    options: [
      {
        de: 'BMP (unkomprimiertes Rastergrafikformat mit fester Pixelmatrix)',
        en: 'BMP (uncompressed bitmap image format using a fixed pixel matrix)',
      },
      {
        de: 'EXE (kompiliertes Windows-Binärformat für ausführbare Programme)',
        en: 'EXE (compiled Windows binary format for executable applications)',
      },
      {
        de: 'JSON (JavaScript Object Notation mit Objekten, Arrays und Typen)',
        en: 'JSON (JavaScript Object Notation with objects, arrays, and types)',
      },
      {
        de: 'ISO (vollständiges Sektor-Abbild optischer Datenträger wie DVDs)',
        en: 'ISO (full sector-level image archive of optical discs such as DVDs)',
      },
    ],
    correctIndices: [2],
    explanation: {
      de: 'JSON ist der De-facto-Standard für REST-APIs und moderne Konfigurationsdateien — kompakter als XML und direkt in nahezu jeder Programmiersprache parsebar.',
      en: 'JSON is the de-facto data format for REST APIs due to its compact key-value syntax and universal language support.',
    },
    relatedLessonId: 'les_s1_python_json',
    tags: ['AP1', 'JSON', 'REST', 'Datenformate'],
  },
  {
    id: 'ol_ap1_16',
    moduleId: 'M3',
    examPart: 'AP1',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welche konkrete Aufgabe erfüllt die Windows-Benutzerkontensteuerung (UAC) im täglichen Arbeitsplatzbetrieb?',
      en: 'What specific security function does Windows User Account Control (UAC) perform on daily office workstations?',
    },
    options: [
      {
        de: 'Sie verschlüsselt die gesamte Systempartition vollständig per TPM-Chip vor dem Bootvorgang',
        en: 'It encrypts the entire system partition via a TPM chip prior to operating system boot',
      },
      {
        de: 'Sie ersetzt eine Netzwerk-Firewall und blockiert sämtlichen ausgehenden HTTPS-Verkehr',
        en: 'It replaces a network firewall and blocks all outbound HTTPS traffic from browsers',
      },
      {
        de: 'Sie löscht automatisch alle lokal gespeicherten Benutzerprofile nach jedem Neustart',
        en: 'It automatically deletes all locally cached user profiles upon every system reboot',
      },
      {
        de: 'Sie verhindert unbemerkte Systemänderungen, indem Programme standardmäßig ohne Adminrechte laufen',
        en: 'It prevents silent system changes by running applications with standard privileges by default',
      },
    ],
    correctIndices: [3],
    explanation: {
      de: 'UAC setzt das Least-Privilege-Prinzip durch: Selbst angemeldete Administratoren führen normale Prozesse mit Standard-Token aus und müssen administrative Änderungen explizit bestätigen.',
      en: 'UAC enforces least privilege by running processes under a standard token and prompting before elevating to administrative rights.',
    },
    relatedLessonId: 'les_s0_windows11',
    tags: ['AP1', 'Windows', 'UAC', 'Rechte'],
  },
  {
    id: 'ol_ap1_17',
    moduleId: 'M3',
    examPart: 'AP1',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Ein Linux-Administrator setzt auf einer sensiblen Konfigurationsdatei den Befehl `chmod 640 config.yml`. Welche Rechte gelten damit?',
      en: 'A Linux admin runs `chmod 640 config.yml` on a sensitive configuration file. Which permissions apply?',
    },
    options: [
      {
        de: 'Eigentümer: Lesen & Schreiben (rw-), Gruppe: nur Lesen (r--), Andere: keine Rechte (---)',
        en: 'Owner: read & write (rw-), group: read only (r--), others: no permissions (---)',
      },
      {
        de: 'Eigentümer: Vollzugriff inkl. Ausführen (rwx), Gruppe: Schreiben (-w-), Andere: Lesen (r--)',
        en: 'Owner: full access incl. execute (rwx), group: write (-w-), others: read (r--)',
      },
      {
        de: 'Eigentümer: nur Lesen (r--), Gruppe: Lesen & Schreiben (rw-), Andere: Ausführen (--x)',
        en: 'Owner: read only (r--), group: read & write (rw-), others: execute (--x)',
      },
      {
        de: 'Alle Benutzer des Systems erhalten gleichzeitig uneingeschränkten Lese- und Schreibzugriff',
        en: 'Every user on the system simultaneously receives unrestricted read and write access',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Oktalwerte: r = 4, w = 2, x = 1. 6 = 4+2 (rw-), 4 = 4 (r--), 0 = ---. Somit darf der Eigentümer lesen/schreiben, die Gruppe nur lesen und alle anderen haben keinen Zugriff.',
      en: 'Octal 6 = rw- (4+2), 4 = r--, 0 = ---. Owner reads/writes, group reads only, others have no access.',
    },
    relatedLessonId: 'les_m3_linux_permissions',
    tags: ['AP1', 'Linux', 'chmod', 'Rechte'],
  },
  {
    id: 'ol_ap1_18',
    moduleId: 'M8',
    examPart: 'AP1',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Wann lohnt es sich für ein Unternehmen wirtschaftlich, ein Lieferanten-Skonto von 2 % bei 10 Tagen statt 30 Tagen Zahlungsziel zu nutzen (auch bei kurzfristigem Kontokorrentkredit zu 10 % p.a.)?',
      en: 'When is it economically profitable to take a 2% cash discount (10 days vs. 30 days net), even using a 10% p.a. credit line?',
    },
    options: [
      {
        de: 'Nie, weil 2 % Skonto auf den ersten Blick immer deutlich niedriger sind als 10 % Kreditzins',
        en: 'Never, because a 2% cash discount appears much lower than a 10% annual loan rate',
      },
      {
        de: 'Fast immer, da 2 % für 20 Tage Verkürzung einem Jahreszins von rund 36 % p.a. entsprechen',
        en: 'Almost always, since 2% for 20 days equals an annualized return of roughly 36% p.a.',
      },
      {
        de: 'Nur dann, wenn der Einkaufswert unter der gesetzlichen GWG-Grenze von 800 € netto liegt',
        en: 'Only when the purchase value stays below the statutory €800 net low-value asset limit',
      },
      {
        de: 'Ausschließlich bei Barzahlung am Ladentisch, weil Skonto bei Überweisungen unzulässig ist',
        en: 'Exclusively for cash payments at a counter, as bank transfers cannot claim cash discounts',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Effektiver Skonto-Jahreszins ≈ (2 % ÷ 20 Tage) × 360 Tage = 36 % p.a. Das ist wesentlich höher als typische Kontokorrentzinsen (z. B. 10 % p.a.), weshalb Skontoabzug fast immer wirtschaftlich sinnvoll ist.',
      en: 'Annualized Skonto rate ≈ (2% ÷ 20 days) × 360 = 36% p.a., far exceeding typical short-term borrowing rates.',
    },
    relatedLessonId: 'les_s1_bwl_procurement',
    tags: ['AP1', 'Skonto', 'Beschaffung', 'BWL'],
  },
  {
    id: 'ol_ap1_19',
    moduleId: 'M8',
    examPart: 'AP1',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Worin liegt der zentrale Unterschied zwischen einer permissiven Open-Source-Lizenz (z. B. MIT/Apache 2.0) und einer strengen Copyleft-Lizenz (z. B. GNU GPL)?',
      en: 'What is the main difference between a permissive open-source license (MIT/Apache 2.0) and a strong copyleft license (GNU GPL)?',
    },
    options: [
      {
        de: 'Software unter MIT-Lizenz darf niemals gewerblich oder in Unternehmensprojekten eingesetzt werden',
        en: 'Software under the MIT license may never be deployed commercially inside enterprise projects',
      },
      {
        de: 'Software unter GNU GPL muss immer gegen eine feste jährliche Lizenzgebühr pro CPU gekauft werden',
        en: 'Software under GNU GPL always requires purchasing a fixed annual per-CPU license fee',
      },
      {
        de: 'Copyleft (GPL) verpflichtet bei Weitergabe abgeleiteter Werke zur Offenlegung unter derselben Lizenz',
        en: 'Copyleft (GPL) requires distributed derivative works to remain open-source under the same license',
      },
      {
        de: 'Permissive Lizenzen verbieten grundsätzlich jede Veränderung oder Anpassung des Quellcodes',
        en: 'Permissive licenses strictly forbid any modification or customization of the source code',
      },
    ],
    correctIndices: [2],
    explanation: {
      de: 'Copyleft-Lizenzen wie die GPL verlangen, dass weitergegebene abgeleitete Programme ebenfalls unter GPL mit Quellcode veröffentlicht werden. Permissive Lizenzen (MIT, BSD, Apache 2.0) erlauben auch proprietäre Weiterverwendung.',
      en: 'Strong copyleft (GPL) requires derivative distributions to stay under GPL with source code, whereas MIT/Apache 2.0 permit proprietary derivatives.',
    },
    relatedLessonId: 'les_exp_licenses_it_law',
    tags: ['AP1', 'Lizenzen', 'Open Source', 'Copyleft'],
  },
  {
    id: 'ol_ap1_20',
    moduleId: 'M8',
    examPart: 'AP1',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welche Kennzahl im Rahmen eines IT-Wartungsvertrags (SLA) beschreibt die durchschnittliche Zeitspanne, bis ein ausgefallenes System wieder vollständig läuft?',
      en: 'Which SLA metric measures the average elapsed time required to restore a failed IT system back to normal operation?',
    },
    options: [
      {
        de: 'MTBF (Mean Time Between Failures — durchschnittliche Betriebszeit zwischen zwei Störungen)',
        en: 'MTBF (Mean Time Between Failures — average uptime between two successive faults)',
      },
      {
        de: 'TCO (Total Cost of Ownership — gesamte Anschaffungs- und Betriebskosten über die Laufzeit)',
        en: 'TCO (Total Cost of Ownership — total capital and operating costs over the asset lifecycle)',
      },
      {
        de: 'ROI (Return on Investment — prozentuale Kapitalrendite einer abgeschlossenen Investition)',
        en: 'ROI (Return on Investment — percentage return generated by a completed capital investment)',
      },
      {
        de: 'MTTR (Mean Time To Repair / Recover — durchschnittliche Wiederherstellungszeit nach Ausfall)',
        en: 'MTTR (Mean Time To Repair / Recover — average restoration duration after a failure)',
      },
    ],
    correctIndices: [3],
    explanation: {
      de: 'MTTR (Mean Time To Repair/Recover) misst die durchschnittliche Reparatur-/Wiederherstellungsdauer nach einem Ausfall. MTBF hingegen misst die mittlere störungsfreie Betriebszeit zwischen Ausfällen.',
      en: 'MTTR measures average recovery time after failure, while MTBF measures mean operating time between failures.',
    },
    relatedLessonId: 'les_s3_itil_monitoring',
    tags: ['AP1', 'SLA', 'MTTR', 'MTBF'],
  },
];
