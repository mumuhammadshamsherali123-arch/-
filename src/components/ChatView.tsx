import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { Send, Mic, MicOff, Volume2, Sparkles, Bot, User, Trash2, Cpu, Zap, Radio, VolumeX, RadioTower } from 'lucide-react';

interface ChatViewProps {
  messages: ChatMessage[];
  onSendMessage: (text: string, language: string) => void;
  onClearHistory: () => void;
  isThinking: boolean;
  selectedVoice: string;
}

export const ChatView: React.FC<ChatViewProps> = ({
  messages,
  onSendMessage,
  onClearHistory,
  isThinking,
  selectedVoice,
}) => {
  const [input, setInput] = useState('');
  const [language, setLanguage] = useState<'ur' | 'en' | 'ar'>('ur');
  const [isListening, setIsListening] = useState(false);
  const [autoVoice, setAutoVoice] = useState(true);
  const [modelMode, setModelMode] = useState<'fast' | 'deep'>('fast');
  const wasVoiceQueryRef = useRef(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const lastSpokenMessageIdRef = useRef<string | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isThinking]);

  // Text-to-Speech (TTS) using selectedVoice
  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = selectedVoice || 'ur-PK';
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    if (messages.length > 0) {
      const lastMsg = messages[messages.length - 1];
      if (lastMsg.role === 'assistant' && lastMsg.id !== lastSpokenMessageIdRef.current) {
        if (wasVoiceQueryRef.current || autoVoice) {
          lastSpokenMessageIdRef.current = lastMsg.id;
          speakText(lastMsg.text);
          wasVoiceQueryRef.current = false;
        }
      }
    }
  }, [messages, autoVoice, selectedVoice]);

  // Voice Recognition (Speech-to-Text)
  const toggleListening = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('Speech recognition is not supported in this browser.');
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    try {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = selectedVoice || 'ur-PK';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event: any) => {
        const speechText = event.results[0][0].transcript;
        setIsListening(false);
        if (speechText.trim()) {
          wasVoiceQueryRef.current = true;
          onSendMessage(speechText.trim(), language);
        }
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      recognition.start();
    } catch (e) {
      console.error(e);
      setIsListening(false);
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isThinking) return;
    const text = input.trim();
    setInput('');
    wasVoiceQueryRef.current = false;
    onSendMessage(text, language);
  };

  const promptChips = [
    { textUrdu: 'آپ کو کس نے بنایا؟', textEng: 'Who created you?' },
    { textUrdu: 'لائبریری میں موجود کتابوں کے بارے میں بتاؤ', textEng: 'Tell me about uploaded books' },
    { textUrdu: 'Numpy aur Pandas kya hai?', textEng: 'Explain Numpy and Pandas' },
    { textUrdu: 'Neural Networks aur PyTorch ki wazahat karein', textEng: 'Explain Neural Networks' },
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] lg:h-screen bg-slate-950 text-slate-100">
      {/* Top Header Bar with SHAHEENA Glowing Voice Core Button */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-900 bg-slate-950/90 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600/20 border border-purple-500/30 text-purple-400">
            <Bot className="h-5 w-5 text-teal-400" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <span>SHAHEENA (شاہینہ)</span>
              <span className="text-[10px] bg-teal-500/20 text-teal-300 px-2 py-0.5 rounded-full border border-teal-500/30 font-arabic">
                اسمارٹ وائس کور
              </span>
            </h2>
            <p className="text-[11px] text-purple-300">Created by Shamsheer Aslam (شمشیر أسلم)</p>
          </div>
        </div>

        {/* SHAHEENA Center Glowing Voice Button */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleListening}
            className={`relative group flex items-center justify-center h-12 w-12 rounded-full transition-all shadow-xl ${
              isListening
                ? 'bg-rose-600 shadow-rose-600/80 scale-110 animate-bounce'
                : 'bg-gradient-to-tr from-purple-600 via-purple-700 to-teal-400 shadow-purple-600/50 hover:scale-105'
            }`}
            title="Shaheena Voice Mode (Tap to Talk & Hear)"
          >
            <div className="absolute inset-0 rounded-full border-2 border-teal-300/60 animate-ping pointer-events-none"></div>
            {isListening ? <MicOff className="h-6 w-6 text-white" /> : <RadioTower className="h-6 w-6 text-white animate-pulse" />}
          </button>

          <div className="hidden sm:flex items-center gap-2">
            {/* Auto Voice Toggle */}
            <button
              onClick={() => setAutoVoice(!autoVoice)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                autoVoice
                  ? 'bg-teal-500/20 text-teal-300 border-teal-500/40'
                  : 'bg-slate-900 text-slate-400 border-slate-800'
              }`}
              title="Auto Voice Response"
            >
              {autoVoice ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              <span>آٹو آواز</span>
            </button>

            {/* Language selector */}
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as any)}
              className="bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded-xl px-3 py-2 outline-none focus:border-purple-500"
            >
              <option value="ur">اردو (Urdu)</option>
              <option value="en">English</option>
              <option value="ar">العربية (Arabic)</option>
            </select>

            <button
              onClick={onClearHistory}
              title="Clear Chat"
              className="p-2 rounded-xl bg-slate-900 hover:bg-rose-950/40 text-slate-400 hover:text-rose-400 border border-slate-800 transition-colors"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Chat Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center max-w-md mx-auto space-y-6">
            <div className="relative flex items-center justify-center">
              <div className="absolute h-32 w-32 rounded-full bg-teal-500/20 animate-ping"></div>
              <div
                onClick={toggleListening}
                className="cursor-pointer h-24 w-24 rounded-3xl bg-gradient-to-tr from-purple-600 via-purple-700 to-teal-400 p-1 shadow-2xl shadow-purple-600/60 flex items-center justify-center transition-transform hover:scale-105"
              >
                <div className="h-full w-full rounded-[22px] bg-slate-950 flex items-center justify-center">
                  <RadioTower className="h-10 w-10 text-teal-400 animate-pulse" />
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white mb-2">السلام علیکم! میں شاہینہ (SHAHEENA) ہوں</h3>
              <p className="text-xs text-purple-300 mb-1">اوپر یا نیچے دیے گئے وائس بٹن کو دبا کر بات کریں!</p>
              <p className="text-[11px] text-slate-400">Developed by Shamsheer Aslam (شمشیر أسلم)</p>
            </div>

            {/* Prompt Chips */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full">
              {promptChips.map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    wasVoiceQueryRef.current = false;
                    onSendMessage(chip.textUrdu, language);
                  }}
                  className="p-3 rounded-2xl bg-slate-900/80 hover:bg-purple-950/40 border border-slate-800 hover:border-purple-500/40 text-left transition-all group"
                >
                  <div className="text-xs font-bold text-slate-200 group-hover:text-teal-300 font-arabic">
                    {chip.textUrdu}
                  </div>
                  <div className="text-[10px] text-slate-400">{chip.textEng}</div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={msg.id}
                className={`flex items-start gap-3.5 max-w-3xl ${
                  isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'
                }`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl shadow-md ${
                    isUser
                      ? 'bg-gradient-to-tr from-purple-600 to-indigo-600 text-white'
                      : 'bg-gradient-to-tr from-teal-500 to-emerald-600 text-slate-950 font-bold'
                  }`}
                >
                  {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </div>

                <div
                  className={`relative rounded-2xl px-5 py-3.5 text-sm leading-relaxed shadow-lg ${
                    isUser
                      ? 'bg-purple-900/60 text-white border border-purple-500/40 rounded-tr-none'
                      : 'bg-slate-900 text-slate-100 border border-slate-800 rounded-tl-none font-arabic'
                  }`}
                >
                  <div className="whitespace-pre-wrap">{msg.text}</div>
                  
                  {!isUser && (
                    <div className="mt-3 flex items-center justify-between pt-2 border-t border-slate-800/80 text-[10px] text-slate-400">
                      <span>{msg.timestamp}</span>
                      <button
                        onClick={() => speakText(msg.text)}
                        className="flex items-center gap-1 text-teal-400 hover:text-teal-300 transition-colors"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        <span>آواز سنیں</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}

        {isThinking && (
          <div className="flex items-center gap-3 mr-auto max-w-xs">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-500/20 text-teal-400">
              <Bot className="h-4 w-4 animate-spin" />
            </div>
            <div className="rounded-2xl rounded-tl-none bg-slate-900 border border-slate-800 px-4 py-3 text-xs text-purple-300 flex items-center gap-2">
              <Radio className="h-4 w-4 text-teal-400 animate-ping" />
              <span>شاہینہ سوچ رہی ہے (اگر معلوم نہ ہو تو دیانت داری سے بتائے گی)...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Listening Indicator overlay */}
      {isListening && (
        <div className="mx-6 mb-2 rounded-2xl bg-purple-950/80 border border-purple-500/50 p-3 flex items-center justify-between text-xs text-purple-200 shadow-lg animate-pulse">
          <div className="flex items-center gap-2.5">
            <div className="h-3 w-3 rounded-full bg-rose-500 animate-ping"></div>
            <span>شاہینہ سن رہی ہے... بولیں (Shaheena Listening...)</span>
          </div>
          <button onClick={toggleListening} className="text-rose-400 font-bold hover:underline">
            بند کریں
          </button>
        </div>
      )}

      {/* Input Form Bar */}
      <div className="p-4 bg-slate-950 border-t border-slate-900">
        <form onSubmit={handleSend} className="flex items-center gap-3 max-w-4xl mx-auto">
          <button
            type="button"
            onClick={toggleListening}
            className={`p-3.5 rounded-2xl transition-all ${
              isListening
                ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/40 animate-bounce'
                : 'bg-slate-900 text-slate-400 hover:text-teal-400 border border-slate-800'
            }`}
            title="Shaheena Voice Mode"
          >
            {isListening ? <MicOff className="h-5 w-5" /> : <RadioTower className="h-5 w-5 text-teal-400" />}
          </button>

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="شاہینہ سے کچھ بھی پوچھیں... (اگر معلوم نہ ہو تو وہ صاف بتا دے گی)"
            className="flex-1 bg-slate-900 border border-slate-800 rounded-2xl px-5 py-3.5 text-sm text-slate-100 placeholder-slate-500 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 font-arabic"
          />

          <button
            type="submit"
            disabled={!input.trim() || isThinking}
            className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-purple-600 to-teal-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-600/30 transition-all hover:from-purple-500 hover:to-teal-400 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>بھیجیں</span>
            <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
