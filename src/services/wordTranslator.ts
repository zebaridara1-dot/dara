import { KurdishDialect, StoryVocabularyItem } from '../types/vocab';
import { INITIAL_VOCABULARY } from '../data/initialVocab';
import { EXTRA_LEXICON } from '../data/extraLexicon';
import { getWordMeaning } from '../data/dialects';

export interface WordTranslationResult {
  word: string;
  baseWord?: string;
  meaning: string;
  phonetic?: string;
  isContextFallback?: boolean;
}

export interface TextToken {
  text: string;
  isWord: boolean;
}

interface LexiconEntry {
  word: string;
  phonetic?: string;
  ku: string;
  so: string;
  km: string;
}

let cachedLexiconMap: Map<string, LexiconEntry> | null = null;

function getLexiconMap(): Map<string, LexiconEntry> {
  if (cachedLexiconMap) return cachedLexiconMap;

  const map = new Map<string, LexiconEntry>();

  // 1. Seed extra lexicon first (vocab entries override with IPA phonetic when both exist)
  for (const [key, triple] of Object.entries(EXTRA_LEXICON)) {
    const norm = key.trim().toLowerCase();
    map.set(norm, {
      word: norm,
      ku: triple[0],
      so: triple[1],
      km: triple[2],
    });
  }

  // 2. Index all 3,000 curated CEFR words (preserving phonetic IPA)
  for (const item of INITIAL_VOCABULARY) {
    const norm = item.word.trim().toLowerCase();
    map.set(norm, {
      word: item.word,
      phonetic: item.phonetic,
      ku: item.meaningKu,
      so: item.meaningSo || item.meaningKu,
      km: item.meaningKm || item.meaningKu,
    });

    // Also index hyphenated/multi-word phrases by first or full form safely
    if (norm.includes(' ')) {
      const clean = norm.replace(/\s+/g, ' ');
      if (!map.has(clean)) {
        map.set(clean, {
          word: item.word,
          phonetic: item.phonetic,
          ku: item.meaningKu,
          so: item.meaningSo || item.meaningKu,
          km: item.meaningKm || item.meaningKu,
        });
      }
    }
  }

  cachedLexiconMap = map;
  return map;
}

const IRREGULAR_TO_BASE: Record<string, string> = {
  // Verbs
  was: 'be',
  were: 'be',
  been: 'be',
  am: 'be',
  is: 'be',
  are: 'be',
  had: 'have',
  has: 'have',
  did: 'do',
  does: 'do',
  done: 'do',
  goes: 'go',
  went: 'go',
  gone: 'go',
  came: 'come',
  saw: 'see',
  seen: 'see',
  took: 'take',
  taken: 'take',
  gave: 'give',
  given: 'give',
  made: 'make',
  said: 'say',
  told: 'tell',
  knew: 'know',
  known: 'know',
  thought: 'think',
  got: 'get',
  gotten: 'get',
  found: 'find',
  felt: 'feel',
  left: 'leave',
  kept: 'keep',
  held: 'hold',
  brought: 'bring',
  bought: 'buy',
  caught: 'catch',
  taught: 'teach',
  fought: 'fight',
  sought: 'seek',
  wrote: 'write',
  written: 'write',
  spoke: 'speak',
  spoken: 'speak',
  broke: 'break',
  broken: 'break',
  chose: 'choose',
  chosen: 'choose',
  woke: 'wake',
  woken: 'wake',
  wove: 'weave',
  woven: 'weave',
  wore: 'wear',
  worn: 'wear',
  tore: 'tear',
  torn: 'tear',
  bore: 'bear',
  born: 'bear',
  borne: 'bear',
  swore: 'swear',
  sworn: 'swear',
  steal: 'steal',
  stole: 'steal',
  stolen: 'steal',
  froze: 'freeze',
  frozen: 'freeze',
  drove: 'drive',
  driven: 'drive',
  rode: 'ride',
  ridden: 'ride',
  rose: 'rise',
  risen: 'rise',
  bit: 'bite',
  bitten: 'bite',
  hid: 'hide',
  hidden: 'hide',
  ate: 'eat',
  eaten: 'eat',
  fell: 'fall',
  fallen: 'fall',
  forgave: 'forgive',
  forgiven: 'forgive',
  shook: 'shake',
  shaken: 'shake',
  grew: 'grow',
  grown: 'grow',
  threw: 'throw',
  thrown: 'throw',
  flew: 'fly',
  flown: 'fly',
  drew: 'draw',
  drawn: 'draw',
  blew: 'blow',
  blown: 'blow',
  ran: 'run',
  drank: 'drink',
  drunk: 'drink',
  sang: 'sing',
  sung: 'sing',
  rang: 'ring',
  rung: 'ring',
  sank: 'sink',
  sunk: 'sink',
  swam: 'swim',
  swum: 'swim',
  began: 'begin',
  begun: 'begin',
  built: 'build',
  sent: 'send',
  spent: 'spend',
  lent: 'lend',
  bent: 'bend',
  met: 'meet',
  fed: 'feed',
  led: 'lead',
  bred: 'breed',
  sped: 'speed',
  hung: 'hang',
  dug: 'dig',
  won: 'win',
  struck: 'strike',
  stuck: 'stick',
  stung: 'sting',
  swung: 'swing',
  slept: 'sleep',
  swept: 'sweep',
  wept: 'weep',
  paid: 'pay',
  laid: 'lay',
  sold: 'sell',
  bound: 'bind',
  wound: 'wind',
  stood: 'stand',
  understood: 'understand',
  shot: 'shoot',
  lit: 'light',
  sat: 'sit',
  lost: 'lose',
  heard: 'hear',
  // Nouns & Adjectives
  children: 'child',
  men: 'man',
  women: 'woman',
  people: 'person',
  teeth: 'tooth',
  feet: 'foot',
  mice: 'mouse',
  geese: 'goose',
  better: 'good',
  best: 'good',
  worse: 'bad',
  worst: 'bad',
  less: 'little',
  least: 'little',
  elder: 'old',
  eldest: 'old',
  further: 'far',
  farther: 'far',
  // Adverbial / irregular spelling helpers
  truly: 'true',
  duly: 'due',
  wholly: 'whole',
};

function formatMeaning(entry: LexiconEntry, dialect: KurdishDialect): string {
  if (dialect === 'sorani') return entry.so;
  if (dialect === 'kurmanji') return entry.km;
  return entry.ku;
}

function normalizeToken(raw: string): string {
  return raw
    .trim()
    .replace(/[’‘`]/g, "'")
    .replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, '')
    .toLowerCase();
}

function lookupStemCandidate(
  candidate: string,
  map: Map<string, LexiconEntry>
): LexiconEntry | null {
  if (!candidate || candidate.length < 2) return null;
  return map.get(candidate) || null;
}

function findByMorphology(
  clean: string,
  map: Map<string, LexiconEntry>
): { entry: LexiconEntry; baseWord: string } | null {
  // Check irregular map first
  const irregularBase = IRREGULAR_TO_BASE[clean];
  if (irregularBase) {
    const entry = map.get(irregularBase);
    if (entry) return { entry, baseWord: entry.word };
  }

  // Strip common contractions/possessives
  const contractionStrips = ["'s", "s'", "'re", "'ve", "'ll", "'d", "'m"];
  for (const c of contractionStrips) {
    if (clean.endsWith(c) && clean.length > c.length + 1) {
      const stem = clean.slice(0, -c.length);
      const exact = lookupStemCandidate(stem, map);
      if (exact) return { entry: exact, baseWord: exact.word };
    }
  }

  // Suffix rules ordered carefully from specific to general
  const suffixes = [
    'ies',
    'ied',
    'ves',
    'ing',
    'ers',
    'ors',
    'est',
    'ily',
    'ely',
    'ly',
    'es',
    'ed',
    'er',
    'or',
    's',
    'd',
    'ation',
    'tion',
    'sion',
    'ment',
    'ness',
    'able',
    'ible',
    'ical',
    'al',
    'ic',
    'ive',
    'ous',
    'ful',
    'less',
    'ity',
    'ty',
    'ist',
    'ian',
    'en',
    'y',
  ];

  for (const suf of suffixes) {
    if (!clean.endsWith(suf) || clean.length <= suf.length + 2) continue;
    const base = clean.slice(0, -suf.length);

    // Direct stem
    const direct = lookupStemCandidate(base, map);
    if (direct) return { entry: direct, baseWord: direct.word };

    // -ies / -ied / -ily -> -y
    if (suf === 'ies' || suf === 'ied' || suf === 'ily' || suf === 'ier' || suf === 'iest') {
      const yStem = lookupStemCandidate(base + 'y', map);
      if (yStem) return { entry: yStem, baseWord: yStem.word };
    }

    // -ves -> -f / -fe
    if (suf === 'ves') {
      const fStem = lookupStemCandidate(base + 'f', map) || lookupStemCandidate(base + 'fe', map);
      if (fStem) return { entry: fStem, baseWord: fStem.word };
    }

    // Silent -e restoration (e.g., making -> make, danced -> dance, safety -> safe, icy -> ice)
    if (
      suf === 'ing' ||
      suf === 'ed' ||
      suf === 'er' ||
      suf === 'ers' ||
      suf === 'est' ||
      suf === 'able' ||
      suf === 'ible' ||
      suf === 'ation' ||
      suf === 'ity' ||
      suf === 'y' ||
      suf === 'ic' ||
      suf === 'al' ||
      suf === 'ly'
    ) {
      const eStem = lookupStemCandidate(base + 'e', map);
      if (eStem) return { entry: eStem, baseWord: eStem.word };
    }

    // -ly on -le adjectives (simply -> simple, comfortably -> comfortable)
    if (suf === 'ly') {
      const leStem = lookupStemCandidate(base + 'le', map);
      if (leStem) return { entry: leStem, baseWord: leStem.word };
      if (base.endsWith('i')) {
        const yFromI = lookupStemCandidate(base.slice(0, -1) + 'y', map);
        if (yFromI) return { entry: yFromI, baseWord: yFromI.word };
      }
      if (base.endsWith('al')) {
        const noAl = lookupStemCandidate(base.slice(0, -2), map);
        if (noAl) return { entry: noAl, baseWord: noAl.word };
      }
    }

    // Double consonant reduction (running -> run, stopped -> stop, biggest -> big)
    if (
      (suf === 'ing' || suf === 'ed' || suf === 'er' || suf === 'ers' || suf === 'est' || suf === 'y') &&
      base.length > 2 &&
      base[base.length - 1] === base[base.length - 2]
    ) {
      const single = lookupStemCandidate(base.slice(0, -1), map);
      if (single) return { entry: single, baseWord: single.word };
    }

    // -ers / -ors -> -e (writers -> write, creators -> create)
    if (suf === 'ers' || suf === 'ors') {
      const verb = lookupStemCandidate(base, map) || lookupStemCandidate(base + 'e', map);
      if (verb) return { entry: verb, baseWord: verb.word };
    }

    // -tion / -ation -> -te / -t
    if (suf === 'tion' || suf === 'ation') {
      const teStem =
        lookupStemCandidate(base + 'te', map) || lookupStemCandidate(base + 't', map);
      if (teStem) return { entry: teStem, baseWord: teStem.word };
    }
  }

  // Common prefixes (un-, re-, dis-, non-, over-, under-, mis-, pre-, out-)
  const prefixes = ['un', 're', 'dis', 'non', 'over', 'under', 'mis', 'pre', 'out', 'in', 'im'];
  for (const pre of prefixes) {
    if (clean.startsWith(pre) && clean.length > pre.length + 3) {
      const rest = clean.slice(pre.length);
      const exactRest = lookupStemCandidate(rest, map);
      if (exactRest) {
        return { entry: exactRest, baseWord: exactRest.word };
      }
    }
  }

  return null;
}

const ENGLISH_TOKEN_REGEX = /([A-Za-z]+(?:[’'][A-Za-z]+)?(?:-[A-Za-z]+)*)/g;

export function tokenizeEnglishText(text: string): TextToken[] {
  if (!text) return [];
  const tokens: TextToken[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  ENGLISH_TOKEN_REGEX.lastIndex = 0;
  while ((match = ENGLISH_TOKEN_REGEX.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ text: text.slice(lastIndex, match.index), isWord: false });
    }
    tokens.push({ text: match[0], isWord: true });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    tokens.push({ text: text.slice(lastIndex), isWord: false });
  }

  return tokens;
}

export function translateClickedWord(
  rawWord: string,
  dialect: KurdishDialect,
  extraCandidates?: StoryVocabularyItem[],
  contextTranslation?: string
): WordTranslationResult {
  const displayWord = rawWord.trim().replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, '') || rawWord;
  const clean = normalizeToken(rawWord);

  // 1. Prioritize story/local glossary items when supplied
  if (extraCandidates && extraCandidates.length > 0) {
    for (const item of extraCandidates) {
      if (item.word.trim().toLowerCase() === clean) {
        const meaning =
          dialect === 'sorani'
            ? item.meaningSo
            : dialect === 'kurmanji'
              ? item.meaningKm
              : item.meaningKu;
        return {
          word: displayWord,
          phonetic: item.phonetic,
          meaning,
        };
      }
    }
  }

  const map = getLexiconMap();

  // 2. Exact match in full 5,200+ entry offline dictionary
  const exact = map.get(clean);
  if (exact) {
    return {
      word: displayWord,
      phonetic: exact.phonetic,
      meaning: formatMeaning(exact, dialect),
    };
  }

  // 3. Compound hyphenated words (e.g. "well-known", "solar-powered")
  if (clean.includes('-')) {
    const subParts = clean.split('-').filter(Boolean);
    if (subParts.length > 1) {
      const translatedParts: string[] = [];
      for (const sub of subParts) {
        const subExact = map.get(sub);
        if (subExact) {
          translatedParts.push(formatMeaning(subExact, dialect).split('،')[0].trim());
        } else {
          const subMorph = findByMorphology(sub, map);
          if (subMorph) {
            translatedParts.push(formatMeaning(subMorph.entry, dialect).split('،')[0].trim());
          }
        }
      }
      if (translatedParts.length > 0) {
        return {
          word: displayWord,
          meaning: translatedParts.join(' · '),
        };
      }
    }
  }

  // 4. Irregular & morphological stemmer
  const morph = findByMorphology(clean, map);
  if (morph) {
    return {
      word: displayWord,
      baseWord:
        morph.baseWord.toLowerCase() !== clean ? morph.baseWord : undefined,
      phonetic: morph.entry.phonetic,
      meaning: formatMeaning(morph.entry, dialect),
    };
  }

  // 5. Try sub-candidates from local story vocabulary by prefix match
  if (extraCandidates && extraCandidates.length > 0) {
    const matchCandidate = extraCandidates.find(
      (c) =>
        clean.startsWith(c.word.toLowerCase().slice(0, Math.max(4, c.word.length - 1))) ||
        c.word.toLowerCase().startsWith(clean)
    );
    if (matchCandidate) {
      const meaning =
        dialect === 'sorani'
          ? matchCandidate.meaningSo
          : dialect === 'kurmanji'
            ? matchCandidate.meaningKm
            : matchCandidate.meaningKu;
      return {
        word: displayWord,
        baseWord: matchCandidate.word,
        phonetic: matchCandidate.phonetic,
        meaning,
      };
    }
  }

  // 6. Fallback to sentence context cue if an unknown proper noun/rare form appears
  if (contextTranslation && contextTranslation.trim().length > 0) {
    return {
      word: displayWord,
      meaning: contextTranslation,
      isContextFallback: true,
    };
  }

  return {
    word: displayWord,
    meaning:
      dialect === 'sorani'
        ? getWordMeaning({ meaningKu: displayWord, meaningSo: displayWord } as never, dialect)
        : displayWord,
    isContextFallback: true,
  };
}
