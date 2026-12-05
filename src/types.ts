export type NavigationTab = 'chat' | 'android' | 'islamic' | 'book-library' | 'urdu-studio' | 'web-search' | 'apk-builder';

export type AppId = 
  | 'home' 
  | 'shahina' 
  | 'youtube' 
  | 'browser' 
  | 'phone' 
  | 'messages' 
  | 'camera' 
  | 'music' 
  | 'clock' 
  | 'notes' 
  | 'calculator'
  | 'settings';

export type ShahinaEmotion = 'loving' | 'blushing' | 'happy' | 'caring' | 'playful' | 'excited';

export interface ChatMessage {
  id: string;
  role?: 'user' | 'assistant';
  sender?: 'user' | 'shahina';
  text: string;
  timestamp: string;
  isStreaming?: boolean;
  emotion?: ShahinaEmotion;
  thought?: string;
  actionExecuted?: string;
  actionsCount?: number;
}

export type MobileActionType =
  | 'OPEN_APP'
  | 'SEARCH_YOUTUBE'
  | 'PLAY_YOUTUBE_VIDEO'
  | 'BROWSE_WEB'
  | 'PIN_TAB'
  | 'UNPIN_TAB'
  | 'SIGN_UP_FORM'
  | 'SET_ALARM'
  | 'SET_TIMER'
  | 'TAKE_SELFIE'
  | 'TAKE_SCREENSHOT'
  | 'PLAY_MUSIC'
  | 'PAUSE_MUSIC'
  | 'NEXT_SONG'
  | 'PREV_SONG'
  | 'WRITE_NOTE'
  | 'SEND_MESSAGE'
  | 'MAKE_CALL'
  | 'CALCULATE'
  | 'TOGGLE_SETTING'
  | 'SET_VOLUME'
  | 'SET_BRIGHTNESS'
  | 'LOCK_SCREEN'
  | 'SYSTEM_OPTIMIZE'
  | 'OPEN_CONTROL_CENTER';

export interface MobileAction {
  type: MobileActionType;
  payload: any;
}

export interface YouTubeVideo {
  id: string;
  title: string;
  channel: string;
  views: string;
  duration: string;
  thumbnail: string;
  videoId: string;
  category: 'romantic' | 'qawwali' | 'naat' | 'tech' | 'trending';
  description?: string;
}

export interface PinnedTab {
  id: string;
  title: string;
  url: string;
  favicon?: string;
  pinned: boolean;
}

export interface AlarmItem {
  id: string;
  time: string;
  label: string;
  enabled: boolean;
  repeat: string;
}

export interface TimerItem {
  id: string;
  label: string;
  totalSeconds: number;
  remainingSeconds: number;
  running: boolean;
}

export interface NoteItem {
  id: string;
  title: string;
  content: string;
  date: string;
  pinned?: boolean;
}

export interface SmsThread {
  id: string;
  contactName: string;
  phoneNumber: string;
  avatarColor: string;
  messages: {
    id: string;
    sender: 'me' | 'them';
    text: string;
    time: string;
  }[];
}

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  date: string;
  isScreenshot?: boolean;
}

export interface PhoneSettings {
  flashlight: boolean;
  wifi: boolean;
  bluetooth: boolean;
  airplaneMode: boolean;
  dnd: boolean;
  mobileData: boolean;
  location: boolean;
  autoRotate: boolean;
  volume: number;
  brightness: number;
  wallpaper: string;
  voiceEnabled: boolean;
  naturalVoice: boolean;
  voicePersona: 'Kore' | 'Zephyr';
  alwaysOnVoice?: boolean;
}

export interface Surah {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: 'Meccan' | 'Medinan';
  verses?: { number: number; arabic: string; urdu: string }[];
}

export interface HadithBook {
  id: string;
  name: string;
  arabicName: string;
  totalHadiths: number;
  description: string;
  sampleHadiths: { id: number; textUrdu: string; textArabic: string; grade: string; narrator: string }[];
}

export interface GrammarLesson {
  id: string;
  title: string;
  category: 'Nahw (نحو)' | 'Sarf (صرف)' | 'I\'rab (إعراب)';
  content: string;
  examples: { arabic: string; urdu: string; explanation: string }[];
}

export interface SavedMemory {
  id: string;
  key: string;
  value: string;
  category: string;
  createdAt: string;
}

export interface CustomBook {
  id: string;
  title: string;
  author: string;
  category: string;
  content: string;
  uploadedAt: string;
}

