import React from 'react';
import { Sparkles, Shield, Cpu, ArrowRight } from 'lucide-react';

interface SplashModalProps {
  onEnter: () => void;
}

export const SplashModal: React.FC<SplashModalProps> = ({ onEnter }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-xl p-4">
      <div className="relative w-full max-w-lg rounded-3xl bg-gradient-to-b from-purple-950/80 via-slate-900 to-slate-950 p-8 border border-purple-500/30 shadow-2xl shadow-purple-900/50 text-center overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-purple-600/30 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-teal-500/30 rounded-full blur-3xl pointer-events-none"></div>

        {/* Floating Avatar / Icon */}
        <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-tr from-purple-600 to-teal-400 p-1 shadow-lg shadow-purple-500/40 animate-pulse">
          <div className="flex h-full w-full items-center justify-center rounded-2xl bg-slate-950">
            <Sparkles className="h-12 w-12 text-teal-400" />
          </div>
        </div>

        <h1 className="text-3xl font-extrabold tracking-wider text-white mb-2">
          SHAHEENA <span className="text-teal-400">(شاہینہ)</span>
        </h1>
        <p className="text-sm font-medium text-purple-300 mb-6">
          Your Personal AI Companion | آپ کی ذاتی ذہین معاون
        </p>

        <div className="rounded-2xl bg-slate-900/80 p-4 border border-slate-800 mb-6 text-left space-y-2">
          <div className="flex items-center gap-3 text-xs text-slate-300">
            <Cpu className="h-4 w-4 text-teal-400 shrink-0" />
            <span>Universal AI Intelligence & Model Routing</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-300">
            <Shield className="h-4 w-4 text-purple-400 shrink-0" />
            <span>Verified Islamic Library & Android Auto-Tasks</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-300">
            <Sparkles className="h-4 w-4 text-teal-400 shrink-0" />
            <span>Full Urdu/Arabic RTL & Voice Support</span>
          </div>
        </div>

        <div className="mb-6 py-2 px-4 rounded-xl bg-purple-900/20 border border-purple-500/20 text-xs text-purple-200">
          Created by <strong className="text-teal-300">Shamsheer Aslam (شمشیر أسلم)</strong>
        </div>

        <button
          onClick={onEnter}
          className="group relative inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-purple-600 via-purple-700 to-teal-500 px-8 py-4 text-base font-bold text-white shadow-lg shadow-purple-600/40 transition-all duration-300 hover:from-purple-500 hover:to-teal-400 hover:shadow-teal-500/50 active:scale-95"
        >
          <span>Get Started / شروع کریں</span>
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
};
