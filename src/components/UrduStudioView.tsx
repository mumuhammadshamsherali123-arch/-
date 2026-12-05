import React, { useState } from 'react';
import { PenTool, FileText, Copy, Check, Download, Sparkles } from 'lucide-react';

export const UrduStudioView: React.FC = () => {
  const [text, setText] = useState('السلام علیکم! خوش آمدید اردو تحریر اسٹوڈیو میں۔ یہاں آپ اپنی اردو تحریر، مضامین، اور خطوط لکھ سکتے ہیں اور شاہینہ سے درستگی کروا سکتے ہیں۔');
  const [copied, setCopied] = useState(false);

  const templates = [
    { title: 'مضمون: حب الوطن', content: 'وطن کی محبت ہر انسان کے دل میں فطری طور پر موجود ہوتی ہے۔ ہمیں اپنے پیارے وطن کی ترقی اور سلامتی کے لیے ہمیشہ کوشاں رہنا چاہیے۔' },
    { title: 'خط: والد کے نام', content: 'محترم ابی جان! السلام علیکم۔ امید ہے آپ خیریت سے ہوں گے۔ میری پڑھائی الحمدللہ بہت اچھی جارہی ہے۔' },
    { title: 'درخواست: رخصت برائے بیماری', content: 'بخ خدمت جناب پرنسپل صاحب، اسکول ہذا۔ مضمون: درخواست برائے رخصتِ بیماری۔ موصب گزارش ہے کہ مجھے کل سے بخار ہے...' }
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] lg:h-screen bg-slate-950 text-slate-100 overflow-y-auto p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-900 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <PenTool className="h-6 w-6 text-teal-400" />
            <span>Urdu Writing Studio (اردو تحریر اسٹوڈیو)</span>
          </h2>
          <p className="text-xs text-purple-300">Advanced Urdu Composition, Grammar Correction & Essay Drafting</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Templates Sidebar */}
        <div className="rounded-3xl bg-slate-900/60 border border-slate-800 p-4 space-y-4 shadow-xl">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <FileText className="h-4 w-4 text-purple-400" />
            <span>مشہور ٹیمپلیٹس (Templates)</span>
          </h3>
          <div className="space-y-3">
            {templates.map((tpl, i) => (
              <button
                key={i}
                onClick={() => setText(tpl.content)}
                className="w-full text-left p-4 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-purple-500/40 transition-all group"
              >
                <div className="text-xs font-bold text-teal-300 group-hover:text-teal-200 mb-1 font-arabic">{tpl.title}</div>
                <div className="text-[11px] text-slate-400 line-clamp-2 font-arabic">{tpl.content}</div>
              </button>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/20 text-xs text-purple-200 space-y-2">
            <div className="font-bold flex items-center gap-1.5 text-teal-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>شاہینہ ٹپ (Tip)</span>
            </div>
            <p className="text-[11px] text-slate-300">آپ اسٹوڈیو میں کوئی بھی عبارت لکھ کر شاہینہ چیٹ سے املائی غلطیاں درست کروا سکتے ہیں۔</p>
          </div>
        </div>

        {/* Editor Area */}
        <div className="lg:col-span-2 rounded-3xl bg-slate-900/60 border border-slate-800 p-6 shadow-xl space-y-4 flex flex-col">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">اردو ایڈیٹر (Editor)</h3>
            <div className="flex items-center gap-3">
              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-bold border border-slate-800 transition-colors"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5 text-teal-400" />}
                <span>{copied ? 'کاپی ہوگیا!' : 'کاپی کریں'}</span>
              </button>
            </div>
          </div>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={12}
            className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-5 text-base text-slate-100 placeholder-slate-500 outline-none focus:border-purple-500 font-arabic leading-loose resize-none"
            placeholder="یہاں اردو میں لکھیں..."
          />

          <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
            <span>کل الفاظ: {text.split(/\s+/).filter(Boolean).length}</span>
            <span className="text-teal-400 font-arabic">شاہینہ اردو اسٹوڈیو فعال ہے</span>
          </div>
        </div>
      </div>
    </div>
  );
};
