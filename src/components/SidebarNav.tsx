import React from 'react';
import { NavigationTab } from '../types';
import { MessageSquareCode, Smartphone, BookOpen, PenTool, Globe, Download, Settings, Sparkles, User } from 'lucide-react';

interface SidebarNavProps {
  currentTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
  onOpenSettings: () => void;
  isOpen: boolean;
  onClose: () => void;
}

export const SidebarNav: React.FC<SidebarNavProps> = ({
  currentTab,
  onSelectTab,
  onOpenSettings,
  isOpen,
  onClose,
}) => {
  const navItems = [
    { id: 'chat' as NavigationTab, labelUrdu: 'چ্যাট ود شاہینہ', labelEng: 'AI Chat Companion', icon: MessageSquareCode },
    { id: 'android' as NavigationTab, labelUrdu: 'اینڈرائیڈ کنٹرولز', labelEng: 'Android Automation', icon: Smartphone },
    { id: 'islamic' as NavigationTab, labelUrdu: 'اسلامی لائبریری', labelEng: 'Islamic Library', icon: BookOpen },
    { id: 'book-library' as NavigationTab, labelUrdu: 'کتابوں کی لائبریری (PDF)', labelEng: 'PDF & Book Library', icon: BookOpen },
    { id: 'urdu-studio' as NavigationTab, labelUrdu: 'اردو تحریر اسٹوڈیو', labelEng: 'Urdu Writing Studio', icon: PenTool },
    { id: 'web-search' as NavigationTab, labelUrdu: 'لائیو ویب اور یادداشت', labelEng: 'Live Web & Memory', icon: Globe },
    { id: 'apk-builder' as NavigationTab, labelUrdu: 'اے پی کے بلڈر', labelEng: 'APK & Android Studio', icon: Download },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        ></div>
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-slate-950 border-r border-purple-900/40 transition-transform duration-300 lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* App Header / Brand */}
        <div className="flex items-center gap-3 p-6 border-b border-slate-900 bg-gradient-to-r from-purple-950/50 to-slate-950">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-tr from-purple-600 to-teal-400 p-0.5 shadow-md shadow-purple-600/30">
            <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-slate-950">
              <Sparkles className="h-5 w-5 text-teal-400" />
            </div>
          </div>
          <div>
            <h2 className="text-lg font-bold text-white tracking-wide">
              SHAHEENA <span className="text-teal-400 text-sm">(شاہینہ)</span>
            </h2>
            <p className="text-[11px] text-purple-300 font-medium">Personal AI Companion</p>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelectTab(item.id);
                  onClose();
                }}
                className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-200 group ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-900/80 to-purple-800/40 text-white border border-purple-500/40 shadow-lg shadow-purple-900/30'
                    : 'text-slate-400 hover:bg-slate-900/60 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`p-2 rounded-xl transition-colors ${
                      isActive ? 'bg-teal-500/20 text-teal-400' : 'bg-slate-900 text-slate-400 group-hover:text-purple-400'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-bold font-arabic">{item.labelUrdu}</div>
                    <div className="text-[11px] text-slate-400">{item.labelEng}</div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Creator Attribution & Settings Footer */}
        <div className="p-4 border-t border-slate-900 bg-slate-950/80 space-y-3">
          <button
            onClick={onOpenSettings}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-900/80 hover:bg-slate-900 text-slate-300 hover:text-white transition-colors border border-slate-800"
          >
            <Settings className="h-4 w-4 text-purple-400" />
            <span className="text-xs font-medium">Settings & About</span>
          </button>

          <div className="rounded-xl bg-gradient-to-r from-purple-950/40 to-teal-950/20 p-3 border border-purple-500/20 text-center">
            <div className="flex items-center justify-center gap-1.5 text-[10px] text-purple-300 mb-0.5">
              <User className="h-3 w-3 text-teal-400" />
              <span>Developed by</span>
            </div>
            <div className="text-xs font-bold text-white">Shamsheer Aslam</div>
            <div className="text-[10px] text-teal-400 font-arabic">شمشیر أسلم</div>
          </div>
        </div>
      </aside>
    </>
  );
};
