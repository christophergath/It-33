import type { Flashcard, ModuleId, Question } from '../types/curriculum';
import { QUESTIONS_M1_NETWORK } from './questions_m1_network';
import { QUESTIONS_M2_HARDWARE } from './questions_m2_hardware';
import { QUESTIONS_M3_SERVER } from './questions_m3_server';
import { QUESTIONS_M4_CLOUD } from './questions_m4_cloud';
import { QUESTIONS_M5_STORAGE } from './questions_m5_storage';
import { QUESTIONS_M6_SECURITY } from './questions_m6_security';
import { QUESTIONS_M7_DB_CODE } from './questions_m7_db_code';
import { QUESTIONS_M8_WISO } from './questions_m8_wiso';
import { QUESTIONS_AO2020_EXPANSION } from './questions_ao2020_expansion';
import { QUESTIONS_FISI_PRO_EXPANSION } from './questions_fisi_pro_expansion';
import { QUESTIONS_WEB_OS_EXPANSION } from './questions_web_os_expansion';
import { QUESTIONS_IHK_MASTERY_50 } from './questions_ihk_mastery_50';
import { QUESTIONS_IHK_OLDENBURG_WISO_AP1 } from './questions_ihk_oldenburg_wiso_ap1';
import { QUESTIONS_IHK_OLDENBURG_AP2 } from './questions_ihk_oldenburg_ap2';
import { FLASHCARDS_NETWORK_DECKS } from './flashcards_network_decks';
import { FLASHCARDS_SYSTEM_DECKS } from './flashcards_system_decks';

export const ALL_QUESTIONS: Question[] = [
  ...QUESTIONS_M1_NETWORK,
  ...QUESTIONS_M2_HARDWARE,
  ...QUESTIONS_M3_SERVER,
  ...QUESTIONS_M4_CLOUD,
  ...QUESTIONS_M5_STORAGE,
  ...QUESTIONS_M6_SECURITY,
  ...QUESTIONS_M7_DB_CODE,
  ...QUESTIONS_M8_WISO,
  ...QUESTIONS_AO2020_EXPANSION,
  ...QUESTIONS_FISI_PRO_EXPANSION,
  ...QUESTIONS_WEB_OS_EXPANSION,
  ...QUESTIONS_IHK_MASTERY_50,
  ...QUESTIONS_IHK_OLDENBURG_WISO_AP1,
  ...QUESTIONS_IHK_OLDENBURG_AP2,
];

export function getQuestionsByModule(moduleId: ModuleId): Question[] {
  return ALL_QUESTIONS.filter((q) => q.moduleId === moduleId);
}

export function getQuestionById(id: string): Question | undefined {
  return ALL_QUESTIONS.find((q) => q.id === id);
}

export const CORE_FLASHCARDS: Flashcard[] = [
  ...FLASHCARDS_NETWORK_DECKS,
  ...FLASHCARDS_SYSTEM_DECKS,
];
