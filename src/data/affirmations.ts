import type { LocalizedText } from '../types/core';

export type AffirmationCategory = 'confidence' | 'calm' | 'growth' | 'focus' | 'strength';

export interface AffirmationItem {
  id: string;
  category: AffirmationCategory;
  text: LocalizedText;
}

export const AFFIRMATION_CATEGORIES: {
  id: 'all' | AffirmationCategory;
  label: LocalizedText;
}[] = [
  { id: 'all', label: { de: 'Alle', en: 'All' } },
  { id: 'confidence', label: { de: 'Prüfungsvertrauen', en: 'Exam Confidence' } },
  { id: 'calm', label: { de: 'Ruhe & Zeit', en: 'Calm & Pacing' } },
  { id: 'growth', label: { de: 'Wachstum', en: 'Daily Growth' } },
  { id: 'focus', label: { de: 'Klarheit & Fokus', en: 'Clarity & Focus' } },
  { id: 'strength', label: { de: 'Innere Stärke', en: 'Inner Strength' } },
];

/**
 * 56 warm, meditative, grounding affirmations for IHK exam preparation & calm learning.
 * Includes the 5 signature core affirmations plus 51 complementary guru-style affirmations.
 */
export const AFFIRMATIONS: AffirmationItem[] = [
  // Core 5 requested affirmations
  {
    id: 'aff-01',
    category: 'confidence',
    text: {
      de: 'Ich schaffe die Prüfung.',
      en: 'I will pass this exam.',
    },
  },
  {
    id: 'aff-02',
    category: 'calm',
    text: {
      de: 'Ich nehme mir genug Zeit zum Lernen.',
      en: 'I give myself enough time to learn.',
    },
  },
  {
    id: 'aff-03',
    category: 'confidence',
    text: {
      de: 'Ich kann das.',
      en: 'I can do this.',
    },
  },
  {
    id: 'aff-04',
    category: 'growth',
    text: {
      de: 'Ich lerne jeden Tag etwas dazu.',
      en: 'I learn something new every single day.',
    },
  },
  {
    id: 'aff-05',
    category: 'growth',
    text: {
      de: 'Ich habe schon viel gelernt.',
      en: 'I have already learned so much.',
    },
  },

  // 51 additional meditative, warm guru affirmations
  {
    id: 'aff-06',
    category: 'calm',
    text: {
      de: 'Mit jedem ruhigen Atemzug wird mein Kopf klarer.',
      en: 'With every calm breath, my mind becomes clearer.',
    },
  },
  {
    id: 'aff-07',
    category: 'confidence',
    text: {
      de: 'Mein Wissen ist da und ich kann es ruhig abrufen.',
      en: 'My knowledge is within me, and I can recall it calmly.',
    },
  },
  {
    id: 'aff-08',
    category: 'calm',
    text: {
      de: 'Ich darf langsam lernen – langsam und stetig trägt am weitesten.',
      en: 'I am allowed to learn slowly — steady steps carry me the farthest.',
    },
  },
  {
    id: 'aff-09',
    category: 'growth',
    text: {
      de: 'Jeder Fehler zeigt mir freundlich den Weg zu tieferem Verständnis.',
      en: 'Every mistake gently shows me the path to deeper understanding.',
    },
  },
  {
    id: 'aff-10',
    category: 'strength',
    text: {
      de: 'Ich bin viel fähiger, als meine Zweifel mir manchmal einreden wollen.',
      en: 'I am far more capable than my doubts sometimes whisper.',
    },
  },
  {
    id: 'aff-11',
    category: 'focus',
    text: {
      de: 'In diesem Moment zählt nur der eine Schritt direkt vor mir.',
      en: 'In this moment, only the single step right in front of me matters.',
    },
  },
  {
    id: 'aff-12',
    category: 'calm',
    text: {
      de: 'Ich lasse Druck und Hektik mit dem Ausatmen los.',
      en: 'I release pressure and haste as I breathe out.',
    },
  },
  {
    id: 'aff-13',
    category: 'confidence',
    text: {
      de: 'Ich gehe gelassen, vorbereitet und aufrecht in meine Prüfung.',
      en: 'I walk into my exam calm, prepared, and grounded.',
    },
  },
  {
    id: 'aff-14',
    category: 'growth',
    text: {
      de: 'Auch kleine Lerneinheiten bauen ein starkes Fundament.',
      en: 'Even small study sessions build a strong foundation.',
    },
  },
  {
    id: 'aff-15',
    category: 'focus',
    text: {
      de: 'Komplexe Themen werden einfach, wenn ich sie Schritt für Schritt betrachte.',
      en: 'Complex topics become simple when I view them step by step.',
    },
  },
  {
    id: 'aff-16',
    category: 'strength',
    text: {
      de: 'Ich vertraue meinem Verstand und meiner Erfahrung.',
      en: 'I trust my mind and my experience.',
    },
  },
  {
    id: 'aff-17',
    category: 'calm',
    text: {
      de: 'Pausen sind kein Verlust – in der Stille verankert sich mein Wissen.',
      en: 'Rest is never wasted — in stillness, my knowledge takes root.',
    },
  },
  {
    id: 'aff-18',
    category: 'growth',
    text: {
      de: 'Ich vergleiche mich nur mit dem Menschen, der ich gestern war.',
      en: 'I compare myself only with the person I was yesterday.',
    },
  },
  {
    id: 'aff-19',
    category: 'confidence',
    text: {
      de: 'Ich muss nicht alles perfekt wissen, um richtig gut abzuschneiden.',
      en: 'I do not need perfection to perform really well.',
    },
  },
  {
    id: 'aff-20',
    category: 'focus',
    text: {
      de: 'Mein Geist ist wie ruhiges Wasser – klar, weit und aufnahmefähig.',
      en: 'My mind is like still water — clear, wide, and receptive.',
    },
  },
  {
    id: 'aff-21',
    category: 'strength',
    text: {
      de: 'Ich habe schon so viele Herausforderungen gemeistert – auch diese schaffe ich.',
      en: 'I have already overcome so many challenges — I will master this one too.',
    },
  },
  {
    id: 'aff-22',
    category: 'calm',
    text: {
      de: 'Ruhe ist meine größte Stärke, gerade wenn es wichtig wird.',
      en: 'Calmness is my greatest strength, especially when it matters most.',
    },
  },
  {
    id: 'aff-23',
    category: 'growth',
    text: {
      de: 'Mein Gehirn vernetzt heute wieder neue Zusammenhänge – ganz natürlich.',
      en: 'My brain naturally weaves new connections again today.',
    },
  },
  {
    id: 'aff-24',
    category: 'confidence',
    text: {
      de: 'In der Prüfung lese ich jede Aufgabe in Ruhe und finde den roten Faden.',
      en: 'In the exam, I read each question calmly and find the clear thread.',
    },
  },
  {
    id: 'aff-25',
    category: 'strength',
    text: {
      de: 'Ich bin geduldig und freundlich mit mir selbst.',
      en: 'I am patient and kind with myself.',
    },
  },
  {
    id: 'aff-26',
    category: 'focus',
    text: {
      de: 'Ich richte meine Aufmerksamkeit sanft auf das, was ich heute verstehen möchte.',
      en: 'I gently guide my attention to what I wish to understand today.',
    },
  },
  {
    id: 'aff-27',
    category: 'growth',
    text: {
      de: 'Was sich heute noch fremd anfühlt, wird mir bald ganz vertraut sein.',
      en: 'What feels unfamiliar today will soon feel completely natural.',
    },
  },
  {
    id: 'aff-28',
    category: 'calm',
    text: {
      de: 'Mein Atem ist jederzeit mein sicherer Anker.',
      en: 'My breath is always my steady anchor.',
    },
  },
  {
    id: 'aff-29',
    category: 'confidence',
    text: {
      de: 'Ich darf stolz sein auf meinen Fleiß und meine Ausdauer.',
      en: 'I am allowed to be proud of my effort and perseverance.',
    },
  },
  {
    id: 'aff-30',
    category: 'focus',
    text: {
      de: 'Ich erkenne Zusammenhänge immer schneller und sicherer.',
      en: 'I recognize patterns more quickly and confidently every day.',
    },
  },
  {
    id: 'aff-31',
    category: 'strength',
    text: {
      de: 'Aufregung bedeutet nur, dass mir mein Ziel wichtig ist – ich verwandle sie in Fokus.',
      en: 'Nerves simply mean my goal matters — I transform them into focus.',
    },
  },
  {
    id: 'aff-32',
    category: 'calm',
    text: {
      de: 'Ich atme Ruhe ein und lasse jede Anspannung aus meinen Schultern fließen.',
      en: 'I breathe in stillness and let all tension melt from my shoulders.',
    },
  },
  {
    id: 'aff-33',
    category: 'growth',
    text: {
      de: 'Jede gelesene Seite und jede geübte Aufgabe trägt mich weiter.',
      en: 'Every page read and every exercise practiced carries me forward.',
    },
  },
  {
    id: 'aff-34',
    category: 'confidence',
    text: {
      de: 'Ich bin bereit, mein Können ruhig und klar zu zeigen.',
      en: 'I am ready to show my skills calmly and clearly.',
    },
  },
  {
    id: 'aff-35',
    category: 'focus',
    text: {
      de: 'Wenn mein Kopf voll ist, halte ich kurz inne und schaffe Raum für Klarheit.',
      en: 'When my mind feels full, I pause gently and create space for clarity.',
    },
  },
  {
    id: 'aff-36',
    category: 'strength',
    text: {
      de: 'Rückschläge sind nur kurze Umwege – mein Weg führt dennoch sicher ans Ziel.',
      en: 'Setbacks are brief detours — my path still leads safely to my goal.',
    },
  },
  {
    id: 'aff-37',
    category: 'calm',
    text: {
      de: 'Ich muss heute nicht den ganzen Berg erklimmen – nur den nächsten ruhigen Schritt.',
      en: 'I do not need to climb the whole mountain today — only the next calm step.',
    },
  },
  {
    id: 'aff-38',
    category: 'growth',
    text: {
      de: 'Meine Neugier macht mich zu einer großartigen Fachkraft.',
      en: 'My curiosity shapes me into a skilled professional.',
    },
  },
  {
    id: 'aff-39',
    category: 'confidence',
    text: {
      de: 'Ich wachse in meine Rolle hinein – Tag für Tag, Aufgabe für Aufgabe.',
      en: 'I am growing into my role — day by day, task by task.',
    },
  },
  {
    id: 'aff-40',
    category: 'focus',
    text: {
      de: 'Ich höre genau hin, denke strukturiert und finde ruhige Lösungen.',
      en: 'I listen closely, think clearly, and find steady solutions.',
    },
  },
  {
    id: 'aff-41',
    category: 'strength',
    text: {
      de: 'Ich bleibe ruhig, auch wenn eine Frage auf den ersten Blick ungewohnt wirkt.',
      en: 'I remain calm even when a question looks unfamiliar at first glance.',
    },
  },
  {
    id: 'aff-42',
    category: 'calm',
    text: {
      de: 'Mein Tempo ist genau das richtige Tempo für mich.',
      en: 'My pace is the exact right pace for me.',
    },
  },
  {
    id: 'aff-43',
    category: 'growth',
    text: {
      de: 'Wiederholung ist kein Zeichen von Schwäche, sondern der Weg zur Meisterschaft.',
      en: 'Repetition is not a sign of weakness — it is the path to mastery.',
    },
  },
  {
    id: 'aff-44',
    category: 'confidence',
    text: {
      de: 'Ich habe das Potenzial, diese Prüfung mit einem guten Gefühl zu bestehen.',
      en: 'I have the potential to pass this exam feeling proud and grounded.',
    },
  },
  {
    id: 'aff-45',
    category: 'focus',
    text: {
      de: 'Meine Gedanken ordnen sich mühelos, wenn ich mir drei tiefe Atemzüge gönne.',
      en: 'My thoughts fall into place effortlessly after three deep breaths.',
    },
  },
  {
    id: 'aff-46',
    category: 'strength',
    text: {
      de: 'Ich gebe nicht auf, sondern atme durch und mache in Ruhe weiter.',
      en: 'I do not give up — I breathe deeply and continue in peace.',
    },
  },
  {
    id: 'aff-47',
    category: 'calm',
    text: {
      de: 'Es ist genug Zeit da. Alles fügt sich Schritt für Schritt zusammen.',
      en: 'There is enough time. Everything is coming together piece by piece.',
    },
  },
  {
    id: 'aff-48',
    category: 'growth',
    text: {
      de: 'Jedes Mal, wenn ich etwas nachschlage, wird mein Verständnis tiefer.',
      en: 'Every time I look something up, my understanding grows deeper.',
    },
  },
  {
    id: 'aff-49',
    category: 'confidence',
    text: {
      de: 'Ich vertraue darauf, dass sich meine Vorbereitung auszahlt.',
      en: 'I trust that my preparation will pay off.',
    },
  },
  {
    id: 'aff-50',
    category: 'focus',
    text: {
      de: 'Klarheit entsteht nicht durch Eile, sondern durch ruhige Präsenz.',
      en: 'Clarity does not come from rushing, but from calm presence.',
    },
  },
  {
    id: 'aff-51',
    category: 'strength',
    text: {
      de: 'Ich bin stark, lernfähig und bestens auf meinem Weg.',
      en: 'I am resilient, capable of learning, and well on my way.',
    },
  },
  {
    id: 'aff-52',
    category: 'calm',
    text: {
      de: 'Heute darf das Lernen leicht sein und sich gut anfühlen.',
      en: 'Today, learning is allowed to feel light and peaceful.',
    },
  },
  {
    id: 'aff-53',
    category: 'growth',
    text: {
      de: 'Ich feiere jeden noch so kleinen Fortschritt auf meinem Lernweg.',
      en: 'I celebrate every single step of progress along my learning journey.',
    },
  },
  {
    id: 'aff-54',
    category: 'confidence',
    text: {
      de: 'Am Prüfungstag bin ich ruhig, wach und ganz bei mir.',
      en: 'On exam day, I am calm, alert, and completely centered.',
    },
  },
  {
    id: 'aff-55',
    category: 'strength',
    text: {
      de: 'Ich verdiene Erfolg, Ruhe und Zuversicht.',
      en: 'I deserve success, peace of mind, and quiet confidence.',
    },
  },
  {
    id: 'aff-56',
    category: 'calm',
    text: {
      de: 'Ich bin angekommen. Ich atme. Ich vertraue meinem Weg.',
      en: 'I have arrived. I breathe. I trust my path.',
    },
  },
];
