export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type KurdishDialect = 'badini' | 'sorani' | 'kurmanji';

export interface ExampleSentence {
  id: string;
  en: string;
  ku: string;
  so?: string;
  km?: string;
}

export interface VocabularyWord {
  id: string;
  word: string;
  phonetic: string;
  partOfSpeech: 'noun' | 'verb' | 'adjective' | 'adverb' | 'preposition' | 'conjunction' | 'phrase';
  meaningKu: string;
  meaningSo?: string;
  meaningKm?: string;
  level: CEFRLevel;
  category: string;
  sentences: ExampleSentence[];
  mastered?: boolean;
  bookmarked?: boolean;
}

export interface LevelInfo {
  code: CEFRLevel;
  titleEn?: string;
  nameEn?: string;
  nameKu: string;
  description?: string;
  descriptionKu?: string;
  gradient?: string;
  badgeColor?: string;
  color?: string;
  bgLight?: string;
  targetCount?: number;
}

export interface StoryVocabularyItem {
  word: string;
  phonetic: string;
  meaningKu: string;
  meaningSo: string;
  meaningKm: string;
}

export interface StoryParagraph {
  id: string;
  en: string;
  ku: string;
  so: string;
  km: string;
}

export interface StoryChapter {
  id: string;
  number: number;
  titleEn: string;
  titleKu: string;
  titleSo: string;
  titleKm: string;
  image?: string;
  paragraphs: StoryParagraph[];
}

export interface LearningStory {
  id: string;
  level: CEFRLevel;
  titleEn: string;
  titleKu: string;
  titleSo: string;
  titleKm: string;
  summaryEn: string;
  summaryKu: string;
  summarySo: string;
  summaryKm: string;
  readingMinutes: number;
  coverImage: string;
  moralEn: string;
  moralKu: string;
  moralSo: string;
  moralKm: string;
  keyWords: StoryVocabularyItem[];
  chapters: StoryChapter[];
}
