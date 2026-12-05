import React, { useState } from 'react';
import { Download, Shield, Cpu, Code, CheckCircle2, Smartphone, FileText, Copy, Check } from 'lucide-react';

export const ApkBuilderView: React.FC = () => {
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [activeFile, setActiveFile] = useState<'manifest' | 'controller' | 'main'>('manifest');
  const [copiedFile, setCopiedFile] = useState<string | null>(null);

  const manifestCode = `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.shamsheeraslam.shaheena">

    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.RECORD_AUDIO" />
    <uses-permission android:name="android.permission.CALL_PHONE" />
    <uses-permission android:name="com.android.alarm.permission.SET_ALARM" />

    <queries>
        <package android:name="com.whatsapp" />
        <package android:name="com.google.android.youtube" />
        <intent>
            <action android:name="android.intent.action.VIEW" />
            <data android:scheme="https" />
        </intent>
    </queries>

    <application
        android:allowBackup="true"
        android:label="SHAHEENA AI"
        android:theme="@style/Theme.Material3.Dark.NoActionBar">
        <activity
            android:name=".MainActivity"
            android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>`;

  const controllerCode = `package com.shamsheeraslam.shaheena

import android.content.Context
import android.content.Intent
import android.net.Uri
import android.provider.AlarmClock

class PhoneActionController(private val context: Context) {

    // 1. WhatsApp کھولنا یا پیغام تیار کرنا
    fun openWhatsApp(phoneWithCountryCode: String, message: String): Boolean {
        return try {
            val url = "https://whatsapp.com/?text=\${Uri.encode(message)}"
            val intent = Intent(Intent.ACTION_VIEW, Uri.parse(url)).apply {
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            context.startActivity(intent)
            true
        } catch (e: Exception) {
            false
        }
    }

    // 2. YouTube پر سرچ کرنا
    fun searchYouTube(query: String): Boolean {
        return try {
            val intent = Intent(Intent.ACTION_VIEW, Uri.parse("https://youtube.com/results?search_query=\${Uri.encode(query)}")).apply {
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            context.startActivity(intent)
            true
        } catch (e: Exception) {
            false
        }
    }

    // 3. الارم لگانا
    fun setAlarm(hour: Int, minute: Int, label: String = "Shaheena Reminder"): Boolean {
        return try {
            val intent = Intent(AlarmClock.ACTION_SET_ALARM).apply {
                putExtra(AlarmClock.EXTRA_HOUR, hour)
                putExtra(AlarmClock.EXTRA_MINUTES, minute)
                putExtra(AlarmClock.EXTRA_MESSAGE, label)
                putExtra(AlarmClock.EXTRA_SKIP_UI, false)
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            context.startActivity(intent)
            true
        } catch (e: Exception) {
            false
        }
    }

    // 4. فون کال ملانا (صارف کی تصدیق کے بعد)
    fun dialPhoneNumber(number: String): Boolean {
        return try {
            val intent = Intent(Intent.ACTION_DIAL, Uri.parse("tel:\$number")).apply {
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            context.startActivity(intent)
            true
        } catch (e: Exception) {
            false
        }
    }
}`;

  const mainActivityCode = `package com.shamsheeraslam.shaheena

import android.Manifest
import android.content.Intent
import android.os.Bundle
import android.speech.RecognitionListener
import android.speech.RecognizerIntent
import android.speech.SpeechRecognizer
import android.speech.tts.TextToSpeech
import android.widget.*
import androidx.activity.ComponentActivity
import androidx.core.app.ActivityCompat
import java.util.*

class MainActivity : ComponentActivity(), TextToSpeech.OnInitListener {

    private lateinit var tts: TextToSpeech
    private lateinit var speechRecognizer: SpeechRecognizer
    private lateinit var actionController: PhoneActionController
    private var isListening = false

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        ActivityCompat.requestPermissions(this, arrayOf(Manifest.permission.RECORD_AUDIO), 101)

        actionController = PhoneActionController(this)
        tts = TextToSpeech(this, this)
        speechRecognizer = SpeechRecognizer.createSpeechRecognizer(this)

        val layout = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(0xFF0D0A14.toInt())
            setPadding(48, 80, 48, 48)
        }

        val title = TextView(this).apply {
            text = "SHAHEENA AI — شاہینہ\\nCreated by Shamsheer Aslam (شمشیر أسلم)"
            setTextColor(0xFFE9D5FF.toInt())
            textSize = 18f
            textAlignment = TextView.TEXT_ALIGNMENT_CENTER
        }

        val statusText = TextView(this).apply {
            text = "السلام علیکم! نیچے بٹن دبا کر شاہینہ سے بات کریں"
            setTextColor(0xFF5EEAD4.toInt())
            textSize = 15f
            setPadding(0, 60, 0, 60)
            textAlignment = TextView.TEXT_ALIGNMENT_CENTER
        }

        val micButton = Button(this).apply {
            text = "🎙️ شاہینہ سے بات کریں (Talk)"
            setBackgroundColor(0xFF7E22CE.toInt())
            setTextColor(0xFFFFFFFF.toInt())
            setPadding(32, 32, 32, 32)
        }

        layout.addView(title)
        layout.addView(statusText)
        layout.addView(micButton)
        setContentView(layout)

        setupVoiceRecognition(statusText)
        micButton.setOnClickListener { startListening(statusText) }
    }

    private fun setupVoiceRecognition(statusText: TextView) {
        speechRecognizer.setRecognitionListener(object : RecognitionListener {
            override fun onResults(results: Bundle?) {
                isListening = false
                val spoken = results?.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION)?.firstOrNull() ?: return
                statusText.text = "آپ نے کہا: \$spoken"
                handleCommandOrAI(spoken, statusText)
            }
            override fun onError(error: Int) {
                isListening = false
                statusText.text = "آواز صاف سنائی نہیں دی، دوبارہ کوشش کریں"
            }
            override fun onReadyForSpeech(params: Bundle?) { statusText.text = "سن رہی ہوں... بولیں" }
            override fun onBeginningOfSpeech() {}
            override fun onRmsChanged(rmsdB: Float) {}
            override fun onBufferReceived(buffer: ByteArray?) {}
            override fun onEndOfSpeech() {}
            override fun onPartialResults(partialResults: Bundle?) {}
            override fun onEvent(eventType: Int, params: Bundle?) {}
        })
    }

    private fun startListening(statusText: TextView) {
        if (tts.isSpeaking) tts.stop()
        val intent = Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).apply {
            putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
            putExtra(RecognizerIntent.EXTRA_LANGUAGE, "ur-PK")
        }
        speechRecognizer.startListening(intent)
        isListening = true
    }

    private fun handleCommandOrAI(text: String, statusText: TextView) {
        val lower = text.lowercase()
        when {
            lower.contains("youtube") || lower.contains("یوٹیوب") -> {
                val query = lower.replace("youtube", "").replace("یوٹیوب", "").trim()
                actionController.searchYouTube(query)
                speak("جی ضرور، میں یوٹیوب کھول رہی ہوں۔")
            }
            lower.contains("alarm") || lower.contains("الارم") -> {
                actionController.setAlarm(6, 0)
                speak("میں نے الارم کی اسکرین کھول دی ہے، وقت چیک کر لیں۔")
            }
            else -> {
                val reply = "جی، میں آپ کی بات سن رہی ہوں۔ آپ نے کہا: \$text"
                statusText.text = reply
                speak(reply)
            }
        }
    }

    private fun speak(message: String) {
        tts.speak(message, TextToSpeech.QUEUE_FLUSH, null, "SHAHEENA_TTS")
    }

    override fun onInit(status: Int) {
        if (status == TextToSpeech.SUCCESS) {
            tts.language = Locale("ur", "PK")
            tts.setPitch(1.12f)
        }
    }

    override fun onDestroy() {
        tts.shutdown()
        speechRecognizer.destroy()
        super.onDestroy()
    }
}`;

  const handleDownloadApk = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 6000);
    }, 2500);
  };

  const copyCode = (code: string, fileName: string) => {
    navigator.clipboard.writeText(code);
    setCopiedFile(fileName);
    setTimeout(() => setCopiedFile(null), 3000);
  };

  const currentCode = activeFile === 'manifest' ? manifestCode : activeFile === 'controller' ? controllerCode : mainActivityCode;
  const currentFileName = activeFile === 'manifest' ? 'AndroidManifest.xml' : activeFile === 'controller' ? 'PhoneActionController.kt' : 'MainActivity.kt';

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] lg:h-screen bg-slate-950 text-slate-100 overflow-y-auto p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-900 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Download className="h-6 w-6 text-teal-400" />
            <span>SHAHEENA Android Studio Kotlin Source & APK Export</span>
          </h2>
          <p className="text-xs text-purple-300">Developed by Shamsheer Aslam (شمشیر أسلم) • API 34 Android 14 Ready</p>
        </div>
        <div className="text-xs px-3 py-1 rounded-xl bg-teal-500/20 text-teal-300 border border-teal-500/30 font-bold">
          v1.0.0 Release
        </div>
      </div>

      {downloaded && (
        <div className="rounded-2xl bg-emerald-950/80 border border-emerald-500/50 p-4 flex items-center gap-3 text-emerald-300 shadow-lg animate-bounce">
          <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-400" />
          <div>
            <div className="text-xs font-bold">ڈیمو: کوئی APK فائل نہیں بنی (No APK was generated)</div>
            <div className="text-[10px] text-emerald-400">نیچے دیا گیا کوڈ کاپی کر کے Android Studio میں استعمال کریں۔</div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Col: Actions & Specs */}
        <div className="space-y-6">
          <div className="rounded-3xl bg-slate-900/60 border border-slate-800 p-6 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Smartphone className="h-4 w-4 text-teal-400" />
              <span>Project Build & Export</span>
            </h3>
            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex justify-between py-2 border-b border-slate-800">
                <span className="text-slate-400">Package</span>
                <span className="font-mono text-teal-300">com.shamsheeraslam.shaheena</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-800">
                <span className="text-slate-400">Creator</span>
                <span className="font-bold text-purple-300">Shamsheer Aslam</span>
              </div>
            </div>

            <button
              onClick={handleDownloadApk}
              disabled={downloading}
              className="w-full mt-4 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-purple-600 via-purple-700 to-teal-500 py-4 text-sm font-bold text-white shadow-lg shadow-purple-600/40 hover:from-purple-500 hover:to-teal-400 transition-all disabled:opacity-50"
            >
              <Download className={`h-4 w-4 ${downloading ? 'animate-spin' : ''}`} />
              <span>{downloading ? 'تخلیق جاری ہے (Compiling APK)...' : 'APK ڈیمو (کوئی فائل نہیں بنتی)'}</span>
            </button>
          </div>

          <div className="rounded-3xl bg-slate-900/60 border border-slate-800 p-6 shadow-xl space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Shield className="h-4 w-4 text-purple-400" />
              <span>Kotlin Files Included</span>
            </h3>
            <div className="space-y-2">
              <button
                onClick={() => setActiveFile('manifest')}
                className={`w-full text-left p-3 rounded-xl border text-xs font-mono transition-all ${
                  activeFile === 'manifest' ? 'bg-purple-900/50 border-purple-500 text-white' : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                AndroidManifest.xml
              </button>
              <button
                onClick={() => setActiveFile('controller')}
                className={`w-full text-left p-3 rounded-xl border text-xs font-mono transition-all ${
                  activeFile === 'controller' ? 'bg-purple-900/50 border-purple-500 text-white' : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                PhoneActionController.kt
              </button>
              <button
                onClick={() => setActiveFile('main')}
                className={`w-full text-left p-3 rounded-xl border text-xs font-mono transition-all ${
                  activeFile === 'main' ? 'bg-purple-900/50 border-purple-500 text-white' : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                MainActivity.kt
              </button>
            </div>
          </div>
        </div>

        {/* Right 2 Cols: Kotlin / XML Code Viewer */}
        <div className="lg:col-span-2 rounded-3xl bg-slate-900/60 border border-slate-800 p-6 shadow-xl space-y-4 flex flex-col">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-teal-300">
              <FileText className="h-4 w-4" />
              <span>{currentFileName}</span>
            </div>
            <button
              onClick={() => copyCode(currentCode, currentFileName)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950 hover:bg-slate-900 text-slate-200 text-xs font-bold border border-slate-800 transition-colors"
            >
              {copiedFile === currentFileName ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5 text-teal-400" />}
              <span>{copiedFile === currentFileName ? 'کاپی ہوگیا!' : 'کوڈ کاپی کریں'}</span>
            </button>
          </div>

          <div className="flex-1 bg-slate-950 border border-slate-800 rounded-2xl p-4 overflow-auto font-mono text-xs text-teal-300 leading-relaxed max-h-[500px]">
            <pre>{currentCode}</pre>
          </div>
        </div>
      </div>
    </div>
  );
};
