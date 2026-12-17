import { KurdishDialect, LearningStory, StoryChapter, StoryParagraph, StoryVocabularyItem } from '../types/vocab';
import { a1Story } from './stories/a1Story';
import { a2Story } from './stories/a2Story';
import { b1Story } from './stories/b1Story';
import { b2Story } from './stories/b2Story';
import { c1Story } from './stories/c1Story';
import { c2Story } from './stories/c2Story';

export const STORIES: LearningStory[] = [
  a1Story,
  a2Story,
  b1Story,
  b2Story,
  c1Story,
  c2Story,
];

export function getStoryTitle(story: LearningStory, dialect: KurdishDialect): string {
  if (dialect === 'sorani') return story.titleSo || story.titleKu;
  if (dialect === 'kurmanji') return story.titleKm || story.titleKu;
  return story.titleKu;
}

export function getStorySummary(story: LearningStory, dialect: KurdishDialect): string {
  if (dialect === 'sorani') return story.summarySo || story.summaryKu;
  if (dialect === 'kurmanji') return story.summaryKm || story.summaryKu;
  return story.summaryKu;
}

export function getStoryMoral(story: LearningStory, dialect: KurdishDialect): string {
  if (dialect === 'sorani') return story.moralSo || story.moralKu;
  if (dialect === 'kurmanji') return story.moralKm || story.moralKu;
  return story.moralKu;
}

export function getChapterTitle(chapter: StoryChapter, dialect: KurdishDialect): string {
  if (dialect === 'sorani') return chapter.titleSo || chapter.titleKu;
  if (dialect === 'kurmanji') return chapter.titleKm || chapter.titleKu;
  return chapter.titleKu;
}

export function getParagraphTranslation(paragraph: StoryParagraph, dialect: KurdishDialect): string {
  if (dialect === 'sorani') return paragraph.so || paragraph.ku;
  if (dialect === 'kurmanji') return paragraph.km || paragraph.ku;
  return paragraph.ku;
}

export function getStoryWordMeaning(item: StoryVocabularyItem, dialect: KurdishDialect): string {
  if (dialect === 'sorani') return item.meaningSo || item.meaningKu;
  if (dialect === 'kurmanji') return item.meaningKm || item.meaningKu;
  return item.meaningKu;
}
