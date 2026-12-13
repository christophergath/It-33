import { useCallback } from 'react';
import { useGameStore } from '../store/useGameStore';
import { translate, type TranslationKey } from './translations';
import type { LocalizedText } from '../types/core';

export function useTranslation() {
  const { state } = useGameStore();
  const language = state.settings.language;

  const t = useCallback(
    (key: TranslationKey): string => translate(language, key),
    [language]
  );

  const l = useCallback(
    (text: LocalizedText): string => text[language] ?? text.en,
    [language]
  );

  return { t, l, language };
}
