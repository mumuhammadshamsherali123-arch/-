import React, { useState } from 'react';
import { Smartphone, Youtube, MessageCircle, Phone, Volume2, Sun, Wifi, Bluetooth, Flashlight, Clock, Settings, Play, CheckCircle2, ShieldAlert } from 'lucide-react';

export const AndroidControlView: React.FC = () => {
  const [volume, setVolume] = useState(70);
  const [brightness, setBrightness] = useState(85);
  const [wifiEnabled, setWifiEnabled] = useState(true);
  const [bluetoothEnabled, setBluetoothEnabled] = useState(true);
  const [flashlight, setFlashlight] = useState(false);
  const [youtubeQuery, setYoutubeQuery] = useState('');
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);
  const [whatsappContact, setWhatsappContact] = useState('شمسیر أسلم (Shamsheer Aslam)');
  const [whatsappMessage, setWhatsappMessage] = useState('السلام علیکم! شاہینہ کے ذریعے پیغام بھیجا گیا۔');
  const [whatsappStatus, setWhatsappStatus] = useState<string | null>(null);
  const [securityModal, setSecurityModal] = useState<{ action: string; title: string } | null>(null);

  const apps = [
    { name: 'YouTube', icon: Youtube, color: 'text-rose-500 bg-rose-500/10', action: () => setPlayingVideo('Quran & Nasheed Playlist') },
    { name: 'WhatsApp', icon: MessageCircle, color: 'text-emerald-500 bg-emerald-500/10', action: () => alert('[DEMO] Opening WhatsApp chat...') },
    { name: 'Phone Calls', icon: Phone, color: 'text-teal-400 bg-teal-500/10', action: () => setSecurityModal({ title: 'Make Phone Call', action: 'Initiating secure call to contact...' }) },
    { name: 'Camera', icon: Smartphone, color: 'text-purple-400 bg-purple-500/10', action: () => alert('[DEMO] Camera intent launched.') },
    { name: 'Settings', icon: Settings, color: 'text-blue-400 bg-blue-500/10', action: () => alert('[DEMO] Opening Android System Settings...') },
    { name: 'Clock & Alarms', icon: Clock, color: 'text-amber-400 bg-amber-500/10', action: () => alert('[DEMO] Opening Clock App & Alarms...') }
  ];

  const handleExecuteWhatsApp = () => {
    setSecurityModal({
      title: 'WhatsApp Automated Message',
      action: `Sending message to ${whatsappContact}: "${whatsappMessage}"`
    });
  };

  const confirmAction = () => {
    setWhatsappStatus('ڈیمو: یہ ویب ورژن ہے، کوئی میسج نہیں بھیجا گیا۔ (Demo only - no message was sent. Real sending needs the native Android app.)');
    setSecurityModal(null);
    setTimeout(() => setWhatsappStatus(null), 5000);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] lg:h-screen bg-slate-950 text-slate-100 overflow-y-auto p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-900 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Smartphone className="h-6 w-6 text-teal-400" />
            <span>Android Native Automation & Control HUD</span>
          </h2>
          <p className="text-xs text-purple-300">Full Device Integration, Accessibility Hooks & Intent Execution</p>
        </div>
        <div className="text-xs px-3 py-1 rounded-xl bg-purple-900/40 border border-purple-500/30 text-purple-200">
          API Level 34 • Android 14
        </div>
      </div>

      {whatsappStatus && (
        <div className="rounded-2xl bg-emerald-950/80 border border-emerald-500/50 p-4 flex items-center gap-3 text-emerald-300 shadow-lg">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
          <span className="text-xs font-bold">{whatsappStatus}</span>
        </div>
      )}

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: App Launcher & YouTube Smart Control */}
        <div className="lg:col-span-2 space-y-6">
          {/* App Launcher Grid */}
          <div className="rounded-3xl bg-slate-900/60 border border-slate-800 p-6 shadow-xl">
            <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <Smartphone className="h-4 w-4 text-teal-400" />
              <span>Installed Apps & Quick Intent Launcher</span>
            </h3>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
              {apps.map((app, idx) => {
                const Icon = app.icon;
                return (
                  <button
                    key={idx}
                    onClick={app.action}
                    className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-purple-500/40 transition-all group"
                  >
                    <div className={`p-3.5 rounded-2xl ${app.color} transition-transform group-hover:scale-110`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-medium text-slate-300">{app.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* YouTube Smart Control & Playback */}
          <div className="rounded-3xl bg-slate-900/60 border border-slate-800 p-6 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Youtube className="h-5 w-5 text-rose-500" />
              <span>YouTube Smart Search & Playback Control</span>
            </h3>
            <div className="flex gap-3">
              <input
                type="text"
                value={youtubeQuery}
                onChange={(e) => setYoutubeQuery(e.target.value)}
                placeholder="یوٹیوب پر کوئی نعت یا تلاوت سرچ کریں... (e.g. Surah Rahman Tilawat)"
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-200 focus:border-rose-500 outline-none"
              />
              <button
                onClick={() => setPlayingVideo(youtubeQuery || 'Quran Recitation')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-all shadow-lg shadow-rose-600/30"
              >
                <Play className="h-4 w-4" />
                <span>پلے کریں</span>
              </button>
            </div>

            {playingVideo && (
              <div className="rounded-2xl bg-slate-950 border border-rose-500/30 p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-xl bg-rose-500/20 flex items-center justify-center text-rose-500">
                    <Youtube className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">Playing: {playingVideo}</div>
                    <div className="text-[10px] text-slate-400">Intent: vnd.youtube://search?q={encodeURIComponent(playingVideo)}</div>
                  </div>
                </div>
                <button
                  onClick={() => setPlayingVideo(null)}
                  className="text-xs text-rose-400 hover:underline font-bold"
                >
                  بند کریں (Stop)
                </button>
              </div>
            )}
          </div>

          {/* WhatsApp Automation */}
          <div className="rounded-3xl bg-slate-900/60 border border-slate-800 p-6 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-emerald-500" />
              <span>WhatsApp Messaging & Call Automation</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">رابطہ منتخب کریں (Select Contact)</label>
                <select
                  value={whatsappContact}
                  onChange={(e) => setWhatsappContact(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 outline-none focus:border-emerald-500"
                >
                  <option value="شمسیر أسلم (Shamsheer Aslam)">شمسیر أسلم (Shamsheer Aslam)</option>
                  <option value="والد صاحب (Father)">والد صاحب (Father)</option>
                  <option value="دوست (Friend)">دوست (Friend)</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">پیغام کا متن (Message Text)</label>
                <input
                  type="text"
                  value={whatsappMessage}
                  onChange={(e) => setWhatsappMessage(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 outline-none focus:border-emerald-500"
                />
              </div>
            </div>
            <button
              onClick={handleExecuteWhatsApp}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-lg shadow-emerald-600/30"
            >
              <MessageCircle className="h-4 w-4" />
              <span>واٹس ایپ پر پیغام بھیجیں (Send WhatsApp)</span>
            </button>
          </div>
        </div>

        {/* Right Col: System Sliders & Hardware Controls */}
        <div className="space-y-6">
          <div className="rounded-3xl bg-slate-900/60 border border-slate-800 p-6 shadow-xl space-y-6">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Settings className="h-4 w-4 text-purple-400" />
              <span>System Toggles & Sliders</span>
            </h3>

            {/* Volume Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-300">
                <span className="flex items-center gap-1.5"><Volume2 className="h-3.5 w-3.5 text-teal-400" /> رنگ ٹون / والیوم</span>
                <span className="font-bold text-teal-400">{volume}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="w-full accent-teal-400 bg-slate-950 rounded-lg h-2"
              />
            </div>

            {/* Brightness Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-300">
                <span className="flex items-center gap-1.5"><Sun className="h-3.5 w-3.5 text-amber-400" /> اسکرین برائٹنس</span>
                <span className="font-bold text-amber-400">{brightness}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={brightness}
                onChange={(e) => setBrightness(Number(e.target.value))}
                className="w-full accent-amber-400 bg-slate-950 rounded-lg h-2"
              />
            </div>

            {/* Toggles Grid */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => setWifiEnabled(!wifiEnabled)}
                className={`p-3 rounded-2xl border flex flex-col items-center gap-2 transition-all ${
                  wifiEnabled
                    ? 'bg-purple-900/40 border-purple-500/50 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-500'
                }`}
              >
                <Wifi className="h-5 w-5" />
                <span className="text-[11px] font-medium">Wi-Fi</span>
              </button>

              <button
                onClick={() => setBluetoothEnabled(!bluetoothEnabled)}
                className={`p-3 rounded-2xl border flex flex-col items-center gap-2 transition-all ${
                  bluetoothEnabled
                    ? 'bg-purple-900/40 border-purple-500/50 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-500'
                }`}
              >
                <Bluetooth className="h-5 w-5" />
                <span className="text-[11px] font-medium">Bluetooth</span>
              </button>

              <button
                onClick={() => setFlashlight(!flashlight)}
                className={`p-3 rounded-2xl border flex flex-col items-center gap-2 transition-all ${
                  flashlight
                    ? 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                    : 'bg-slate-950 border-slate-800 text-slate-500'
                }`}
              >
                <Flashlight className="h-5 w-5" />
                <span className="text-[11px] font-medium">Flashlight</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Security Confirmation Modal */}
      {securityModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
          <div className="w-full max-w-md rounded-3xl bg-slate-900 border border-purple-500/40 p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-amber-400">
              <ShieldAlert className="h-6 w-6" />
              <h3 className="text-base font-bold text-white">Security Confirmation Required</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              SHAHEENA is requesting authorization to execute: <strong className="text-teal-300">{securityModal.title}</strong>
            </p>
            <div className="rounded-xl bg-slate-950 p-3 text-xs text-purple-200 border border-slate-800 font-mono">
              {securityModal.action}
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setSecurityModal(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold hover:bg-slate-700"
              >
                منسوخ کریں (Cancel)
              </button>
              <button
                onClick={confirmAction}
                className="px-6 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-teal-500 text-white text-xs font-bold shadow-lg shadow-purple-600/30 hover:from-purple-500 hover:to-teal-400"
              >
                تصدیق کریں (Authorize)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
