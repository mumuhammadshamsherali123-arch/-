import React, { useState } from 'react';
import { NavigationTab, ChatMessage, CustomBook } from './types';
import { SplashModal } from './components/SplashModal';
import { SidebarNav } from './components/SidebarNav';
import { ChatView } from './components/ChatView';
import { AndroidControlView } from './components/AndroidControlView';
import { IslamicLibraryView } from './components/IslamicLibraryView';
import { BookLibraryView } from './components/BookLibraryView';
import { UrduStudioView } from './components/UrduStudioView';
import { WebSearchMemoryView } from './components/WebSearchMemoryView';
import { ApkBuilderView } from './components/ApkBuilderView';
import { SettingsModal } from './components/SettingsModal';
import { Menu, Sparkles } from 'lucide-react';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentTab, setCurrentTab] = useState<NavigationTab>('chat');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [selectedVoice, setSelectedVoice] = useState('ur-PK');
  const [customBooks, setCustomBooks] = useState<CustomBook[]>([
    {
      id: '1',
      title: 'چشمۂ فیض (معتبر عقائد اور مسائل)',
      author: 'مولانا شمشیر أسلم',
      category: 'Islamic / دینیات',
      content: 'یہ کتاب اسلامی عقائد، اخلاقیات اور عبادات کے احکام پر مشتمل ہے۔ اس میں تمام اہم مسائل کا حل قرآن و سنت کی روشنی میں دیا گیا ہے۔',
      uploadedAt: '2026-12-01'
    }
  ]);

  const [apiKey, setApiKey] = useState('');
  const [modelId, setModelId] = useState('gemini-3.5-flash-lite');

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      text: 'السلام علیکم! میں شاہینہ (SHAHEENA) ہوں — آپ کی مضبوط دماغ اور محبت بھری ذہین معاون، جسے شمشیر أسلم (Shamsheer Aslam) نے تیار کیا ہے۔ آج میں آپ کی کیا مدد کر سکتی ہوں؟',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [isThinking, setIsThinking] = useState(false);

  const handleSendMessage = async (text: string, language: string) => {
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsThinking(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: messages.map(m => ({ role: m.role, text: m.text })),
          language,
          customBooks,
          apiKey,
          modelId
        })
      });

      const data = await response.json();
      const replyText = data.reply || 'معذرت، کوئی جواب موصول نہیں ہوا۔';

      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (error) {
      console.error(error);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: 'سرور سے رابطہ قائم کرنے میں خرابی پیش آئی۔ براہ کرم دوبارہ کوشش کریں۔',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsThinking(false);
    }
  };

  const clearHistory = () => {
    setMessages([]);
  };

  const handleAddBook = (book: CustomBook) => {
    setCustomBooks([book, ...customBooks]);
  };

  const handleDeleteBook = (id: string) => {
    setCustomBooks(customBooks.filter(b => b.id !== id));
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans">
      {showSplash && <SplashModal onEnter={() => setShowSplash(false)} />}

      {/* Sidebar Navigation */}
      <SidebarNav
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        onOpenSettings={() => setShowSettings(true)}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Header Bar */}
        <header className="flex lg:hidden items-center justify-between p-4 bg-slate-950 border-b border-slate-900">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 rounded-xl bg-slate-900 text-slate-300 hover:text-white"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-teal-400" />
            <span className="font-bold text-sm text-white">SHAHEENA <span className="text-teal-400 font-arabic">(شاہینہ)</span></span>
          </div>
          <div className="w-8" />
        </header>

        {/* Dynamic Tab Views */}
        <main className="flex-1 overflow-hidden">
          {currentTab === 'chat' && (
            <ChatView
              messages={messages}
              onSendMessage={handleSendMessage}
              onClearHistory={clearHistory}
              isThinking={isThinking}
              selectedVoice={selectedVoice}
            />
          )}
          {currentTab === 'android' && <AndroidControlView />}
          {currentTab === 'islamic' && <IslamicLibraryView />}
          {currentTab === 'book-library' && (
            <BookLibraryView
              books={customBooks}
              onAddBook={handleAddBook}
              onDeleteBook={handleDeleteBook}
            />
          )}
          {currentTab === 'urdu-studio' && <UrduStudioView />}
          {currentTab === 'web-search' && <WebSearchMemoryView />}
          {currentTab === 'apk-builder' && <ApkBuilderView />}
        </main>
      </div>

      <SettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        selectedVoice={selectedVoice}
        onSelectVoice={setSelectedVoice}
        apiKey={apiKey}
        onSaveApiKey={setApiKey}
        modelId={modelId}
        onSaveModelId={setModelId}
      />
    </div>
  );
}
