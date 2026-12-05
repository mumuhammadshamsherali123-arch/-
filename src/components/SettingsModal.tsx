import React, { useState } from 'react';
import { X, User, Sparkles, Shield, Cpu, Volume2, Check, Key, Sliders } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedVoice: string;
  onSelectVoice: (voice: string) => void;
  apiKey: string;
  onSaveApiKey: (key: string) => void;
  modelId: string;
  onSaveModelId: (model: string) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  selectedVoice,
  onSelectVoice,
  apiKey,
  onSaveApiKey,
  modelId,
  onSaveModelId,
}) => {
  const [tempApiKey, setTempApiKey] = useState(apiKey);
  const [tempModelId, setTempModelId] = useState(modelId);
  const [previewing, setPreviewing] = useState<string | null>(null);
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const voices = [
    { id: 'ur-PK', name: 'اردو فصیح (Urdu - Pakistan)', sample: 'السلام علیکم! میں شاہینہ ہوں، آپ کی ذاتی ذہین معاون۔' },
    { id: 'ar-SA', name: 'العربية الفصحى (Arabic - Saudi Arabia)', sample: 'مرحباً بك! أنا شاهينة، مذكرك الذكي والشخصي.' },
    { id: 'en-US', name: 'English (US - Natural Persona)', sample: 'Hello! I am Shahina, your personal AI companion.' }
  ];

  const modelsList = [
    'gemini-3.5-flash-lite',
    'gemini-2.5-flash',
    'gemini-2.5-pro',
    'gemini-1.5-flash',
    'gemini-1.5-pro'
  ];

  const previewVoice = (voiceId: string, sampleText: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(sampleText);
    utterance.lang = voiceId;
    utterance.rate = 0.95;
    setPreviewing(voiceId);
    utterance.onend = () => setPreviewing(null);
    window.speechSynthesis.speak(utterance);
  };

  const handleSaveAll = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveApiKey(tempApiKey.trim());
    onSaveModelId(tempModelId.trim() || 'gemini-3.5-flash-lite');
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 overflow-y-auto">
      <div className="relative w-full max-w-lg rounded-3xl bg-slate-900 border border-purple-500/40 p-8 shadow-2xl space-y-6 my-8">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-4 border-b border-slate-800 pb-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-purple-600 to-teal-400 p-0.5 shadow-lg">
            <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-slate-950">
              <Sparkles className="h-6 w-6 text-teal-400" />
            </div>
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">SHAHEENA <span className="text-teal-400">(شاہینہ)</span></h2>
            <p className="text-xs text-purple-300">API Key, Model ID & Voice Settings</p>
          </div>
        </div>

        {/* Creator Card */}
        <div className="rounded-2xl bg-gradient-to-r from-purple-950/40 to-teal-950/30 p-4 border border-purple-500/30 text-center space-y-1">
          <div className="flex items-center justify-center gap-1.5 text-xs text-purple-300">
            <User className="h-4 w-4 text-teal-400" />
            <span>Lead Developer & Creator</span>
          </div>
          <div className="text-base font-bold text-white">Shamsheer Aslam</div>
          <div className="text-xs font-arabic text-teal-300">شمشیر أسلم</div>
        </div>

        {savedSuccess && (
          <div className="p-3 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 text-xs text-emerald-300 font-bold text-center animate-bounce">
            سیٹنگز کامیابی سے محفوظ ہو گئیں!
          </div>
        )}

        <form onSubmit={handleSaveAll} className="space-y-5">
          {/* API Key Configuration */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-200 flex items-center gap-2">
              <Key className="h-4 w-4 text-teal-400" />
              <span>Gemini API Key (اے پی آئی کی)</span>
            </label>
            <input
              type="password"
              value={tempApiKey}
              onChange={(e) => setTempApiKey(e.target.value)}
              placeholder="AIzaSy..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-200 outline-none focus:border-purple-500 font-mono"
            />
            <p className="text-[10px] text-slate-400">اپنا Gemini API Key یہاں درج کریں تاکہ شاہینہ آپ کی کی کے ذریعے جواب دے سکے۔</p>
          </div>

          {/* Model ID Configuration */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-200 flex items-center gap-2">
              <Cpu className="h-4 w-4 text-purple-400" />
              <span>Model ID (ماڈل آئی ڈی منتخب یا درج کریں)</span>
            </label>
            <input
              type="text"
              value={tempModelId}
              onChange={(e) => setTempModelId(e.target.value)}
              placeholder="gemini-3.5-flash-lite"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-200 outline-none focus:border-purple-500 font-mono"
            />
            <div className="flex flex-wrap gap-1.5 pt-1">
              {modelsList.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setTempModelId(m)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-mono border transition-colors ${
                    tempModelId === m ? 'bg-purple-600 border-purple-500 text-white' : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Voice Selection & Preview */}
          <div className="space-y-3 pt-2 border-t border-slate-800">
            <label className="text-xs font-bold text-slate-200 block flex items-center gap-2">
              <Volume2 className="h-4 w-4 text-teal-400" />
              <span>آواز کا انتخاب کریں (Voice Persona & Preview)</span>
            </label>
            <div className="space-y-2">
              {voices.map((v) => {
                const isSelected = selectedVoice === v.id;
                return (
                  <div
                    key={v.id}
                    className={`p-3.5 rounded-2xl border flex items-center justify-between transition-all ${
                      isSelected
                        ? 'bg-purple-900/40 border-purple-500 text-white shadow-lg'
                        : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex-1 cursor-pointer" onClick={() => onSelectVoice(v.id)}>
                      <div className="text-xs font-bold flex items-center gap-2">
                        <span>{v.name}</span>
                        {isSelected && <Check className="h-3.5 w-3.5 text-teal-400" />}
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{v.sample}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => previewVoice(v.id, v.sample)}
                      className="ml-3 px-3 py-1.5 rounded-xl bg-teal-600/20 hover:bg-teal-600/30 text-teal-300 text-xs font-bold border border-teal-500/30 transition-colors flex items-center gap-1"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      <span>{previewing === v.id ? 'سن رہے ہیں...' : 'آواز سنیں'}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-teal-500 text-white font-bold text-xs shadow-lg shadow-purple-600/30 hover:from-purple-500 hover:to-teal-400 transition-all"
            >
              محفوظ کریں (Save Settings)
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
