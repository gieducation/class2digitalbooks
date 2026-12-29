import {Volume2} from 'lucide-react';
import React, {useEffect, useState} from 'react';
import {useSpeechState} from '../../hooks/useSpeechState';
import {
  SPEECH_RATES,
  getAvailableVoices,
  getBestVoiceLabel,
  getPreferredVoiceURI,
  getTtsRateFor,
  playChime,
  setPreferredVoiceURI,
  setSpeechRate,
  speakText,
  type SpeechRate,
} from '../../lib/audio';

interface VoiceSettingsCardProps {
  onToast?: (msg: string) => void;
}

const SPEED_OPTIONS: {rate: SpeechRate; label: string; sublabel: string; activeClass: string; toast: string}[] = [
  {
    rate: 0.5,
    label: '0.5x',
    sublabel: 'నెమ్మది',
    activeClass: 'border-[#9ec8eb] bg-[#edf6ff] text-[#184f80] ring-2 ring-[#9ec8eb]/40',
    toast: '🐢 వేగం: 0.5x (చాలా నెమ్మది)',
  },
  {
    rate: 1,
    label: '1x',
    sublabel: 'సాధారణం',
    activeClass: 'border-[#1b7a45] bg-[#e6f4ea] text-[#145a32] ring-2 ring-[#1b7a45]/25',
    toast: '▶️ వేగం: 1x (పిల్లలకు అనుకూల సాధారణ వేగం)',
  },
  {
    rate: 1.5,
    label: '1.5x',
    sublabel: 'వేగం',
    activeClass: 'border-[#f0c766] bg-[#fff8e1] text-[#6e4900] ring-2 ring-[#f0c766]/45',
    toast: '🐇 వేగం: 1.5x (కొంచెం వేగం)',
  },
];

const TELUGU_SAMPLE = 'నమస్తే పిల్లలు! తెలుగు పాఠాలను ఆడుతూ, పాడుతూ నేర్చుకుందాం.';
const ENGLISH_SAMPLE = 'Hello children! Let us learn English happily together.';

export const VoiceSettingsCard: React.FC<VoiceSettingsCardProps> = ({onToast}) => {
  const speech = useSpeechState();
  const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [voicesLoaded, setVoicesLoaded] = useState(false);
  const [teVoices, setTeVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [enVoices, setEnVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [tePref, setTePref] = useState<string>(() => getPreferredVoiceURI('te-IN'));
  const [enPref, setEnPref] = useState<string>(() => getPreferredVoiceURI('en-IN'));

  useEffect(() => {
    if (!isSupported) return;
    const refresh = () => {
      const all = window.speechSynthesis.getVoices();
      if (all.length > 0) {
        setVoicesLoaded(true);
      }
      setTeVoices(getAvailableVoices('te-IN'));
      setEnVoices(getAvailableVoices('en-IN'));
    };
    refresh();
    window.speechSynthesis.addEventListener?.('voiceschanged', refresh);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', refresh);
    };
  }, [isSupported]);

  const handleRateChange = (opt: (typeof SPEED_OPTIONS)[number]) => {
    setSpeechRate(opt.rate);
    playChime('tap');
    onToast?.(opt.toast);
  };

  const handleTeVoiceChange = (uri: string) => {
    setTePref(uri);
    setPreferredVoiceURI('te-IN', uri);
    playChime('tap');
    onToast?.(uri ? 'తెలుగు వాయిస్ సేవ్ అయింది! ✅' : 'Auto (ఉత్తమ తెలుగు వాయిస్) ఎంచుకోబడింది.');
  };

  const handleEnVoiceChange = (uri: string) => {
    setEnPref(uri);
    setPreferredVoiceURI('en-IN', uri);
    playChime('tap');
    onToast?.(uri ? 'English voice saved! ✅' : 'Auto (Best Indian English) selected.');
  };

  const handleTest = (text: string, lang: 'te-IN' | 'en-IN', sourceId: string) => {
    playChime('tap');
    speakText(text, lang, onToast, {sourceId, toggle: true});
  };

  const activeTeLabel = getBestVoiceLabel('te-IN');
  const activeEnLabel = getBestVoiceLabel('en-IN');

  return (
    <section className="rounded-[24px] border-2 border-[#cbe4d4] bg-white p-4 shadow-sm space-y-4">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#e6f4ea] text-[#1b7a45]">
          <Volume2 className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <h3 className="text-sm font-extrabold text-[#17302b]">
            వాయిస్ సెట్టింగ్స్ (తెలుగు & English)
          </h3>
          <p className="mt-0.5 text-xs font-medium text-[#4f6a5c]">
            పిల్లలకు స్పష్టంగా వినిపించే Indian / Google వాయిస్‌లు మరియు నెమ్మదైన వేగం
          </p>
        </div>
      </div>

      {/* Synced 3-column speed picker */}
      <div className="space-y-1.5">
        <p className="text-xs font-extrabold text-[#17302b]">చదివే వేగం</p>
        <div className="grid grid-cols-3 gap-2">
          {SPEED_OPTIONS.map((opt) => {
            const active = speech.rate === opt.rate && SPEECH_RATES.includes(opt.rate);
            return (
              <button
                key={opt.rate}
                type="button"
                onClick={() => handleRateChange(opt)}
                aria-pressed={active}
                title={`TTS వేగం: ${getTtsRateFor(opt.rate)}`}
                className={`flex flex-col items-center justify-center rounded-2xl border-2 px-2 py-2.5 text-center transition cursor-pointer ${
                  active
                    ? opt.activeClass
                    : 'border-[#d6eadc] bg-[#f7fbf8] text-[#2b4d3e] hover:bg-[#eef7f1]'
                }`}
              >
                <span className="text-sm font-extrabold tabular-nums">{opt.label}</span>
                <span className="text-[11px] font-bold opacity-90">{opt.sublabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {!isSupported ? (
        <div className="rounded-2xl border border-[#f0c766] bg-[#fff8e1] px-3.5 py-3 text-xs font-bold text-[#6e4900]">
          ఈ బ్రౌజర్‌లో ఆడియో వాయిస్ సదుపాయం లేదు. దయచేసి Chrome లో తెరవండి.
        </div>
      ) : (
        <div className="space-y-3.5">
          {/* Telugu Voice Picker */}
          <div className="space-y-1.5">
            <label
              htmlFor="dmb-voice-te"
              className="block text-xs font-extrabold text-[#17302b]"
            >
              తెలుగు వాయిస్ (Andhra / Google)
            </label>
            <div className="flex items-center gap-2">
              <select
                id="dmb-voice-te"
                value={tePref}
                onChange={(e) => handleTeVoiceChange(e.target.value)}
                className="min-w-0 flex-1 rounded-xl border border-[#c6e0cf] bg-[#f8fcfa] px-3 py-2.5 text-xs font-bold text-[#17302b] focus:border-[#1b7a45] focus:outline-none"
              >
                <option value="">Auto (ఉత్తమ తెలుగు వాయిస్)</option>
                {teVoices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => handleTest(TELUGU_SAMPLE, 'te-IN', 'profile-test-te')}
                className="shrink-0 inline-flex items-center gap-1 rounded-xl border border-[#e6b422] bg-[#fff3cc] px-3.5 py-2.5 text-xs font-extrabold text-[#5a3b00] hover:bg-[#ffe89e] active:scale-95 transition cursor-pointer whitespace-nowrap"
              >
                <Volume2 className="h-3.5 w-3.5" />
                <span>టెస్ట్</span>
              </button>
            </div>
            {teVoices.length > 0 && (
              <p className="text-[11px] font-medium text-[#4f6a5c] truncate">
                ప్రస్తుత వాయిస్: {activeTeLabel}
              </p>
            )}
            {voicesLoaded && teVoices.length === 0 && (
              <div className="rounded-xl border border-[#f0c766] bg-[#fff8e1] px-3 py-2 text-[11px] font-bold leading-snug text-[#6e4900]">
                మీ ఫోన్‌లో తెలుగు వాయిస్ లేదు. ఫోన్‌లో: Settings → Text-to-speech → Google → Install voice data → తెలుగు ఇన్‌స్టాల్ చేయండి.
              </div>
            )}
          </div>

          {/* English Voice Picker */}
          <div className="space-y-1.5">
            <label
              htmlFor="dmb-voice-en"
              className="block text-xs font-extrabold text-[#17302b]"
            >
              English Voice (Indian / Google)
            </label>
            <div className="flex items-center gap-2">
              <select
                id="dmb-voice-en"
                value={enPref}
                onChange={(e) => handleEnVoiceChange(e.target.value)}
                className="min-w-0 flex-1 rounded-xl border border-[#b9d7f5] bg-[#f4f9ff] px-3 py-2.5 text-xs font-bold text-[#17302b] focus:border-[#2466a8] focus:outline-none"
              >
                <option value="">Auto (Best Indian English)</option>
                {enVoices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => handleTest(ENGLISH_SAMPLE, 'en-IN', 'profile-test-en')}
                className="shrink-0 inline-flex items-center gap-1 rounded-xl border border-[#9ec8eb] bg-[#edf6ff] px-3.5 py-2.5 text-xs font-extrabold text-[#184f80] hover:bg-[#dceeff] active:scale-95 transition cursor-pointer whitespace-nowrap"
              >
                <Volume2 className="h-3.5 w-3.5" />
                <span>Test</span>
              </button>
            </div>
            {enVoices.length > 0 && (
              <p className="text-[11px] font-medium text-[#4f6a5c] truncate">
                Current voice: {activeEnLabel}
              </p>
            )}
          </div>
        </div>
      )}

      <p className="rounded-xl bg-[#f3faf5] px-3 py-2 text-[11px] font-semibold leading-snug text-[#35634a]">
        గమనిక: ఏదైనా సౌండ్ బాక్స్ పక్కనున్న స్పీడ్ బటన్‌తో అన్ని పాఠాలు, పాటల వేగం ఒకేసారి మారుతుంది.
      </p>
    </section>
  );
};
