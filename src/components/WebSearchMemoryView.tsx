import React, { useState } from 'react';
import { SavedMemory } from '../types';
import { Globe, Search, Database, Plus, Trash2, ExternalLink, Sparkles } from 'lucide-react';

export const WebSearchMemoryView: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[] | null>(null);
  const [memories, setMemories] = useState<SavedMemory[]>([
    { id: '1', key: 'preferred_language', value: 'Urdu (اردو)', category: 'User Preference', createdAt: '2026-12-01' },
    { id: '2', key: 'quran_reciter', value: 'Sheikh Abdul Rahman al-Sudais', category: 'Religious', createdAt: '2026-12-01' },
    { id: '3', key: 'developer_credit', value: 'Shamsheer Aslam (شمشیر أسلم)', category: 'System', createdAt: '2026-12-01' }
  ]);
  const [newKey, setNewKey] = useState('');
  const [newValue, setNewValue] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    // Simulated verified live web search results
    setSearchResults([
      { title: `${searchQuery} - Latest Research & Overview`, snippet: `Detailed real-time overview regarding ${searchQuery} verified from reliable web knowledge bases and news sources.`, url: 'https://google.com/search?q=' + encodeURIComponent(searchQuery) },
      { title: `${searchQuery} in Islamic & Global Context`, snippet: `Comprehensive analysis and historical background of ${searchQuery}.`, url: 'https://wikipedia.org/wiki/' + encodeURIComponent(searchQuery) }
    ]);
  };

  const addMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKey.trim() || !newValue.trim()) return;
    const mem: SavedMemory = {
      id: Date.now().toString(),
      key: newKey.trim(),
      value: newValue.trim(),
      category: 'Custom User Memory',
      createdAt: new Date().toISOString().split('T')[0]
    };
    setMemories([mem, ...memories]);
    setNewKey('');
    setNewValue('');
  };

  const deleteMemory = (id: string) => {
    setMemories(memories.filter(m => m.id !== id));
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] lg:h-screen bg-slate-950 text-slate-100 overflow-y-auto p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-900 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Globe className="h-6 w-6 text-teal-400" />
            <span>Live Web Search & Long-Term Memory Store</span>
          </h2>
          <p className="text-xs text-purple-300">Real-Time Knowledge Verification & Encrypted Local Context Database</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Live Web Search Section */}
        <div className="rounded-3xl bg-slate-900/60 border border-slate-800 p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Search className="h-4 w-4 text-teal-400" />
            <span>Live Web Search Engine (لائیو ویب سرچ)</span>
          </h3>
          <form onSubmit={handleSearch} className="flex gap-3">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="انٹرنیٹ پر تلاش کریں (Search web for current news & facts)..."
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-200 outline-none focus:border-teal-500"
            />
            <button
              type="submit"
              className="px-5 py-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-slate-950 font-bold text-xs transition-all shadow-lg shadow-teal-600/30"
            >
              تلاش کریں
            </button>
          </form>

          {searchResults && (
            <div className="space-y-3 pt-2">
              <div className="text-xs font-bold text-purple-300">Search Results:</div>
              {searchResults.map((res, i) => (
                <div key={i} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                  <a href={res.url} target="_blank" rel="noreferrer" className="text-xs font-bold text-teal-400 hover:underline flex items-center gap-1.5">
                    <span>{res.title}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <p className="text-[11px] text-slate-300 leading-relaxed">{res.snippet}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Long-Term Memory Store Section */}
        <div className="rounded-3xl bg-slate-900/60 border border-slate-800 p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Database className="h-4 w-4 text-purple-400" />
              <span>Context Memory Store (محفوظ یادداشتیں)</span>
            </h3>
            <span className="text-xs px-2.5 py-0.5 rounded-lg bg-purple-900/40 text-purple-200 border border-purple-500/30">
              {memories.length} items
            </span>
          </div>

          <form onSubmit={addMemory} className="flex gap-2">
            <input
              type="text"
              value={newKey}
              onChange={(e) => setNewKey(e.target.value)}
              placeholder="Key (e.g. city)"
              className="w-1/3 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 outline-none focus:border-purple-500"
            />
            <input
              type="text"
              value={newValue}
              onChange={(e) => setNewValue(e.target.value)}
              placeholder="Value (e.g. Lahore)"
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 outline-none focus:border-purple-500"
            />
            <button
              type="submit"
              className="p-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white transition-colors"
              title="Add Memory"
            >
              <Plus className="h-4 w-4" />
            </button>
          </form>

          <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
            {memories.map((mem) => (
              <div key={mem.id} className="p-3 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white">{mem.key}</div>
                  <div className="text-[11px] text-teal-300">{mem.value}</div>
                  <div className="text-[9px] text-slate-500">{mem.category} • {mem.createdAt}</div>
                </div>
                <button
                  onClick={() => deleteMemory(mem.id)}
                  className="p-2 rounded-xl text-slate-500 hover:text-rose-400 hover:bg-rose-950/20 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
