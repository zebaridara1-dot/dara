import { VocabularyWord, CEFRLevel } from '../types/vocab';
import { INITIAL_VOCABULARY } from '../data/initialVocab';

const CUSTOM_WORDS_KEY = 'kurdish_english_vocab_custom_v1';
const BOOKMARKS_KEY = 'kurdish_english_vocab_bookmarks_v11';
const MASTERED_KEY = 'kurdish_english_vocab_mastered_v11';

const LEGACY_VAULT_PREFIX = 'kurdish_english_vocab_vault_';
const LEGACY_MASTERED_KEYS = [
  'kurdish_english_vocab_mastered_v10',
  'kurdish_english_vocab_mastered_v9',
  'kurdish_english_vocab_mastered_v8',
  'kurdish_english_vocab_mastered_v7',
  'kurdish_english_vocab_mastered_v6',
  'kurdish_english_vocab_mastered_v5',
  'kurdish_english_vocab_mastered_v4',
  'kurdish_english_vocab_mastered_v3',
];
const LEGACY_BOOKMARKS_KEYS = [
  'kurdish_english_vocab_bookmarks_v10',
  'kurdish_english_vocab_bookmarks_v9',
  'kurdish_english_vocab_bookmarks_v8',
  'kurdish_english_vocab_bookmarks_v7',
  'kurdish_english_vocab_bookmarks_v6',
  'kurdish_english_vocab_bookmarks_v5',
  'kurdish_english_vocab_bookmarks_v4',
  'kurdish_english_vocab_bookmarks_v3',
];

const INITIAL_WORD_SET = new Set(
  INITIAL_VOCABULARY.map((w) => w.word.trim().toLowerCase())
);

function isUserCreatedId(id: string): boolean {
  return (
    id.startsWith('manual-') ||
    id.startsWith('imported-') ||
    /^[a-z]\d-\d{10,}-\d+$/.test(id)
  );
}

function cleanupLegacyVaultStorage(): VocabularyWord[] {
  const rescuedCustomWords: VocabularyWord[] = [];
  const seen = new Set(INITIAL_WORD_SET);

  try {
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(LEGACY_VAULT_PREFIX)) {
        keysToRemove.push(key);
      }
    }

    if (keysToRemove.length > 0 && !localStorage.getItem(CUSTOM_WORDS_KEY)) {
      for (const key of keysToRemove) {
        try {
          const raw = localStorage.getItem(key);
          if (!raw) continue;
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            for (const item of parsed) {
              if (
                item &&
                typeof item.id === 'string' &&
                typeof item.word === 'string' &&
                isUserCreatedId(item.id)
              ) {
                const norm = item.word.trim().toLowerCase();
                if (!seen.has(norm)) {
                  seen.add(norm);
                  rescuedCustomWords.push(item);
                }
              }
            }
          }
        } catch {
          // Ignore malformed legacy entry
        }
      }
    }

    for (const key of keysToRemove) {
      localStorage.removeItem(key);
    }

    if (rescuedCustomWords.length > 0) {
      localStorage.setItem(CUSTOM_WORDS_KEY, JSON.stringify(rescuedCustomWords));
    }
  } catch {
    // Ignore storage cleanup errors
  }

  return rescuedCustomWords;
}

export function loadAllVocabulary(): VocabularyWord[] {
  try {
    const rescued = cleanupLegacyVaultStorage();
    const rawCustom = localStorage.getItem(CUSTOM_WORDS_KEY);
    const customWords: VocabularyWord[] = rawCustom ? JSON.parse(rawCustom) : rescued;

    if (!Array.isArray(customWords) || customWords.length === 0) {
      return INITIAL_VOCABULARY;
    }

    const filteredCustom = customWords.filter(
      (w) => w && typeof w.word === 'string' && !INITIAL_WORD_SET.has(w.word.trim().toLowerCase())
    );
    return [...INITIAL_VOCABULARY, ...filteredCustom];
  } catch (err) {
    console.error('Failed to load vocabulary from storage:', err);
    return INITIAL_VOCABULARY;
  }
}

export function saveAllVocabulary(words: VocabularyWord[]): void {
  try {
    cleanupLegacyVaultStorage();
    const customWords = words.filter(
      (w) => w && typeof w.word === 'string' && !INITIAL_WORD_SET.has(w.word.trim().toLowerCase())
    );
    if (customWords.length === 0) {
      localStorage.removeItem(CUSTOM_WORDS_KEY);
    } else {
      localStorage.setItem(CUSTOM_WORDS_KEY, JSON.stringify(customWords));
    }
  } catch (err) {
    console.error('Failed to save vocabulary to storage:', err);
  }
}

export function loadMasteredIds(): Set<string> {
  try {
    let raw = localStorage.getItem(MASTERED_KEY);
    if (!raw) {
      for (const oldKey of LEGACY_MASTERED_KEYS) {
        const legacyVal = localStorage.getItem(oldKey);
        if (legacyVal) {
          raw = legacyVal;
          break;
        }
      }
      for (const oldKey of LEGACY_MASTERED_KEYS) {
        localStorage.removeItem(oldKey);
      }
      if (raw) {
        localStorage.setItem(MASTERED_KEY, raw);
      }
    } else {
      for (const oldKey of LEGACY_MASTERED_KEYS) {
        localStorage.removeItem(oldKey);
      }
    }
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

export function saveMasteredIds(ids: Set<string>): void {
  try {
    localStorage.setItem(MASTERED_KEY, JSON.stringify(Array.from(ids)));
  } catch (err) {
    console.error('Failed to save mastered status:', err);
  }
}

export function loadBookmarkedIds(): Set<string> {
  try {
    let raw = localStorage.getItem(BOOKMARKS_KEY);
    if (!raw) {
      for (const oldKey of LEGACY_BOOKMARKS_KEYS) {
        const legacyVal = localStorage.getItem(oldKey);
        if (legacyVal) {
          raw = legacyVal;
          break;
        }
      }
      for (const oldKey of LEGACY_BOOKMARKS_KEYS) {
        localStorage.removeItem(oldKey);
      }
      if (raw) {
        localStorage.setItem(BOOKMARKS_KEY, raw);
      }
    } else {
      for (const oldKey of LEGACY_BOOKMARKS_KEYS) {
        localStorage.removeItem(oldKey);
      }
    }
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

export function saveBookmarkedIds(ids: Set<string>): void {
  try {
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(Array.from(ids)));
  } catch (err) {
    console.error('Failed to save bookmarks:', err);
  }
}

export function exportVocabularyJSON(words: VocabularyWord[]): void {
  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(words, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute('href', dataStr);
  downloadAnchor.setAttribute('download', `english-kurdish-5000-words-${new Date().toISOString().slice(0, 10)}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

export function calculateLevelStats(words: VocabularyWord[], masteredIds: Set<string>) {
  const levels: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const stats: Record<CEFRLevel, { total: number; mastered: number }> = {
    A1: { total: 0, mastered: 0 },
    A2: { total: 0, mastered: 0 },
    B1: { total: 0, mastered: 0 },
    B2: { total: 0, mastered: 0 },
    C1: { total: 0, mastered: 0 },
    C2: { total: 0, mastered: 0 },
  };

  for (const word of words) {
    if (stats[word.level]) {
      stats[word.level].total += 1;
      if (masteredIds.has(word.id)) {
        stats[word.level].mastered += 1;
      }
    }
  }

  return stats;
}
