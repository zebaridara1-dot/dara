import { CEFRLevel, ExampleSentence, KurdishDialect, VocabularyWord } from '../types/vocab';

export interface DialectUI {
  code: KurdishDialect;
  labelEn: string;
  nativeLabel: string;
  dir: 'rtl' | 'ltr';
  htmlLang: string;
  brandTitle: string;
  heroTitle: string;
  wordsLabel: string;
  sentencesLabel: string;
  ukVoice: string;
  usVoice: string;
  masteredWordsCountLabel: string;
  searchPlaceholder: string;
  clearSearch: string;
  filterAll: string;
  filterBookmarked: string;
  filterMastered: string;
  allLevelsTitle: string;
  allLevelsName: string;
  noWordsMatch: string;
  noWordsInLevel: string;
  showingWord: string;
  ofWords: string;
  wordsUnit: string;
  slowAudio: string;
  normalAudio: string;
  sentencesBadge: string;
  pageLabel: string;
  ofLabel: string;
  prevPage: string;
  nextPage: string;
  meaningLabel: string;
  markMastered: string;
  unmarkMastered: string;
  bookmarkAdd: string;
  bookmarkRemove: string;
  closeLabel: string;
  listenWord: string;
  listenSentence: string;
  menuLabel: string;
  menuTitle: string;
  menuChooseHeading: string;
  menuChooseSub: string;
  menuActive: string;
  menuHere: string;
  menuGoTo: string;
  menuCloseBtn: string;
  menuFooterHintPrefix: string;
  menuFooterHintKey: string;
  menuFooterHintSuffix: string;
  dialectSectionTitle: string;
  loadingSwitchingTo: string;
  loadingSub: string;
  flashcardLabel: string;
  flashcardFlipFront: string;
  flashcardFlipBack: string;
  flashcardFrontHint: string;
  flashcardMeaningTitle: string;
  flashcardMastered: string;
  flashcardNotMastered: string;
  flashcardPrev: string;
  flashcardNext: string;
  flashcardLearnedBtn: string;
  quizMinWords: string;
  quizQuestionLabel: string;
  quizScoreLabel: string;
  quizPrompt: string;
  quizContextLabel: string;
  quizNextQ: string;
  quizSeeResult: string;
  quizResultTitle: string;
  quizResultSub: string;
  quizSuccessRate: string;
  quizRestart: string;
  nav: {
    vocab: { title: string; subtitleEn: string; description: string; badge: string };
    stories: { title: string; subtitleEn: string; description: string; badge: string };
    flashcards: { title: string; subtitleEn: string; description: string; badge: string };
    quiz: { title: string; subtitleEn: string; description: string; badge: string };
  };
  partsOfSpeech: Record<string, string>;
  themeToggleLight: string;
  themeToggleDark: string;
  pwaOfflineNotice: string;
  storiesHeaderTitle: string;
  storiesHeaderSub: string;
  storiesChaptersUnit: string;
  storiesParagraphsUnit: string;
  storiesMinutesUnit: string;
  storiesReadBtn: string;
  storiesBackBtn: string;
  storiesListenFull: string;
  storiesStopAudio: string;
  storiesListenParagraph: string;
  storiesAllChapters: string;
  storiesChapterPrefix: string;
  storiesShowTranslation: string;
  storiesHideTranslation: string;
  storiesKeyVocabTitle: string;
  storiesMoralTitle: string;
  storiesMarkCompleted: string;
  storiesCompletedBadge: string;
  storiesNextStory: string;
  storiesListenChapter: string;
  storiesPrevChapter: string;
  storiesNextChapter: string;
  tapAnyWordHint: string;
  wordBaseLabel: string;
  wordContextFallbackLabel: string;
}

export const DIALECT_OPTIONS: {
  id: KurdishDialect;
  titleEn: string;
  nativeName: string;
  pairLabel: string;
}[] = [
  {
    id: 'badini',
    titleEn: 'Badini',
    nativeName: 'بادینی',
    pairLabel: 'English ↔ بادینی',
  },
  {
    id: 'sorani',
    titleEn: 'Sorani',
    nativeName: 'سۆرانی',
    pairLabel: 'English ↔ سۆرانی',
  },
  {
    id: 'kurmanji',
    titleEn: 'Kurmanji',
    nativeName: 'Kurmancî',
    pairLabel: 'English ↔ Kurmancî',
  },
];

export const DIALECT_UI: Record<KurdishDialect, DialectUI> = {
  badini: {
    code: 'badini',
    labelEn: 'Badini',
    nativeLabel: 'بادینی',
    dir: 'rtl',
    htmlLang: 'ku',
    brandTitle: 'ئینگلیزی ب بادینی',
    heroTitle: 'گەنجینەیا ئینگلیزی ب شێوەزارێ بادینی',
    wordsLabel: 'پەیڤ',
    sentencesLabel: 'ڕستە',
    ukVoice: 'دەنگێ بریتانی (UK)',
    usVoice: 'دەنگێ ئەمریکی (US)',
    masteredWordsCountLabel: 'پەیڤێن فێربووی',
    searchPlaceholder: 'لێگەڕیان ب ئینگلیزی یان بادینی...',
    clearSearch: 'پاقژکرنا لێگەڕیانێ',
    filterAll: 'هەمی',
    filterBookmarked: 'نیشان',
    filterMastered: 'فێربووی',
    allLevelsTitle: 'All Levels',
    allLevelsName: 'هەمی ئاست',
    noWordsMatch: 'چ پەیڤ دگەل لێگەڕیان یان فلتەرێن تە نینن.',
    noWordsInLevel: 'چ پەیڤ د ڤی ئاستی دا نینن. هیڤیە ئاستەکێ دی هەلبژێرە.',
    showingWord: 'ژ',
    ofWords: 'ژ',
    wordsUnit: 'پەیڤان',
    slowAudio: 'هێدی',
    normalAudio: 'ئاسایی',
    sentencesBadge: '٣ ڕستە',
    pageLabel: 'لاپەڕا',
    ofLabel: 'ژ',
    prevPage: 'لاپەڕا بەرێ',
    nextPage: 'لاپەڕا پاشتر',
    meaningLabel: 'واتا ب بادینی',
    markMastered: 'نیشانکرن وەک فێربووی',
    unmarkMastered: 'نیشانکرن وەک نەفێربووی',
    bookmarkAdd: 'نیشانکرن',
    bookmarkRemove: 'لادان ژ نیشانکریان',
    closeLabel: 'گرتن',
    listenWord: 'گوهدان ب دەنگێ پەیڤێ',
    listenSentence: 'گوهدان ب ڕستەیێ',
    menuLabel: 'مینیۆیا سەرەکی',
    menuTitle: 'مینیۆیا سەرەکی',
    menuChooseHeading: 'بەشێن فێربوونێ هەلبژێرە',
    menuChooseSub: 'ئێک ژ ڤان بەشان یان شێوەزاران کلیک بکە',
    menuActive: 'چالاکە',
    menuHere: 'نۆکە ل ڤێرێ یی',
    menuGoTo: 'چوون بۆ بەشی',
    menuCloseBtn: 'داخستن',
    menuFooterHintPrefix: 'بۆ داخستنا پەردێ کلیک ل دوگمەیا «داخستن» یان',
    menuFooterHintKey: 'ESC',
    menuFooterHintSuffix: 'بکە',
    dialectSectionTitle: 'زمان / شێوەزار هەلبژێرە',
    loadingSwitchingTo: 'گۆڕین بۆ بادینی...',
    loadingSub: 'هەمی پەیڤ و ڕستە ب بادینی دهێنە ئامادەکرن',
    flashcardLabel: 'کارت:',
    flashcardFlipFront: 'کلیک بکە بۆ زڤڕاندنێ',
    flashcardFlipBack: 'زڤڕین بۆ پەیڤێ',
    flashcardFrontHint: 'بۆ دیتنا واتایا بادینی و ٣ ڕستان ل سەر کارتێ کلیک بکە',
    flashcardMeaningTitle: 'واتا ب بادینی',
    flashcardMastered: 'فێربوویە',
    flashcardNotMastered: 'هێشتا نەهاتیە فێربوون',
    flashcardPrev: 'بەرێ',
    flashcardNext: 'پاشتر',
    flashcardLearnedBtn: 'فێربووم',
    quizMinWords: 'بۆ دەستپێکرنا تاقیکردنێ، پێدڤیە ب لایەنێ کێم ٤ پەیڤ د ڤی ئاستی دا هەبن.',
    quizQuestionLabel: 'پرسیار:',
    quizScoreLabel: 'نمرە:',
    quizPrompt: 'واتایا دروستا ڤێ پەیڤێ ب بادینی هەلبژێرە:',
    quizContextLabel: 'نموونە:',
    quizNextQ: 'پرسیارا پاشتر',
    quizSeeResult: 'دیتنا ئەنجامی',
    quizResultTitle: 'ئەنجامێ تاقیکرنێ',
    quizResultSub: 'تە تاقیکرنا پەیڤان ب دووماهی ئینا.',
    quizSuccessRate: 'ڕێژەیا سەرکەفتنێ:',
    quizRestart: 'دووبارە دەستپێبکە',
    nav: {
      vocab: {
        title: 'فەرهەنگ و ڕستە',
        subtitleEn: 'Vocabulary & Sentences',
        description: '٣,٠٠٠ پەیڤ و ٩,٠٠٠ ڕستێن کورت ب دەنگ و وەرگێڕانا بادینی',
        badge: 'A1 – C2 • هەمی ئاست',
      },
      stories: {
        title: 'چیرۆکێن وێنەدار',
        subtitleEn: 'Illustrated Stories',
        description: '٦ چیرۆکێن درێژ و پڕ مفایێن وێنەدار بۆ هەر ئاستەکی (A1 – C2)',
        badge: 'A1 – C2 • ٦ چیرۆک',
      },
      flashcards: {
        title: 'فلشکارت',
        subtitleEn: '3D Flashcards',
        description: 'فێربوونا پەیڤان ب کارتێن ٣D و خویندنا بریتانی و ئەمریکی',
        badge: 'ڕاهێنانا ب لەز',
      },
      quiz: {
        title: 'تاقیکردن',
        subtitleEn: 'Interactive Quiz',
        description: 'تاقیکرنا زانیاریێن خۆ ل هەر ئاستەکی دا بۆ زانینا ئاستێ خۆ',
        badge: 'سەرکەفتن و خال',
      },
    },
    partsOfSpeech: {
      noun: 'ناڤ',
      verb: 'کردار',
      adjective: 'ئاڤەڵناڤ',
      adverb: 'ئاڤەڵکردار',
      preposition: 'ئامراز',
      conjunction: 'گرێدەر',
      phrase: 'دەستەواژە',
    },
    themeToggleLight: 'گۆڕین بۆ سپی و شین',
    themeToggleDark: 'گۆڕین بۆ شین و موورێ تاری',
    pwaOfflineNotice: 'بێ ئینتەرنێت — هەمی پەیڤ ب شێوەیێ ئۆفلاین کاردکەن',
    storiesHeaderTitle: 'چیرۆکێن وێنەدار بۆ فێربوونێ',
    storiesHeaderSub: 'هەر ئاستەکی چیرۆکەکا درێژ و سەرنجڕاکێش ب دەنگ و وەرگێڕانا هەردوو زمانان هەیە',
    storiesChaptersUnit: 'بەش',
    storiesParagraphsUnit: 'پاراگراف',
    storiesMinutesUnit: 'خۆلەک',
    storiesReadBtn: 'خواندنا چیرۆکێ',
    storiesBackBtn: 'زڤڕین بۆ چیرۆکان',
    storiesListenFull: 'گوهدانا هەمی چیرۆکێ',
    storiesStopAudio: 'ڕاوەستاندنا دەنگی',
    storiesListenParagraph: 'گوهدان ب ڤێ بڕگەیێ',
    storiesAllChapters: 'هەمی بەش',
    storiesChapterPrefix: 'بەشێ',
    storiesShowTranslation: 'نیشاندانا وەرگێڕانێ',
    storiesHideTranslation: 'ڤەشارتنا وەرگێڕانێ',
    storiesKeyVocabTitle: 'پەیڤێن گرنگ یێن چیرۆکێ',
    storiesMoralTitle: 'وانە و پەیاما چیرۆکێ',
    storiesMarkCompleted: 'تەمام بوو',
    storiesCompletedBadge: 'هاتە خواندن',
    storiesNextStory: 'چیرۆکا ئاستێ پاشتر',
    storiesListenChapter: 'گوهدانا ڤی بەشی',
    storiesPrevChapter: 'بەشێ بەرێ',
    storiesNextChapter: 'بەشێ پاشتر',
    tapAnyWordHint: 'ل سەر هەر پەیڤەکێ کلیک بکە بۆ وەرگێڕانا دەملدەست',
    wordBaseLabel: 'بنەڕەت:',
    wordContextFallbackLabel: 'واتایا ڕستەیێ',
  },

  sorani: {
    code: 'sorani',
    labelEn: 'Sorani',
    nativeLabel: 'سۆرانی',
    dir: 'rtl',
    htmlLang: 'ckb',
    brandTitle: 'ئینگلیزی بە سۆرانی',
    heroTitle: 'گەنجینەی ئینگلیزی بە شێوەزاری سۆرانی',
    wordsLabel: 'وشە',
    sentencesLabel: 'ڕستە',
    ukVoice: 'دەنگی بەریتانی (UK)',
    usVoice: 'دەنگی ئەمریکی (US)',
    masteredWordsCountLabel: 'وشەی فێربوو',
    searchPlaceholder: 'گەڕان بە ئینگلیزی یان سۆرانی...',
    clearSearch: 'سڕینەوەی گەڕان',
    filterAll: 'هەموو',
    filterBookmarked: 'نیشانەکراو',
    filterMastered: 'فێربوو',
    allLevelsTitle: 'All Levels',
    allLevelsName: 'هەموو ئاستەکان',
    noWordsMatch: 'هیچ وشەیەک لەگەڵ گەڕان یان فلتەرەکانت نەدۆزرایەوە.',
    noWordsInLevel: 'هیچ وشەیەک لەم ئاستەدا نییە. تکایە ئاستێکی تر هەڵبژێرە.',
    showingWord: 'لە',
    ofWords: 'لە',
    wordsUnit: 'وشە',
    slowAudio: 'هێواش',
    normalAudio: 'ئاسایی',
    sentencesBadge: '٣ ڕستە',
    pageLabel: 'لاپەڕە',
    ofLabel: 'لە',
    prevPage: 'لاپەڕەی پێشوو',
    nextPage: 'لاپەڕەی دواتر',
    meaningLabel: 'واتا بە سۆرانی',
    markMastered: 'نیشانەکردن وەک فێربوو',
    unmarkMastered: 'نیشانەکردن وەک فێرنەبوو',
    bookmarkAdd: 'نیشانەکردن',
    bookmarkRemove: 'لابردن لە نیشانەکراوەکان',
    closeLabel: 'داخستن',
    listenWord: 'گوێگرتن لە دەنگی وشەکە',
    listenSentence: 'گوێگرتن لە ڕستەکە',
    menuLabel: 'مینیوی سەرەکی',
    menuTitle: 'مینیوی سەرەکی',
    menuChooseHeading: 'بەشەکانی فێربوون هەڵبژێرە',
    menuChooseSub: 'کلیک لە یەکێک لەم بەشانە یان شێوەزارانە بکە',
    menuActive: 'چالاکە',
    menuHere: 'ئێستا لێرەیت',
    menuGoTo: 'چوون بۆ بەشەکە',
    menuCloseBtn: 'داخستن',
    menuFooterHintPrefix: 'بۆ داخستنی پەردەکە کلیک لە «داخستن» یان',
    menuFooterHintKey: 'ESC',
    menuFooterHintSuffix: 'بکە',
    dialectSectionTitle: 'زمان / شێوەزار هەڵبژێرە',
    loadingSwitchingTo: 'گۆڕین بۆ سۆرانی...',
    loadingSub: 'هەموو وشە و ڕستەکان بە سۆرانی ئامادە دەکرێن',
    flashcardLabel: 'کارت:',
    flashcardFlipFront: 'کلیک بکە بۆ سووڕانەوە',
    flashcardFlipBack: 'گەڕانەوە بۆ وشەکە',
    flashcardFrontHint: 'بۆ بینینی واتای سۆرانی و ٣ ڕستە کلیک لە کارتەکە بکە',
    flashcardMeaningTitle: 'واتا بە سۆرانی',
    flashcardMastered: 'فێربووە',
    flashcardNotMastered: 'هێشتا فێرنەبووە',
    flashcardPrev: 'پێشوو',
    flashcardNext: 'دواتر',
    flashcardLearnedBtn: 'فێربووم',
    quizMinWords: 'بۆ دەستپێکردنی تاقیکردنەوە، پێویستە لانیکەم ٤ وشە لەم ئاستەدا هەبن.',
    quizQuestionLabel: 'پرسیار:',
    quizScoreLabel: 'نمرە:',
    quizPrompt: 'واتای دروستی ئەم وشەیە بە سۆرانی هەڵبژێرە:',
    quizContextLabel: 'نموونە:',
    quizNextQ: 'پرسیاری دواتر',
    quizSeeResult: 'بینینی ئەنجام',
    quizResultTitle: 'ئەنجامی تاقیکردنەوە',
    quizResultSub: 'تاقیکردنەوەی وشەکانت بە سەرکەوتوویی تەواو کرد.',
    quizSuccessRate: 'ڕێژەی سەرکەوتن:',
    quizRestart: 'دووبارە دەستپێبکەرەوە',
    nav: {
      vocab: {
        title: 'فەرهەنگ و ڕستە',
        subtitleEn: 'Vocabulary & Sentences',
        description: '٣,٠٠٠ وشە و ٩,٠٠٠ ڕستەی کورت بە دەنگ و وەرگێڕانی سۆرانی',
        badge: 'A1 – C2 • هەموو ئاستەکان',
      },
      stories: {
        title: 'چیرۆکی وێنەدار',
        subtitleEn: 'Illustrated Stories',
        description: '٦ چیرۆکی درێژ و سەرنجڕاکێشی وێنەدار بۆ هەموو ئاستەکان (A1 – C2)',
        badge: 'A1 – C2 • ٦ چیرۆک',
      },
      flashcards: {
        title: 'فلاشکارت',
        subtitleEn: '3D Flashcards',
        description: 'فێربوونی وشەکان بە کارتی ٣D و خوێندنەوەی بەریتانی و ئەمریکی',
        badge: 'ڕاهێنانی خێرا',
      },
      quiz: {
        title: 'تاقیکردنەوە',
        subtitleEn: 'Interactive Quiz',
        description: 'تاقیکردنەوەی زانیارییەکانت لە هەر ئاستێکدا بۆ زانینی پێشکەوتنت',
        badge: 'سەرکەوتن و خاڵ',
      },
    },
    partsOfSpeech: {
      noun: 'ناو',
      verb: 'کردار',
      adjective: 'ئاوەڵناو',
      adverb: 'ئاوەڵکردار',
      preposition: 'ئامراز',
      conjunction: 'لێکدەر',
      phrase: 'دەستەواژە',
    },
    themeToggleLight: 'گۆڕین بۆ ڕووناک (سپی و شین)',
    themeToggleDark: 'گۆڕین بۆ تاریک (شین و مۆر)',
    pwaOfflineNotice: 'بێ ئینتەرنێت — هەموو وشەکان بە شێوەی ئۆفلاین کار دەکەن',
    storiesHeaderTitle: 'چیرۆکی وێنەدار بۆ فێربوون',
    storiesHeaderSub: 'هەر ئاستێک چیرۆکێکی درێژ و ڕێکوپێکی هەیە بە دەنگ و وەرگێڕانی سۆرانی',
    storiesChaptersUnit: 'بەش',
    storiesParagraphsUnit: 'پاراگراف',
    storiesMinutesUnit: 'خولەک',
    storiesReadBtn: 'خوێندنەوەی چیرۆک',
    storiesBackBtn: 'گەڕانەوە بۆ چیرۆکەکان',
    storiesListenFull: 'گوێگرتن لە هەموو چیرۆکەکە',
    storiesStopAudio: 'وەستاندنی دەنگ',
    storiesListenParagraph: 'گوێگرتن لەم بڕگەیە',
    storiesAllChapters: 'هەموو بەشەکان',
    storiesChapterPrefix: 'بەشی',
    storiesShowTranslation: 'پیشاندانی وەرگێڕان',
    storiesHideTranslation: 'شاردنەوەی وەرگێڕان',
    storiesKeyVocabTitle: 'وشە گرنگەکانی ناو چیرۆکەکە',
    storiesMoralTitle: 'پەند و وانەی چیرۆکەکە',
    storiesMarkCompleted: 'تەواو بوو',
    storiesCompletedBadge: 'خوێندراوەتەوە',
    storiesNextStory: 'چیرۆکی ئاستی دواتر',
    storiesListenChapter: 'گوێگرتن لەم بەشە',
    storiesPrevChapter: 'بەشی پێشوو',
    storiesNextChapter: 'بەشی دواتر',
    tapAnyWordHint: 'کلیک لە هەر وشەیەک بکە بۆ وەرگێڕانی خێرا',
    wordBaseLabel: 'بنچینە:',
    wordContextFallbackLabel: 'واتای ڕستەکە',
  },

  kurmanji: {
    code: 'kurmanji',
    labelEn: 'Kurmanji',
    nativeLabel: 'Kurmancî',
    dir: 'ltr',
    htmlLang: 'kmr',
    brandTitle: 'English · Kurmancî',
    heroTitle: 'Gencîneya Îngilîzî bi Kurmancî',
    wordsLabel: 'Peyv',
    sentencesLabel: 'Hevok',
    ukVoice: 'Dengê Brîtanî (UK)',
    usVoice: 'Dengê Amerîkî (US)',
    masteredWordsCountLabel: 'Peyvên fêrbûyî',
    searchPlaceholder: 'Li îngilîzî an kurmancî bigere...',
    clearSearch: 'Lêgerînê paqij bike',
    filterAll: 'Hemî',
    filterBookmarked: 'Nîşankirî',
    filterMastered: 'Fêrbûyî',
    allLevelsTitle: 'All Levels',
    allLevelsName: 'Hemî Ast',
    noWordsMatch: 'Tu peyv bi lêgerîn an fîlterên te re nehatin dîtin.',
    noWordsInLevel: 'Di vê astê de peyv tune ne. Ji kerema xwe astek din hilbijêre.',
    showingWord: 'ji',
    ofWords: 'ji',
    wordsUnit: 'peyvan',
    slowAudio: 'Hêdî',
    normalAudio: 'Asayî',
    sentencesBadge: '3 Hevok',
    pageLabel: 'Rûpel',
    ofLabel: 'ji',
    prevPage: 'Rûpela berê',
    nextPage: 'Rûpela pêş',
    meaningLabel: 'Wateya bi Kurmancî',
    markMastered: 'Wek fêrbûyî nîşan bike',
    unmarkMastered: 'Nîşana fêrbûnê rake',
    bookmarkAdd: 'Nîşan bike',
    bookmarkRemove: 'Ji nîşankiriyan rake',
    closeLabel: 'Bigire',
    listenWord: 'Guh bide dengê peyvê',
    listenSentence: 'Guh bide hevokê',
    menuLabel: 'Menuya Sereke',
    menuTitle: 'Menuya Sereke',
    menuChooseHeading: 'Beşa fêrbûnê hilbijêre',
    menuChooseSub: 'Ji bo fêrbûna Îngilîzî beşek an zaravayek hilbijêre',
    menuActive: 'Çalak e',
    menuHere: 'Niha li vir î',
    menuGoTo: 'Biçe beşê',
    menuCloseBtn: 'Bigire',
    menuFooterHintPrefix: 'Ji bo girtina perdê bitikîne «Bigire» an jî',
    menuFooterHintKey: 'ESC',
    menuFooterHintSuffix: 'bike',
    dialectSectionTitle: 'Ziman / Zarava hilbijêre',
    loadingSwitchingTo: 'Diguherîne bo Kurmancî...',
    loadingSub: 'Hemî peyv û hevok bi Kurmancî têne amadekirin',
    flashcardLabel: 'Kart:',
    flashcardFlipFront: 'Ji bo zivirandinê bitikîne',
    flashcardFlipBack: 'Vegere peyvê',
    flashcardFrontHint: 'Ji bo dîtina wateya Kurmancî û 3 hevokan li ser kartê bitikîne',
    flashcardMeaningTitle: 'Wateya bi Kurmancî',
    flashcardMastered: 'Fêrbûyî ye',
    flashcardNotMastered: 'Hê nehatiye fêrbûn',
    flashcardPrev: 'Berê',
    flashcardNext: 'Pêş',
    flashcardLearnedBtn: 'Fêr bûm',
    quizMinWords: 'Ji bo destpêkirina ezmûnê, herî kêm 4 peyv di vê astê de hewce ne.',
    quizQuestionLabel: 'Pirs:',
    quizScoreLabel: 'Pûan:',
    quizPrompt: 'Wateya rast a vê peyvê bi Kurmancî hilbijêre:',
    quizContextLabel: 'Mînak:',
    quizNextQ: 'Pirsa din',
    quizSeeResult: 'Encamê bibîne',
    quizResultTitle: 'Encama Ezmûnê',
    quizResultSub: 'Te ezmûna peyvan bi serkeftî qedand.',
    quizSuccessRate: 'Rêjeya serkeftinê:',
    quizRestart: 'Dîsa dest pê bike',
    nav: {
      vocab: {
        title: 'Ferheng û Hevok',
        subtitleEn: 'Vocabulary & Sentences',
        description: '3,000 peyv û 9,000 hevokên kurt bi deng û wergera Kurmancî',
        badge: 'A1 – C2 • Hemî Ast',
      },
      stories: {
        title: 'Çîrokên Wênekirî',
        subtitleEn: 'Illustrated Stories',
        description: '6 çîrokên dirêj û xweşik ên wênekirî ji bo her astê (A1 – C2)',
        badge: 'A1 – C2 • 6 Çîrok',
      },
      flashcards: {
        title: 'Kartên Fêrbûnê',
        subtitleEn: '3D Flashcards',
        description: 'Fêrbûna peyvan bi kartên 3D û xwendina Brîtanî û Amerîkî',
        badge: 'Rahênana Bilez',
      },
      quiz: {
        title: 'Ezmûn',
        subtitleEn: 'Interactive Quiz',
        description: 'Zanîna xwe di her astê de biceribîne û pêşketina xwe bibîne',
        badge: 'Serkeftin û Pûan',
      },
    },
    partsOfSpeech: {
      noun: 'Navdêr',
      verb: 'Lêker',
      adjective: 'Rengdêr',
      adverb: 'Hoker',
      preposition: 'Daçek',
      conjunction: 'Gihanek',
      phrase: 'Bêje',
    },
    themeToggleLight: 'Rûyê ronahî (Spî û Şîn)',
    themeToggleDark: 'Rûyê tarî (Şîn û Mor)',
    pwaOfflineNotice: 'Bê înternet — hemî peyv bi offline dixebitin',
    storiesHeaderTitle: 'Çîrokên Wênekirî ji bo Fêrbûnê',
    storiesHeaderSub: 'Ji bo her astê çîrokeke dirêj û bi rêkûpêk bi deng û wergera Kurmancî heye',
    storiesChaptersUnit: 'Beş',
    storiesParagraphsUnit: 'Paragraf',
    storiesMinutesUnit: 'xulek',
    storiesReadBtn: 'Çîrokê Bixwîne',
    storiesBackBtn: 'Vegere Çîrokan',
    storiesListenFull: 'Guh bide hemî çîrokê',
    storiesStopAudio: 'Dengî rawestîne',
    storiesListenParagraph: 'Guh bide vê beşê',
    storiesAllChapters: 'Hemî Beş',
    storiesChapterPrefix: 'Beşa',
    storiesShowTranslation: 'Wergerê nîşan bide',
    storiesHideTranslation: 'Wergerê veşêre',
    storiesKeyVocabTitle: 'Peyvên Girîng ên Çîrokê',
    storiesMoralTitle: 'Wane û Peyama Çîrokê',
    storiesMarkCompleted: 'Qedand',
    storiesCompletedBadge: 'Hate Xwendin',
    storiesNextStory: 'Çîroka Asta Din',
    storiesListenChapter: 'Guh bide vê beşê',
    storiesPrevChapter: 'Beşa Berê',
    storiesNextChapter: 'Beşa Din',
    tapAnyWordHint: 'Ji bo wergera bilez li ser her peyvê bitikîne',
    wordBaseLabel: 'Kok:',
    wordContextFallbackLabel: 'Wateya hevokê',
  },
};

export const LEVEL_LABELS_BY_DIALECT: Record<
  KurdishDialect,
  Record<CEFRLevel, { nameKu: string; description: string }>
> = {
  badini: {
    A1: { nameKu: 'دەستپێکەر', description: 'پەیڤێن ڕۆژانە یێن دەستپێکی و پێدڤی بۆ ئاخفتنێ' },
    A2: { nameKu: 'سەرەتایی', description: 'پەیڤێن خێزان، جهـ، بازاڕ و ژیانا ڕۆژانە' },
    B1: { nameKu: 'ناڤین', description: 'دانوستاندن ل سەر کار، خەون، سەفەر و بیرۆکەکان' },
    B2: { nameKu: 'سەروو ناڤین', description: 'ئاخفتنا ڕەوان، نڤیسینا بابەتێن ئاڵۆز و شڕۆڤەکرن' },
    C1: { nameKu: 'پێشکەفتی', description: 'پەیڤێن ئەکادیمی، یاسایی و ئەدەبیاتی یێن کویر' },
    C2: { nameKu: 'شارەزا', description: 'ئاستێ هەرە بلند یێ زمانزانی و دەربڕینا نەیتیڤ' },
  },
  sorani: {
    A1: { nameKu: 'دەستپێکەر', description: 'وشە سەرەتایی و پێویستەکانی ڕۆژانە بۆ قسەکردن' },
    A2: { nameKu: 'سەرەتایی', description: 'وشەکانی خێزان، شوێن، بازاڕ و ژیانی ڕۆژانە' },
    B1: { nameKu: 'ناوەندی', description: 'گفتوگۆ لەسەر کار، خەون، گەشت و بیرۆکەکان' },
    B2: { nameKu: 'سەروو ناوەندی', description: 'قسەکردنی ڕەوان و نووسینی بابەتی قووڵ و شیکردنەوە' },
    C1: { nameKu: 'پێشکەوتوو', description: 'وشەی ئەکادیمی، یاسایی و ئەدەبی قووڵ' },
    C2: { nameKu: 'شارەزا', description: 'بەرزترین ئاستی زمانزانی و دەربڕینی ڕەوان' },
  },
  kurmanji: {
    A1: { nameKu: 'Destpêk', description: 'Peyvên rojane yên bingehîn ji bo axaftinê' },
    A2: { nameKu: 'Bingehîn', description: 'Peyvên malbat, cih, bazar û jiyana rojane' },
    B1: { nameKu: 'Navîn', description: 'Axaftin li ser kar, xewn, rêwîtî û ramanan' },
    B2: { nameKu: 'Navîna Bilind', description: 'Axaftina herikbar û nivîsandina mijarên berfireh' },
    C1: { nameKu: 'Pêşketî', description: 'Peyvên akademîk, yasayî û wêjeyî yên kûr' },
    C2: { nameKu: 'Pispor', description: 'Asta herî bilind a zanîna zimanê Îngilîzî' },
  },
};

export function getWordMeaning(word: VocabularyWord, dialect: KurdishDialect): string {
  if (dialect === 'sorani') return word.meaningSo || word.meaningKu;
  if (dialect === 'kurmanji') return word.meaningKm || word.meaningKu;
  return word.meaningKu;
}

export function getSentenceTranslation(sentence: ExampleSentence, dialect: KurdishDialect): string {
  if (dialect === 'sorani') return sentence.so || sentence.ku;
  if (dialect === 'kurmanji') return sentence.km || sentence.ku;
  return sentence.ku;
}
