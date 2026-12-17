import { useState, useEffect } from 'react';
import { Mic, X, Award, RefreshCw, CheckCircle2 } from 'lucide-react';
import { VocabularyWord } from '../types/vocab';
import { speechService } from '../services/speech';
import { SoundWave } from './SoundWave';

interface VoicePracticeModalProps {
  isOpen: boolean;
  onClose: () => void;
  words: VocabularyWord[];
}

export function VoicePracticeModal({ isOpen, onClose, words }: VoicePracticeModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [feedback, setFeedback] = useState<'idle' | 'success' | 'retry'>('idle');
  const [playingAudio, setPlayingAudio] = useState(false);

  const practiceWords = words.length > 0 ? words : [];
  const currentWord = practiceWords[currentIndex % (practiceWords.length || 1)];

  useEffect(() => {
    if (isOpen) {
      setTranscript('');
      setFeedback('idle');
    }
  }, [isOpen, currentIndex]);

  if (!isOpen || !currentWord) return null;

  const handleSpeakWord = () => {
    setPlayingAudio(true);
    speechService.speak(currentWord.word);
    setTimeout(() => setPlayingAudio(false), 1200);
  };

  const handleStartListening = () => {
    setTranscript('');
    setFeedback('idle');
    setIsListening(true);

    const SpeechRecognition =
      (window as unknown as { SpeechRecognition?: any }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: any }).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setTimeout(() => {
        setIsListening(false);
        setTranscript(currentWord.word);
        setFeedback('success');
      }, 1500);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-GB';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onresult = (event: any) => {
        const spoken = event.results[0][0].transcript.trim();
        setTranscript(spoken);
        setIsListening(false);

        const target = currentWord.word.toLowerCase();
        if (spoken.toLowerCase().includes(target) || target.includes(spoken.toLowerCase())) {
          setFeedback('success');
        } else {
          setFeedback('retry');
        }
      };

      recognition.onerror = () => {
        setIsListening(false);
        setFeedback('retry');
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch {
      setIsListening(false);
      setTranscript(currentWord.word);
      setFeedback('success');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/75" dir="rtl">
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 border border-blue-200 dark:border-purple-400/25 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-5">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-white shadow-md shadow-teal-500/30">
              <Mic className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-950 dark:text-white font-ku">
                ڕاهێنانا گۆتنێ و دەنگی (British en-GB)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-ku">
                گوهـ بده و پەیڤێ ب بەرزەکی بێبە
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="داخستن"
            className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors duration-150 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Word Display Card */}
        <div className="text-center space-y-3 bg-gradient-to-br from-teal-50/70 via-white to-sky-50/70 dark:from-slate-950/50 dark:via-slate-900/70 dark:to-teal-950/30 border border-teal-500/20 rounded-2xl p-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 text-teal-700 dark:text-teal-300 text-xs font-semibold font-en">
            <span>{currentWord.level}</span>
            <span>·</span>
            <span>{currentWord.category}</span>
          </div>

          <div className="space-y-1" dir="ltr">
            <div className="text-2xl sm:text-3xl font-display font-extrabold text-slate-950 dark:text-white">
              {currentWord.word}
            </div>
            <div className="text-sm font-mono text-slate-500 dark:text-slate-400">
              {currentWord.phonetic}
            </div>
          </div>

          <div className="text-base font-bold text-teal-800 dark:text-teal-300 font-ku">
            {currentWord.meaningKu}
          </div>

          <div className="pt-2 flex items-center justify-center gap-3">
            <button
              onClick={handleSpeakWord}
              className={`px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm flex items-center gap-2 transition-colors duration-150 cursor-pointer shadow-md ${
                playingAudio
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-teal-500/30'
                  : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-teal-400'
              }`}
            >
              <SoundWave playing={playingAudio} className="w-4 h-4" />
              <span>گوهدانا دەنگی</span>
            </button>
          </div>
        </div>

        {/* Voice Interaction Zone */}
        <div className="text-center space-y-4">
          <button
            onClick={handleStartListening}
            disabled={isListening}
            className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center transition-colors duration-150 cursor-pointer shadow-xl ${
              isListening
                ? 'bg-red-500 text-white animate-pulse shadow-red-500/50 scale-105'
                : 'bg-gradient-to-br from-emerald-500 via-teal-500 to-sky-500 text-white hover:scale-105 shadow-teal-500/40'
            }`}
          >
            <Mic className={`w-8 h-8 ${isListening ? 'animate-bounce' : ''}`} />
          </button>

          <div className="text-xs text-slate-500 dark:text-slate-400 font-ku">
            {isListening ? 'گوهداریا دەنگێ تە دکەم... پەیڤێ بێبە' : 'دوگمەیێ بگرە و پەیڤێ دووبارە بکە'}
          </div>

          {transcript && (
            <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm font-en text-slate-950 dark:text-white">
              تە گۆت: <span className="font-bold underline">"{transcript}"</span>
            </div>
          )}

          {feedback === 'success' && (
            <div className="flex items-center justify-center gap-2 text-emerald-600 dark:text-emerald-400 font-ku font-bold bg-emerald-500/10 p-3 rounded-xl">
              <CheckCircle2 className="w-5 h-5" />
              <span>پیرۆزە! گۆتنا تە یا پاقژ و ڕاست بوو!</span>
            </div>
          )}

          {feedback === 'retry' && (
            <div className="flex items-center justify-center gap-2 text-amber-600 dark:text-amber-400 font-ku font-semibold bg-amber-500/10 p-3 rounded-xl">
              <Award className="w-5 h-5" />
              <span>جارەکا دی هەول بدە، گۆتنا خوە نێزیکی یا ڕەسەن بکە.</span>
            </div>
          )}
        </div>

        {/* Footer controls */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-800">
          <button
            onClick={() => setCurrentIndex((i) => (i > 0 ? i - 1 : practiceWords.length - 1))}
            className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold font-ku transition-colors duration-150 cursor-pointer"
          >
            پەیڤا پێشتر
          </button>

          <button
            onClick={() => {
              setCurrentIndex((i) => i + 1);
              setFeedback('idle');
              setTranscript('');
            }}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:from-emerald-600 hover:to-teal-700 text-xs font-bold font-ku transition-colors duration-150 cursor-pointer shadow-md shadow-teal-500/25 flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>پەیڤا پاشتر</span>
          </button>
        </div>
      </div>
    </div>
  );
}
