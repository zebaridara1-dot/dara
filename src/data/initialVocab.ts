import { VocabularyWord } from '../types/vocab';
import { a1Vocabulary } from './vocab/a1';
import { a2Vocabulary } from './vocab/a2';
import { b1Vocabulary } from './vocab/b1';
import { b2Vocabulary } from './vocab/b2';
import { c1Vocabulary } from './vocab/c1';
import { c2Vocabulary } from './vocab/c2';

// Complete assembly of all modular CEFR vocabulary words with unique example sentences
export const INITIAL_VOCABULARY: VocabularyWord[] = [
  ...a1Vocabulary,
  ...a2Vocabulary,
  ...b1Vocabulary,
  ...b2Vocabulary,
  ...c1Vocabulary,
  ...c2Vocabulary,
];
