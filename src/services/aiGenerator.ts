import { GoogleGenAI } from '@google/genai';
import { CEFRLevel, VocabularyWord } from '../types/vocab';

// Pre-curated expansion word packages across CEFR levels
// so users can immediately expand towards 5,000 words offline or with one click!
export const PRESET_EXPANSIONS: Record<CEFRLevel, Array<Omit<VocabularyWord, 'id'>>> = {
  A1: [
    {
      word: 'Friend',
      phonetic: '/frend/',
      partOfSpeech: 'noun',
      meaningKu: 'هەڤال، دۆست',
      level: 'A1',
      category: 'People',
      sentences: [
        { id: '1', en: 'Ahmad is my best friend from school.', ku: 'ئەحمەد باشترین هەڤالێ منە ژ قوتابخانێ.' },
        { id: '2', en: 'We should always be kind to our friends.', ku: 'پێدڤیە ئەم هەردەم یێن باش و دڵسۆز بین دگەل هەڤالێن خوە.' },
        { id: '3', en: 'She made a new friend during the summer camp.', ku: 'وێ د ناڤ کەمپا هاڤینێ دا هەڤالەکا نوى ناسکر.' },
      ],
    },
    {
      word: 'Listen',
      phonetic: '/ˈlɪsn/',
      partOfSpeech: 'verb',
      meaningKu: 'گوهداریکردن، گوهـ دان',
      level: 'A1',
      category: 'Actions',
      sentences: [
        { id: '1', en: 'Listen carefully to what the teacher says.', ku: 'ب هشیاری گوهێ خوە بدە وان تشتێن مامۆستا دبێژیت.' },
        { id: '2', en: 'I like to listen to quiet music before sleeping.', ku: 'حەز دکەم بەری بنڤم گوهدارییا مۆزیکا هێمن بکەم.' },
        { id: '3', en: 'Did you listen to the weather forecast this morning?', ku: 'ما تە ئەڤ سپێدێ گوهـ دا هەواڵێن سەقایی؟' },
      ],
    },
    {
      word: 'Happy',
      phonetic: '/ˈhæpi/',
      partOfSpeech: 'adjective',
      meaningKu: 'دلخۆش، کەیفخۆش',
      level: 'A1',
      category: 'Emotions',
      sentences: [
        { id: '1', en: 'The children were very happy with their gifts.', ku: 'زارۆک ب دیاریێن خوە گەلەک دلخۆش بوون.' },
        { id: '2', en: 'Seeing my family together makes me happy.', ku: 'دیتنا خێزانا من ب هەڤڕا من دلخۆش دکەت.' },
        { id: '3', en: 'She gave a happy smile when she heard the good news.', ku: 'وێ گرنژینەکا ب کەیف کر دەما نووچەیێ باش بهیستی.' },
      ],
    },
  ],
  A2: [
    {
      word: 'Protect',
      phonetic: '/prəˈtekt/',
      partOfSpeech: 'verb',
      meaningKu: 'پاراستن',
      level: 'A2',
      category: 'Safety',
      sentences: [
        { id: '1', en: 'Wear a warm jacket to protect yourself from the cold.', ku: 'چاکێتەکێ گەرم ل بەر خوە بکە دا کو خوە ژ سەرمایێ بپارێزی.' },
        { id: '2', en: 'We must protect nature and wildlife in our country.', ku: 'پێدڤیە ئەم سروشت و ئاژەڵێن کێوی ل وەلاتێ خوە بپارێزین.' },
        { id: '3', en: 'The mother bird will always protect her small eggs.', ku: 'چۆلەکا دایک هەردەم هێکێن خوە یێن بچووک دپارێزیت.' },
      ],
    },
    {
      word: 'Imagine',
      phonetic: '/ɪˈmædʒɪn/',
      partOfSpeech: 'verb',
      meaningKu: 'خەیالکرن، هزر تێدا کرن',
      level: 'A2',
      category: 'Mind & Thought',
      sentences: [
        { id: '1', en: 'Can you imagine living on Mars in the future?', ku: 'ما تو دشێی خەیال بکەی کو د پاشەڕۆژێ دا ل سەر مەریخێ بژین؟' },
        { id: '2', en: 'Close your eyes and imagine a peaceful sandy beach.', ku: 'چاڤێن خوە بگرە و کەنارەکێ ئارام یێ بەحرێ بهزرینە.' },
        { id: '3', en: 'I cannot imagine how hard that journey must have been.', ku: 'نەشێم هزر کەم کا چەند ئەو گەشت ب زەحمەت بوویە.' },
      ],
    },
  ],
  B1: [
    {
      word: 'Influence',
      phonetic: '/ˈɪnfluəns/',
      partOfSpeech: 'noun',
      meaningKu: 'کارتێکرن، باندۆر',
      level: 'B1',
      category: 'Society',
      sentences: [
        { id: '1', en: 'Social media has a huge influence on youth opinions.', ku: 'تۆرێن جڤاکی باندۆرەکا مەزن ل سەر بۆچوونێن گەنجان هەیە.' },
        { id: '2', en: 'His grandfather had a lasting influence on his education.', ku: 'باپیرێ وی کارتێکرنەکا بەردەوام ل سەر خواندنا وی هەبوو.' },
        { id: '3', en: 'Good books can influence our mindset in positive ways.', ku: 'پەرتووکێن باش دشێن هزر و دیدگەها مە ب شێوازەکێ ئەرێنی بگۆڕن.' },
      ],
    },
    {
      word: 'Efficient',
      phonetic: '/ɪˈfɪʃnt/',
      partOfSpeech: 'adjective',
      meaningKu: 'کارامە، چاڵاک، ب مفاو ب بەرهەم',
      level: 'B1',
      category: 'Productivity',
      sentences: [
        { id: '1', en: 'This new solar heating system is highly energy efficient.', ku: 'ئەڤ سیستەمێ نوى یێ تیشکا ڕۆژێ ب شێوەیەکێ مەزن کارامەیە د مەسڕەفا وزەیێ دا.' },
        { id: '2', en: 'She developed an efficient schedule to prepare for her exams.', ku: 'وێ خشتەیەکێ ب مفا و کارامە دانا بۆ ئامادەکارییا تاقیکرنان.' },
        { id: '3', en: 'Our team needs more efficient communication tools.', ku: 'تیمێ مە پێدڤی ب ئامرازێن دانوستاندنێ یێن بلەزتر و چاڵاکتر هەیە.' },
      ],
    },
  ],
  B2: [
    {
      word: 'Resilient',
      phonetic: '/rɪˈzɪliənt/',
      partOfSpeech: 'adjective',
      meaningKu: 'خۆڕاگر، بەرهەڵستکار ل هەمبەر زەحمەتیان',
      level: 'B2',
      category: 'Psychology',
      sentences: [
        { id: '1', en: 'Kurdish people have remained remarkably resilient throughout difficult history.', ku: 'گەلێ کورد ب شێوەیەکێ بەرچاڤ د ناڤ دیرۆکەکا ب زەحمەت دا یێ خۆڕاگر ماینە.' },
        { id: '2', en: 'Resilient businesses quickly adapt during unpredictable economic crises.', ku: 'کۆمپانیێن خۆڕاگر ب لەز خوە دگەل قەیرانێن نەچاڤەڕێکری یێن ئابووری دگونجینن.' },
        { id: '3', en: 'Cultivating a resilient mind helps reduce chronic stress and anxiety.', ku: 'ئاڤاکرنا هزرەکا خۆڕاگر هاریکارە بۆ کێمکرنا دوودڵی و فشاری.' },
      ],
    },
    {
      word: 'Subtle',
      phonetic: '/ˈsʌtl/',
      partOfSpeech: 'adjective',
      meaningKu: 'هویر، نازک، نە بەرچاو بەلێ باندۆردار',
      level: 'B2',
      category: 'Perception',
      sentences: [
        { id: '1', en: 'There was a subtle difference in the tone of his voice.', ku: 'جیاوازیەکا هویر و کێم د دەنگێ وی دا هەبوو.' },
        { id: '2', en: 'The artist applied subtle shades of green across the landscape painting.', ku: 'شێوەکاری ڕەنگێن هویر و نازک یێن کەسک د ناڤ وێنەیێ تابلۆی دا بکارئینان.' },
        { id: '3', en: 'Body language offers subtle clues about what someone truly feels.', ku: 'زمانێ لەشی نیشانێن هویر پێشکێش دکەت ل سەر هەستێن ڕاستەقینە یێن کەسان.' },
      ],
    },
  ],
  C1: [
    {
      word: 'Scrutinize',
      phonetic: '/ˈskruːtənaɪz/',
      partOfSpeech: 'verb',
      meaningKu: 'ب هووری لێکۆلین و پشکنیین کرن',
      level: 'C1',
      category: 'Research & Law',
      sentences: [
        { id: '1', en: 'Independent auditors arrived to scrutinize the financial records.', ku: 'پشکنەرێن سەربەخۆ هاتن دا کو تۆمارێن دارایی ب هووری بپشکنن.' },
        { id: '2', en: 'Scientists carefully scrutinize experimental data before publishing results.', ku: 'زانستڤان ب هووری داتایێن تاقیکاری لێکۆلین دکەن بەری بەلاڤکرنا ئەنجامان.' },
        { id: '3', en: 'The parliament committee will scrutinize every clause of the proposed legislation.', ku: 'لیژنا پەرلەمانی دێ هەمی بڕگەیێن یاسایا پێشنیارکری ب تێروتەسەلی شرۆڤە کەت.' },
      ],
    },
    {
      word: 'Meticulous',
      phonetic: '/məˈtɪkjələs/',
      partOfSpeech: 'adjective',
      meaningKu: 'گەلەک هویربین، چاڤ ساخ و ڕێکوپێک',
      level: 'C1',
      category: 'Personality & Work',
      sentences: [
        { id: '1', en: 'His meticulous attention to detail makes him a premier architect.', ku: 'هویربینیا وی یا زێدە د هوورکارییان دا وی دکەتە تەلارسازەکێ سەرکەفتی.' },
        { id: '2', en: 'The restoration of the historic castle required meticulous patience.', ku: 'نویژەنکرنا کەلها کەڤنار پێدڤی ب بێهنفرەهی و هویربینیەکا مەزن هەبوو.' },
        { id: '3', en: 'She prepared a meticulous documentation set for the clinical trials.', ku: 'وێ بەڵگەنامەیەکا گەلەک هویربین و ڕێکخستی بۆ تاقیکردنێن کلینیکی ئامادە کر.' },
      ],
    },
  ],
  C2: [
    {
      word: 'Paradigm',
      phonetic: '/ˈpærədaɪm/',
      partOfSpeech: 'noun',
      meaningKu: 'شێوازێ بیرکردنەوە، مۆدێل و نموونەیا بنەڕەتی',
      level: 'C2',
      category: 'Epistemology',
      sentences: [
        { id: '1', en: 'Quantum mechanics initiated a profound paradigm shift in modern physics.', ku: 'میکانیکا کوانتەم گۆڕانکاریەکا بنەڕەتی د شێوازێ بیرکردنەوە و فیزیا دا دروست کر.' },
        { id: '2', en: 'The digital revolution altered the traditional economic paradigm forever.', ku: 'شۆڕشا دیجیتاڵی مۆدێلێ نەریتی یێ ئابووری بۆ هەردەم گۆڕی.' },
        { id: '3', en: 'Scholars challenge the prevailing linguistic paradigm regarding language acquisition.', ku: 'ڤەکۆلەر ڕەخنێ ل مۆدێلێ بەربەلاڤ یێ زمانەوانی دگرن دەربارەی وەرگرتنا زمانان.' },
      ],
    },
    {
      word: 'Quintessential',
      phonetic: '/ˌkwɪntɪˈsenʃl/',
      partOfSpeech: 'adjective',
      meaningKu: 'نموونەیا بێوێنە و ئەسڵی، پێناسەیا تەواو',
      level: 'C2',
      category: 'High Academic',
      sentences: [
        { id: '1', en: 'Hospitality is the quintessential virtue of Kurdish culture.', ku: 'مێڤانداری سیفەتێ هەرە ئەسڵی و نموونەیی یێ کەلتوورێ کوردی یە.' },
        { id: '2', en: 'This novel stands as the quintessential masterpiece of 19th-century literature.', ku: 'ئەڤ ڕۆمانە وەک نموونەیەکا بێوێنە و شاکار یا ئەدەبیاتا سەدەیێ نۆزدێ دهێتە هژمارتن.' },
        { id: '3', en: 'His speech demonstrated the quintessential eloquence of a seasoned statesman.', ku: 'ئاخفتنا وی بەیان و زمانزانینا ئەسڵی یا سیاسەتمەدارەکێ شارەزا نیشان دا.' },
      ],
    },
  ],
};

// Generate new words via Gemini API if key is present, ensuring exactly 3 distinct sentences and Badini Kurdish
export async function generateWordsWithAI(
  level: CEFRLevel,
  count: number = 2,
  existingWords: string[] = []
): Promise<Array<Omit<VocabularyWord, 'id'>>> {
  // If API key is available in process.env, use it
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    // Return curated presets if no key provided
    const pool = PRESET_EXPANSIONS[level] || [];
    const available = pool.filter((w) => !existingWords.includes(w.word.toLowerCase()));
    if (available.length > 0) {
      return available.slice(0, count);
    }
  }

  try {
    const ai = new GoogleGenAI();
    const prompt = `You are an expert English lexicographer and Kurdish (Badini dialect / بەهدینی) translator.
Generate exactly ${count} English vocabulary words appropriate for CEFR level ${level}.
Do NOT include any of these existing words: ${existingWords.slice(-50).join(', ')}.

CRITICAL RULES:
1. Every word must have exactly 3 DISTINCT, realistic, natural example sentences in English. Sentences must NOT repeat patterns.
2. For every English example sentence, provide an accurate, high-quality translation in Kurdish Badini (dialect of Duhok/Zakho, written in Kurdish-Arabic script).
3. The meaningKu field must be the Kurdish Badini definition of the word.
4. Provide standard IPA phonetic transcription.
5. Response MUST be valid JSON with this exact array schema:
[
  {
    "word": "Example",
    "phonetic": "/ɪɡˈzɑːmpl/",
    "partOfSpeech": "noun",
    "meaningKu": "نموونە",
    "level": "${level}",
    "category": "General",
    "sentences": [
      { "id": "1", "en": "English sentence 1", "ku": "ڕستا کوردییا بادینی ١" },
      { "id": "2", "en": "English sentence 2", "ku": "ڕستا کوردییا بادینی ٢" },
      { "id": "3", "en": "English sentence 3", "ku": "ڕستا کوردییا بادینی ٣" }
    ]
  }
]`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const text = response.text?.trim() || '[]';
    const parsed = JSON.parse(text);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.map((item) => ({
        ...item,
        level,
        sentences: [
          item.sentences?.[0] || { id: '1', en: `This is an example for ${item.word}.`, ku: 'ئەڤە نموونەیەکە.' },
          item.sentences?.[1] || { id: '2', en: `We practiced using ${item.word} today.`, ku: 'مە مەشق پێکر ئەڤرۆ.' },
          item.sentences?.[2] || { id: '3', en: `Remember to review ${item.word} tonight.`, ku: 'ژ بیر نەکە ئەڤ شەڤە بپشکنى.' },
        ],
      }));
    }
  } catch (err) {
    console.warn('Gemini API call skipped or errored, falling back to curated preset:', err);
  }

  // Fallback to presets
  const pool = PRESET_EXPANSIONS[level] || [];
  return pool.slice(0, count);
}
