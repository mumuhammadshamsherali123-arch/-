import React, { useState } from 'react';
import { POPULAR_SURAHS, HADITH_COLLECTIONS, GRAMMAR_LESSONS } from '../data/islamicData';
import { BookOpen, Search, Bookmark, Volume2, Award, FileText, CheckCircle2 } from 'lucide-react';

export const IslamicLibraryView: React.FC = () => {
  const [subTab, setSubTab] = useState<'quran' | 'hadith' | 'grammar'>('quran');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSurah, setSelectedSurah] = useState(POPULAR_SURAHS[0]);
  const [selectedHadithBook, setSelectedHadithBook] = useState(HADITH_COLLECTIONS[0]);
  const [quizScore, setQuizScore] = useState<number | null>(null);

  const filteredSurahs = POPULAR_SURAHS.filter(
    (s) =>
      s.englishName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.englishNameTranslation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.name.includes(searchTerm)
  );

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] lg:h-screen bg-slate-950 text-slate-100 overflow-y-auto p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-900 pb-4 gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-teal-400" />
            <span>Verified Islamic Learning Library</span>
          </h2>
          <p className="text-xs text-purple-300">Quran Majeed, Hadith Collections & Arabic Grammar (نحو و صرف)</p>
        </div>

        {/* Sub-tab Switcher */}
        <div className="flex items-center bg-slate-900 p-1 rounded-2xl border border-slate-800">
          <button
            onClick={() => setSubTab('quran')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              subTab === 'quran' ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            قرآن مجید (Quran)
          </button>
          <button
            onClick={() => setSubTab('hadith')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              subTab === 'hadith' ? 'bg-teal-600 text-slate-950 shadow-md font-extrabold' : 'text-slate-400 hover:text-white'
            }`}
          >
            احادیث مبارکہ (Hadith)
          </button>
          <button
            onClick={() => setSubTab('grammar')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              subTab === 'grammar' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            عربی نحو و صرف (Grammar)
          </button>
        </div>
      </div>

      {/* Quran Tab Content */}
      {subTab === 'quran' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Surah List */}
          <div className="rounded-3xl bg-slate-900/60 border border-slate-800 p-4 space-y-4 shadow-xl">
            <div className="relative">
              <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-500" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="سورہ تلاش کریں (Search Surah)..."
                className="w-full bg-slate-950 border border-slate-800 rounded-2xl pl-10 pr-4 py-3 text-xs text-slate-200 outline-none focus:border-purple-500"
              />
            </div>

            <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
              {filteredSurahs.map((surah) => (
                <button
                  key={surah.number}
                  onClick={() => setSelectedSurah(surah)}
                  className={`w-full flex items-center justify-between p-3.5 rounded-2xl transition-all ${
                    selectedSurah.number === surah.number
                      ? 'bg-gradient-to-r from-purple-900/80 to-purple-800/40 text-white border border-purple-500/40'
                      : 'bg-slate-900/80 hover:bg-slate-900 text-slate-300 border border-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-950 text-xs font-bold text-teal-400 border border-slate-800">
                      {surah.number}
                    </span>
                    <div className="text-left">
                      <div className="text-xs font-bold">{surah.englishName}</div>
                      <div className="text-[10px] text-slate-400">{surah.englishNameTranslation}</div>
                    </div>
                  </div>
                  <span className="text-xs font-arabic text-purple-300">{surah.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Surah Detail / Verses Viewer */}
          <div className="lg:col-span-2 rounded-3xl bg-slate-900/60 border border-slate-800 p-6 shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white font-arabic">{selectedSurah.name}</h3>
                <p className="text-xs text-teal-400">{selectedSurah.englishName} — {selectedSurah.englishNameTranslation}</p>
              </div>
              <div className="text-right">
                <span className="text-xs px-3 py-1 rounded-xl bg-purple-900/40 text-purple-200 border border-purple-500/30">
                  {selectedSurah.revelationType} • {selectedSurah.numberOfAyahs} Ayat
                </span>
              </div>
            </div>

            {/* Bismillah */}
            <div className="p-4 rounded-2xl bg-purple-950/30 border border-purple-500/20 text-center font-arabic text-lg text-teal-300">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </div>

            {/* Verses List */}
            <div className="space-y-4 max-h-[450px] overflow-y-auto pr-2">
              {selectedSurah.verses?.map((verse) => (
                <div key={verse.number} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between text-[11px] text-purple-300">
                    <span>Ayat #{verse.number}</span>
                    <button onClick={() => alert(`Playing audio for Ayat ${verse.number}`)} className="flex items-center gap-1 text-teal-400 hover:underline">
                      <Volume2 className="h-3.5 w-3.5" />
                      <span>تلاوت سنیں</span>
                    </button>
                  </div>
                  <div className="text-right text-lg font-arabic leading-loose text-white">
                    {verse.arabic}
                  </div>
                  <div className="text-xs text-slate-300 border-t border-slate-900 pt-2 font-medium">
                    {verse.urdu}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Hadith Tab Content */}
      {subTab === 'hadith' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rounded-3xl bg-slate-900/60 border border-slate-800 p-4 space-y-4 shadow-xl">
            <h3 className="text-sm font-bold text-white mb-2">Hadith Collections</h3>
            <div className="space-y-3">
              {HADITH_COLLECTIONS.map((book) => (
                <button
                  key={book.id}
                  onClick={() => setSelectedHadithBook(book)}
                  className={`w-full p-4 rounded-2xl text-left transition-all ${
                    selectedHadithBook.id === book.id
                      ? 'bg-gradient-to-r from-teal-900/80 to-teal-800/40 text-white border border-teal-500/40 shadow-lg'
                      : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
                  }`}
                >
                  <div className="text-sm font-bold font-arabic">{book.name}</div>
                  <div className="text-xs text-teal-300 mb-1">{book.arabicName}</div>
                  <div className="text-[10px] text-slate-400">{book.totalHadiths} Hadiths total</div>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 rounded-3xl bg-slate-900/60 border border-slate-800 p-6 shadow-xl space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <h3 className="text-lg font-bold text-white font-arabic">{selectedHadithBook.name}</h3>
              <p className="text-xs text-slate-400">{selectedHadithBook.description}</p>
            </div>

            <div className="space-y-4">
              {selectedHadithBook.sampleHadiths.map((hadith) => (
                <div key={hadith.id} className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-teal-400 font-bold">{hadith.narrator}</span>
                    <span className="px-3 py-1 rounded-xl bg-teal-500/20 text-teal-300 border border-teal-500/30 font-bold">
                      {hadith.grade}
                    </span>
                  </div>
                  <div className="text-right text-base font-arabic leading-loose text-white">
                    {hadith.textArabic}
                  </div>
                  <div className="text-xs text-slate-200 border-t border-slate-900 pt-3 leading-relaxed">
                    {hadith.textUrdu}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Grammar Tab Content */}
      {subTab === 'grammar' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rounded-3xl bg-slate-900/60 border border-slate-800 p-4 space-y-4 shadow-xl">
            <h3 className="text-sm font-bold text-white mb-2">عربی نحو و صرف اسباق</h3>
            <div className="space-y-3">
              {GRAMMAR_LESSONS.map((lesson) => (
                <div key={lesson.id} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                  <span className="text-[10px] px-2.5 py-0.5 rounded-lg bg-indigo-500/20 text-indigo-300 font-bold">
                    {lesson.category}
                  </span>
                  <h4 className="text-xs font-bold text-white">{lesson.title}</h4>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 rounded-3xl bg-slate-900/60 border border-slate-800 p-6 shadow-xl space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <h3 className="text-base font-bold text-white">Arabic Grammar Masterclass & Paradigms</h3>
              <p className="text-xs text-purple-300">Learn Nahw, Sarf, and I'rab rules with automated examples.</p>
            </div>

            {GRAMMAR_LESSONS.map((lesson) => (
              <div key={lesson.id} className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-teal-300">{lesson.title}</h4>
                  <span className="text-xs text-indigo-400 font-bold">{lesson.category}</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed font-arabic">
                  {lesson.content}
                </p>

                <div className="space-y-2 pt-2 border-t border-slate-900">
                  <div className="text-[11px] font-bold text-purple-300">مثالیں (Examples):</div>
                  {lesson.examples.map((ex, i) => (
                    <div key={i} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                      <span className="text-xs font-arabic text-teal-400">{ex.arabic}</span>
                      <span className="text-xs text-slate-300">{ex.urdu} ({ex.explanation})</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
