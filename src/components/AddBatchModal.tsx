import { useState } from 'react';
import { X, Sparkles, Plus, Loader2, BookPlus, CheckCircle2, AlertCircle } from 'lucide-react';
import { CEFRLevel, VocabularyWord, ExampleSentence } from '../types/vocab';
import { generateWordsWithAI } from '../services/aiGenerator';

interface AddBatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddWords: (newWords: VocabularyWord[]) => void;
  existingWordNames: string[];
}

export function AddBatchModal({
  isOpen,
  onClose,
  onAddWords,
  existingWordNames,
}: AddBatchModalProps) {
  const [tab, setTab] = useState<'ai' | 'manual'>('ai');
  const [selectedLevel, setSelectedLevel] = useState<CEFRLevel>('A1');
  const [countToGen, setCountToGen] = useState<number>(3);
  const [isGenerating, setIsGenerating] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Manual Form States
  const [manualWord, setManualWord] = useState('');
  const [manualPhonetic, setManualPhonetic] = useState('');
  const [manualPos, setManualPos] = useState<VocabularyWord['partOfSpeech']>('noun');
  const [manualMeaningKu, setManualMeaningKu] = useState('');
  const [s1En, setS1En] = useState('');
  const [s1Ku, setS1Ku] = useState('');
  const [s2En, setS2En] = useState('');
  const [s2Ku, setS2Ku] = useState('');
  const [s3En, setS3En] = useState('');
  const [s3Ku, setS3Ku] = useState('');

  if (!isOpen) return null;

  const handleGenerateAI = async () => {
    setIsGenerating(true);
    setSuccessMessage(null);
    setErrorMessage(null);
    try {
      const generated = await generateWordsWithAI(selectedLevel, countToGen, existingWordNames);
      const newItems: VocabularyWord[] = generated.map((g, idx) => ({
        ...g,
        id: `${selectedLevel.toLowerCase()}-${Date.now()}-${idx}`,
      }));

      onAddWords(newItems);
      setSuccessMessage(`ب سەرکەفتیانە ${newItems.length} پەیڤێن نوى بۆ ئاستێ ${selectedLevel} هاتنە زێدەکرن.`);
      setTimeout(() => {
        setSuccessMessage(null);
        onClose();
      }, 1800);
    } catch {
      setErrorMessage('کێشەیەک د دروستکرنا پەیڤان دا هەبوو، هیڤیە دووبارە تاقی بکە.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleAddManual = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    if (!manualWord.trim() || !manualMeaningKu.trim() || !s1En.trim() || !s2En.trim() || !s3En.trim()) {
      setErrorMessage('هیڤیە هەمی خانەکان و هەرسێ ڕستان تەمام بکە.');
      return;
    }

    const sentences: [ExampleSentence, ExampleSentence, ExampleSentence] = [
      { id: '1', en: s1En.trim(), ku: s1Ku.trim() || 'ڕستا ١ ب کوردی' },
      { id: '2', en: s2En.trim(), ku: s2Ku.trim() || 'ڕستا ٢ ب کوردی' },
      { id: '3', en: s3En.trim(), ku: s3Ku.trim() || 'ڕستا ٣ ب کوردی' },
    ];

    const newWord: VocabularyWord = {
      id: `manual-${Date.now()}`,
      word: manualWord.trim(),
      phonetic: manualPhonetic.trim() || `/${manualWord.trim().toLowerCase()}/`,
      partOfSpeech: manualPos,
      meaningKu: manualMeaningKu.trim(),
      level: selectedLevel,
      category: 'general',
      sentences,
    };

    onAddWords([newWord]);
    setSuccessMessage(`پەیڤا "${newWord.word}" ب سەرکەفتیانە هاتە زێدەکرن.`);
    setTimeout(() => {
      setSuccessMessage(null);
      onClose();
    }, 1400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
      <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl max-w-lg w-full p-5 sm:p-6 space-y-4 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <BookPlus className="w-4 h-4 text-teal-700 dark:text-teal-400" />
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white font-ku">
              زێدەکرنا پەیڤێن نوى
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {successMessage && (
          <div className="p-3 rounded-lg bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 text-teal-800 dark:text-teal-300 text-xs font-ku flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {errorMessage && (
          <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-ku flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <div className="flex rounded-lg bg-slate-100 dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setTab('ai')}
            className={`flex-1 py-2 rounded-md text-xs font-semibold font-ku flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              tab === 'ai'
                ? 'bg-white dark:bg-slate-800 text-teal-700 dark:text-teal-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>دروستکرنا ئۆتۆماتیکی</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('manual')}
            className={`flex-1 py-2 rounded-md text-xs font-semibold font-ku flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              tab === 'manual'
                ? 'bg-white dark:bg-slate-800 text-teal-700 dark:text-teal-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>زێدەکرنا دەستی</span>
          </button>
        </div>

        {tab === 'ai' ? (
          <div className="space-y-4">
            <p className="text-xs text-slate-500 dark:text-slate-400 font-ku leading-relaxed">
              پەیڤێن نوى دگەل واتایا بادینی و ٣ ڕستێن نموونەیی بۆ ئاستێ هەلبژارتی زێدە بکە.
            </p>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-200 font-ku block">
                ئاستێ پەیڤان:
              </label>
              <div className="grid grid-cols-6 gap-1.5">
                {(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as CEFRLevel[]).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setSelectedLevel(lvl)}
                    className={`py-2 text-xs font-bold rounded-lg border transition-colors cursor-pointer font-en ${
                      selectedLevel === lvl
                        ? 'bg-teal-700 text-white border-teal-700'
                        : 'bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-200 font-ku block">
                هژمارا پەیڤان:
              </label>
              <div className="flex gap-1.5">
                {[1, 2, 3, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setCountToGen(n)}
                    className={`flex-1 py-2 rounded-lg border text-xs font-semibold font-ku transition-colors cursor-pointer ${
                      countToGen === n
                        ? 'bg-teal-700 text-white border-teal-700'
                        : 'bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {n} پەیڤ
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleGenerateAI}
              disabled={isGenerating}
              className="w-full py-2.5 px-4 rounded-lg bg-teal-700 hover:bg-teal-800 text-white font-semibold font-ku text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>ئامادەکرن...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>دروست بکە و زێدە بکە</span>
                </>
              )}
            </button>
          </div>
        ) : (
          <form onSubmit={handleAddManual} className="space-y-3">
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 font-ku block mb-1">
                  پەیڤ ب ئینگلیزی
                </label>
                <input
                  type="text"
                  required
                  value={manualWord}
                  onChange={(e) => setManualWord(e.target.value)}
                  placeholder="Inspire"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:border-teal-600 font-en"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 font-ku block mb-1">
                  واتا ب بادینی
                </label>
                <input
                  type="text"
                  required
                  value={manualMeaningKu}
                  onChange={(e) => setManualMeaningKu(e.target.value)}
                  placeholder="ئیلهامبەخشین"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:border-teal-600 font-ku"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 font-ku block mb-1">
                  ئاست
                </label>
                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value as CEFRLevel)}
                  className="w-full px-2.5 py-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs font-en"
                >
                  <option value="A1">A1</option>
                  <option value="A2">A2</option>
                  <option value="B1">B1</option>
                  <option value="B2">B2</option>
                  <option value="C1">C1</option>
                  <option value="C2">C2</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 font-ku block mb-1">
                  دەنگ
                </label>
                <input
                  type="text"
                  value={manualPhonetic}
                  onChange={(e) => setManualPhonetic(e.target.value)}
                  placeholder="/ɪnˈspaɪər/"
                  className="w-full px-2.5 py-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs font-en"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 font-ku block mb-1">
                  جور
                </label>
                <select
                  value={manualPos}
                  onChange={(e) => setManualPos(e.target.value as VocabularyWord['partOfSpeech'])}
                  className="w-full px-2.5 py-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs font-ku"
                >
                  <option value="noun">ناڤ</option>
                  <option value="verb">کردار</option>
                  <option value="adjective">ئاڤەڵناڤ</option>
                  <option value="adverb">ئاڤەڵکردار</option>
                </select>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 font-ku block">
                هەر ٣ ڕستێن نموونەیی:
              </span>

              {[
                { en: s1En, setEn: setS1En, ku: s1Ku, setKu: setS1Ku, num: 1 },
                { en: s2En, setEn: setS2En, ku: s2Ku, setKu: setS2Ku, num: 2 },
                { en: s3En, setEn: setS3En, ku: s3Ku, setKu: setS3Ku, num: 3 },
              ].map((s) => (
                <div
                  key={s.num}
                  className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5"
                >
                  <input
                    type="text"
                    required
                    placeholder={`Sentence ${s.num} (English)`}
                    value={s.en}
                    onChange={(e) => s.setEn(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-md bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs font-en"
                  />
                  <input
                    type="text"
                    placeholder={`ڕستا ${s.num} ب بادینی`}
                    value={s.ku}
                    onChange={(e) => s.setKu(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-md bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs font-ku"
                  />
                </div>
              ))}
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-lg bg-teal-700 hover:bg-teal-800 text-white font-semibold font-ku text-xs sm:text-sm transition-colors cursor-pointer"
            >
              تۆمارکرنا پەیڤێ
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
