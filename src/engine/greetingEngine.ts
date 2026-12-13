import type { Language } from '../types/core';

export interface GreetingContext {
  displayName: string;
  language: Language;
  hour?: number; // 0..23
  streakDays: number;
  totalAnswered: number;
  mistakeCount: number;
  variantIndex?: number;
}

export interface PersonalizedGreeting {
  headline: string;
  encouragement: string;
  badgeText: string;
}

export function sanitizeDisplayName(raw: string): string {
  return raw.replace(/\s+/g, ' ').trim().slice(0, 28);
}

export function getPersonalizedGreeting(ctx: GreetingContext): PersonalizedGreeting {
  const name = sanitizeDisplayName(ctx.displayName) || (ctx.language === 'de' ? 'Lernprofi' : 'Learner');
  const hour = ctx.hour ?? new Date().getHours();
  const variant = Math.abs(ctx.variantIndex ?? 0);

  if (ctx.language === 'de') {
    const timeGreetings: string[] =
      hour >= 5 && hour < 11
        ? [
            `Guten Morgen, ${name}!`,
            `Frischer Start in den Tag, ${name}!`,
            `Hey ${name}, schön, dass du heute lernst!`,
          ]
        : hour >= 11 && hour < 17
        ? [
            `Hallo ${name}, schön, dass du da bist!`,
            `Willkommen zurück, ${name}!`,
            `Hey ${name}, bereit für eine entspannte Runde?`,
          ]
        : hour >= 17 && hour < 22
        ? [
            `Guten Abend, ${name}!`,
            `Schön dich zu sehen, ${name}!`,
            `Feierabend-Fokus, ${name} — ganz in deinem Tempo.`,
          ]
        : [
            `Nachtschicht in der IT-33, ${name}?`,
            `Hallo ${name}, auch spät zählt jeder kleine Schritt!`,
            `Ruhige Nacht-Session, ${name} — mach's dir gemütlich.`,
          ];

    const encouragements: string[] = [
      'Kein Stress und keine Eile: Nimm dir pro Frage genau die Zeit, die du brauchst.',
      'Schon 5 ruhige Minuten am Tag festigen dein FISI-Wissen für AP1 & AP2 dauerhaft.',
      'Fehler sind hier dein bester Lernhelfer — der Fehler-Tresor hilft dir, sie entspannt zu knacken.',
      'Du musst nichts perfekt können: Jede beantwortete Frage bringt dir XP, Tech Credits (TC) und Sicherheit.',
      'Tipp: Wenn du mal unsicher bist, schau einfach kurz in die Formelsammlung oder die Anleitung.',
    ];

    if (ctx.streakDays >= 2) {
      encouragements.unshift(
        `Stark, ${name}! Du bist schon ${ctx.streakDays} Tage in Folge dabei — bleib ganz entspannt dran.`
      );
    }
    if (ctx.totalAnswered >= 10) {
      encouragements.push(
        `Du hast bereits ${ctx.totalAnswered} FISI-Fragen gemeistert, ${name}. Darauf kannst du stolz sein!`
      );
    }
    if (ctx.mistakeCount > 0) {
      encouragements.push(
        `Im Fehler-Tresor warten ${ctx.mistakeCount} Fragen — zweimal richtig beantworten und sie sind gemeistert.`
      );
    }

    const badgeText =
      ctx.totalAnswered === 0
        ? 'Dein Start in der IT-33'
        : ctx.streakDays >= 3
        ? `${ctx.streakDays} Tage Lernserie`
        : 'In deinem Tempo';

    return {
      headline: timeGreetings[variant % timeGreetings.length],
      encouragement: encouragements[variant % encouragements.length],
      badgeText,
    };
  }

  // English greetings
  const timeGreetingsEn: string[] =
    hour >= 5 && hour < 11
      ? [
          `Good morning, ${name}!`,
          `Great to see you this morning, ${name}!`,
          `Hey ${name}, ready for a calm start?`,
        ]
      : hour >= 11 && hour < 17
      ? [
          `Hello ${name}, great to have you here!`,
          `Welcome back, ${name}!`,
          `Hey ${name}, ready for a relaxed study session?`,
        ]
      : hour >= 17 && hour < 22
      ? [
          `Good evening, ${name}!`,
          `Nice to see you, ${name}!`,
          `Evening focus, ${name} — completely at your own pace.`,
        ]
      : [
          `Late-night IT-33 session, ${name}?`,
          `Hello ${name}, every calm step counts even late at night!`,
          `Quiet night focus, ${name} — take your time.`,
        ];

  const encouragementsEn: string[] = [
    'No rush and no pressure: take all the time you need to read and understand each question.',
    'Even 5 calm minutes a day steadily builds real confidence for IHK AP1 & AP2.',
    'Mistakes are welcome here — the Mistake Vault helps you turn tough topics into strengths.',
    'Every question earns XP and Tech Credits (TC) to build your own 24U server rack.',
    'Tip: Open the How It Works guide or Cheat Sheets anytime you want a calm refresher.',
  ];

  if (ctx.streakDays >= 2) {
    encouragementsEn.unshift(
      `Awesome consistency, ${name}! You're on a ${ctx.streakDays}-day streak — keep going at your own pace.`
    );
  }
  if (ctx.totalAnswered >= 10) {
    encouragementsEn.push(
      `You've already tackled ${ctx.totalAnswered} FISI questions, ${name}. Real progress!`
    );
  }
  if (ctx.mistakeCount > 0) {
    encouragementsEn.push(
      `${ctx.mistakeCount} questions are waiting in your Mistake Vault — answer them right twice to clear them.`
    );
  }

  const badgeTextEn =
    ctx.totalAnswered === 0
      ? 'Welcome to IT-33'
      : ctx.streakDays >= 3
      ? `${ctx.streakDays}-day streak`
      : 'At your own pace';

  return {
    headline: timeGreetingsEn[variant % timeGreetingsEn.length],
    encouragement: encouragementsEn[variant % encouragementsEn.length],
    badgeText: badgeTextEn,
  };
}
