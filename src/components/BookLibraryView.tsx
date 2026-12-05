import React, { useState } from 'react';
import { CustomBook } from '../types';
import { BookOpen, Upload, Trash2, FileText, CheckCircle2, Sparkles, Search } from 'lucide-react';

interface BookLibraryViewProps {
  books: CustomBook[];
  onAddBook: (book: CustomBook) => void;
  onDeleteBook: (id: string) => void;
}

export const BookLibraryView: React.FC<BookLibraryViewProps> = ({ books, onAddBook, onDeleteBook }) => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState('Islamic / دینیات');
  const [content, setContent] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string || '';
      setTitle(file.name.replace(/\.[^/.]+$/, ""));
      setContent(text);
      setAuthor('Uploaded Document');
    };
    reader.readAsText(file);
  };

  const handleSaveBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    const newBook: CustomBook = {
      id: Date.now().toString(),
      title: title.trim(),
      author: author.trim() || 'Unknown',
      category,
      content: content.trim(),
      uploadedAt: new Date().toLocaleDateString()
    };
    onAddBook(newBook);
    setTitle('');
    setAuthor('');
    setContent('');
    setSuccessMsg('کتاب کامیابی سے لائبریری میں محفوظ کردی گئی! اب شاہینہ اس سے رہنمائی لے گی۔');
    setTimeout(() => setSuccessMsg(null), 5000);
  };

  const filteredBooks = books.filter(b => 
    b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] lg:h-screen bg-slate-950 text-slate-100 overflow-y-auto p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-900 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-teal-400" />
            <span>PDF & Custom Book Library (کتابوں کی لائبریری)</span>
          </h2>
          <p className="text-xs text-purple-300">Train Shahina with your personal PDF books, notes & religious texts</p>
        </div>
      </div>

      {successMsg && (
        <div className="rounded-2xl bg-emerald-950/80 border border-emerald-500/50 p-4 flex items-center gap-3 text-emerald-300 shadow-lg">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
          <span className="text-xs font-bold">{successMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload Form */}
        <div className="rounded-3xl bg-slate-900/60 border border-slate-800 p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Upload className="h-4 w-4 text-teal-400" />
            <span>نئی کتاب یا PDF اپ لوڈ کریں</span>
          </h3>

          <div className="space-y-3">
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Select Text / PDF File</label>
              <input
                type="file"
                accept=".txt,.md,.pdf,.json"
                onChange={handleFileUpload}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 file:mr-4 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-purple-600 file:text-white hover:file:bg-purple-500"
              />
            </div>

            <form onSubmit={handleSaveBook} className="space-y-3">
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">کتاب کا نام (Title)</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="مثال: احکامِ شریعت یا نوٹس"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="text-[11px] text-slate-400 block mb-1">مصنف / مؤلف (Author)</label>
                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="مصنف کا نام"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="text-[11px] text-slate-400 block mb-1">زمرہ (Category)</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 outline-none focus:border-purple-500"
                >
                  <option value="Islamic / دینیات">دینیات و فقہ (Islamic)</option>
                  <option value="Literature / ادب">ادب و شاعری (Literature)</option>
                  <option value="General / معلوماتی">جنرل نالج (General)</option>
                  <option value="Personal Notes / ذاتی نوٹس">ذاتی نوٹس (Personal Notes)</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] text-slate-400 block mb-1">کتاب کا متن یا مواد (Content)</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={6}
                  placeholder="یہاں کتاب کا متن پیسٹ کریں..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 outline-none focus:border-purple-500 font-arabic resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={!title.trim() || !content.trim()}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-teal-500 text-white font-bold text-xs shadow-lg shadow-purple-600/30 hover:from-purple-500 hover:to-teal-400 transition-all disabled:opacity-50"
              >
                لائبریری میں محفوظ کریں
              </button>
            </form>
          </div>
        </div>

        {/* Library Books List */}
        <div className="lg:col-span-2 rounded-3xl bg-slate-900/60 border border-slate-800 p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <FileText className="h-4 w-4 text-purple-400" />
              <span>محفوظ شدہ کتابیں ({books.length})</span>
            </h3>
            <div className="relative w-64">
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-500" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="لائبریری میں تلاش کریں..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200 outline-none focus:border-purple-500"
              />
            </div>
          </div>

          <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
            {filteredBooks.length === 0 ? (
              <div className="text-center py-16 text-slate-500 text-xs">
                کوئی کتاب یا دستاویز موجود نہیں۔ بائیں طرف سے اپ لوڈ کریں۔
              </div>
            ) : (
              filteredBooks.map((book) => (
                <div key={book.id} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white">{book.title}</h4>
                      <p className="text-[11px] text-teal-400">Author: {book.author} • {book.category}</p>
                    </div>
                    <button
                      onClick={() => onDeleteBook(book.id)}
                      className="p-2 rounded-xl text-slate-500 hover:text-rose-400 hover:bg-rose-950/20 transition-colors"
                      title="Delete Book"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-xs text-slate-300 line-clamp-3 font-arabic leading-relaxed">
                    {book.content}
                  </p>
                  <div className="text-[10px] text-slate-500 pt-1 border-t border-slate-900">
                    Uploaded: {book.uploadedAt} • Words: {book.content.split(/\s+/).length}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
