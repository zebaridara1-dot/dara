// Audio pronunciation engine using the browser's native Web Speech API
// Supports seamless switching between British English (en-GB) and American English (en-US)

export type SpeechAccent = 'UK' | 'US';

class SpeechService {
  private synth: SpeechSynthesis | null = null;
  private voice: SpeechSynthesisVoice | null = null;
  private accent: SpeechAccent = 'UK';
  private listeners: Set<(accent: SpeechAccent) => void> = new Set();

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('app_speech_accent_v1');
        if (saved === 'UK' || saved === 'US') {
          this.accent = saved;
        }
      } catch {
        // Ignore storage read errors
      }

      if ('speechSynthesis' in window) {
        this.synth = window.speechSynthesis;
        this.initVoice();
        if (this.synth.onvoiceschanged !== undefined) {
          this.synth.onvoiceschanged = () => this.initVoice();
        }
      }
    }
  }

  public getAccent(): SpeechAccent {
    return this.accent;
  }

  public setAccent(newAccent: SpeechAccent, speakSample: boolean = false): void {
    if (this.accent === newAccent && !speakSample) return;
    this.accent = newAccent;
    try {
      localStorage.setItem('app_speech_accent_v1', newAccent);
    } catch {
      // Ignore storage write errors
    }
    this.initVoice();
    this.notify();

    if (speakSample) {
      const sample = newAccent === 'UK' ? 'British English' : 'American English';
      this.speak(sample);
    }
  }

  public subscribe(listener: (accent: SpeechAccent) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify(): void {
    for (const listener of this.listeners) {
      try {
        listener(this.accent);
      } catch (e) {
        console.error('Error in speech accent listener:', e);
      }
    }
  }

  private initVoice() {
    if (!this.synth) return;
    const voices = this.synth.getVoices();
    if (!voices || voices.length === 0) return;

    if (this.accent === 'UK') {
      // British English voices (en-GB)
      const ukVoices = voices.filter((v) =>
        v.lang.toLowerCase().replace('_', '-').startsWith('en-gb')
      );
      const fallbackEnVoices = voices.filter((v) =>
        v.lang.toLowerCase().startsWith('en')
      );
      const pool = ukVoices.length > 0 ? ukVoices : fallbackEnVoices;
      this.voice =
        pool.find(
          (v) =>
            v.name.includes('Google UK English') ||
            v.name.includes('Natural') ||
            v.name.includes('Daniel') ||
            v.name.includes('Serena') ||
            v.name.includes('Libby') ||
            v.name.includes('Sonia') ||
            v.name.includes('Ryan') ||
            v.name.includes('Martha') ||
            v.name.includes('George') ||
            v.name.includes('Oliver')
        ) ||
        pool[0] ||
        null;
    } else {
      // American English voices (en-US)
      const usVoices = voices.filter((v) =>
        v.lang.toLowerCase().replace('_', '-').startsWith('en-us')
      );
      const fallbackEnVoices = voices.filter((v) =>
        v.lang.toLowerCase().startsWith('en')
      );
      const pool = usVoices.length > 0 ? usVoices : fallbackEnVoices;
      this.voice =
        pool.find(
          (v) =>
            v.name.includes('Google US English') ||
            v.name.includes('Natural') ||
            v.name.includes('Samantha') ||
            v.name.includes('Alex') ||
            v.name.includes('Allison') ||
            v.name.includes('Ava') ||
            v.name.includes('Tom') ||
            v.name.includes('Zira') ||
            v.name.includes('David') ||
            v.name.includes('Guy')
        ) ||
        pool[0] ||
        null;
    }
  }

  public speak(text: string, rate: number = 0.9, onEnd?: () => void, onError?: () => void) {
    if (!this.synth) {
      onError?.();
      return;
    }
    this.synth.cancel(); // Stop any pending speech

    const cleanText = text.replace(/[/\\#,+()$~%.'":*?<>{}]/g, ' ').trim();
    if (!cleanText) {
      onEnd?.();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = this.accent === 'UK' ? 'en-GB' : 'en-US';
    utterance.rate = rate;
    utterance.pitch = 1.0;

    if (this.voice) {
      utterance.voice = this.voice;
    }

    if (onEnd) {
      utterance.onend = () => onEnd();
    }
    if (onError) {
      utterance.onerror = () => onError();
    }

    this.synth.speak(utterance);
  }

  public stop() {
    if (this.synth) {
      this.synth.cancel();
    }
  }
}

export const speechService = new SpeechService();
