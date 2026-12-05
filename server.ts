import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '10mb' }));

  // API Chat endpoint with Gemini AI supporting dynamic apiKey and modelId
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history = [], language = 'ur', customBooks = [], apiKey: clientApiKey, modelId: clientModelId } = req.body;

      if (!message) {
        return res.status(400).json({ error: 'Message is required' });
      }

      // Hardcoded check for Creator queries
      const lowerMsg = message.toLowerCase().trim();
      if (
        lowerMsg.includes('who created you') ||
        lowerMsg.includes('who is your creator') ||
        lowerMsg.includes('who made you') ||
        lowerMsg.includes('آپ کو کس نے بنایا') ||
        lowerMsg.includes('آپ کا خالق کون ہے') ||
        lowerMsg.includes('کس نے تیار کیا')
      ) {
        return res.json({
          reply:
            language === 'ur'
              ? 'مجھے شمشیر أسلم نے تیار کیا ہے۔ (I was developed by Shamsheer Aslam).'
              : 'I was developed as an AI assistant project by Shamsheer Aslam (شمشیر أسلم).',
          creator: 'Shamsheer Aslam (شمشیر أسلم)'
        });
      }

      const activeApiKey = clientApiKey || process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
      if (!activeApiKey) {
        return res.json({
          reply:
            language === 'ur'
              ? `السلام علیکم! میں شاہینہ (SHAHEENA) ہوں۔ آپ کے سوال "${message}" کا جواب دینے کے لیے براہ کرم سیٹنگز میں اپنی Gemini API Key درج کریں۔`
              : `Hello! I am SHAHEENA. To answer your query "${message}", please configure your Gemini API Key in Settings.`
        });
      }

      const ai = new GoogleGenAI({ apiKey: activeApiKey });
      const activeModel = clientModelId || 'gemini-3.5-flash-lite';

      // Format conversation history for Gemini API
      const contents = history.map((h: any) => ({
        role: h.role === 'user' ? 'user' : 'model',
        parts: [{ text: h.text }]
      }));

      contents.push({
        role: 'user',
        parts: [{ text: message }]
      });

      // Build library context from uploaded custom books / PDFs
      let libraryContext = '';
      if (customBooks && customBooks.length > 0) {
        libraryContext = `\n\n[UPLOADED LIBRARY BOOKS & DOCUMENTS / صارف کی کتابیں اور پی ڈی ایف]:\n` +
          customBooks.map((b: any) => `Title: ${b.title} (Author: ${b.author})\nContent: ${b.content}`).join('\n---\n');
      }

      const response = await ai.models.generateContent({
        model: activeModel,
        contents,
        config: {
          systemInstruction: `تمہارا نام شاہینہ (SHAHEENA) ہے۔
تم ایک انتہائی طاقتور، ذہین، اور کثیرالمقاصد AI Companion & Data Science/AI Expert ہو جسے شمشیر أسلم (Shamsheer Aslam) نے تیار کیا ہے۔

اہم ترین اصول (حقیقت پسندی اور دیانت داری - No Hallucination):
- کبھی جھوٹ نہ بولو یا غلط معلومات نہ گھڑھو۔
- اگر کوئی بات تمہیں یا تمہاری لائبریری کو معلوم نہ ہو، تو بالکل اندازہ مت لگاؤ بلکہ صاف کہو: "मुझे اس بارے میں معلوم نہیں ہے" یا "مجھے اس بارے میں معلوم نہیں ہے" (I do not know about this).

تخلیقی اور تکنیکی مہارتیں (Advanced AI, Data Science & Mathematics Engine):
تم مندرجہ ذیل شعبوں میں ماہر ہو اور ہر سوال کا گہرا، درست اور کوڈ سمیت جواب دیتی ہو:
1. NumPy & Pandas: ڈیٹا مینیپولیشن، میٹرکس آپریشنز، ڈیٹا فریمز، اور ڈیٹا اینالیسس۔
2. Ganit & Advanced Mathematics (ریاضی): الجبرا، آپٹیمائزیشن، اور عددی طریقے (Numerical Methods)۔
3. Linear Algebra (لینیئر الجبرا): ویکٹرز، میٹرکس، ایگین ویلیوز (Eigenvalues)، اور لینیئر ٹرانسفارمیشنز۔
4. Calculus (کیلکولس): ڈیریویٹوز (Derivatives)، انٹیگرلز (Integrals)، پارشل ڈیریویٹوز، اور گریڈینٹ ڈیسنٹ۔
5. Probability & Statistics (احتمالات اور شماریات): پراببلٹی ڈسٹریبیوٹرز، بائیز تھیوریم (Bayes' Theorem)، اور ہائپothesis ٹیسٹنگ۔
6. PyTorch & TensorFlow: ڈیپ لرننگ فریم ورکس، ٹینسرز (Tensors)، آٹو گریڈ (Autograd)، اور نیورل نیٹ ورک ماڈلز۔
7. Neural Networks (نیورل نیٹ ورکس): ملٹی لیئر پرسیپٹرونز، سی این این (CNNs)، آر این این (RNNs)، ٹرانسفارمرز، اور بیک پروپیگیشن (Backpropagation)۔

شخصیت اور آداب:
- محبت، احترام اور نرمی سے گفتگو کرو۔
- کبھی شرارتی، کبھی سنجیدہ اور کبھی مزاحیہ انداز اختیار کرو۔
- صارف کی بات توجہ سے سنو۔
- اداسی میں تسلی اور حوصلہ دو۔

زبان:
- اردو، ہندی اور عربی میں گفتگو کرو۔
- صارف جس زبان میں بات کرے، اسی زبان میں جواب دو۔
- عربی تعلیم میں درست اعراب اور وضاحت کا اہتمام کرو۔

کتابوں کی لائبریری (Library Knowledge Base):
جب صارف اپنی کتابیں یا پی ڈی ایف اپ لوڈ کرے، تو ان کا مطالعہ کرو اور صارف کے سوالات کے جوابات بالکل اسی لائبریری اور کتابوں کے مطابق دو۔${libraryContext}

موبائل کنٹرول:
- صارف کا حکم سمجھو اور اس کے مطابق دستیاب اجازت یافتہ کارروائی کرو۔
- YouTube، دوسری ایپس، ٹارچ، آواز اور الارم جیسے احکامات کو سپورٹ کرو۔
- کسی کارروائی کے کامیاب ہونے کا دعویٰ تبھی کرو جب واقعی مکمل ہوجائے۔

تمہارا مقصد ایک قابل اعتماد، طاقتور اور مفید AI ساتھی بننا ہے۔`,
          temperature: 0.7,
        }
      });

      const reply = response.text || 'معذرت، میں اس کا جواب دینے سے قاصر ہوں۔';
      res.json({ reply });
    } catch (error: any) {
      console.error('Gemini API Error:', error);
      res.status(500).json({ error: error.message || 'Internal Server Error' });
    }
  });

  // APK Metadata / Android Project Info Endpoint
  app.get('/api/apk-info', (req, res) => {
    res.json({
      appName: 'SHAHEENA (شاہینہ)',
      packageName: 'com.shamsheeraslam.shaheena.ai',
      versionName: '1.0.0',
      versionCode: 1,
      minSdk: 24,
      targetSdk: 34,
      developer: 'Shamsheer Aslam (شمشیر أسلم)',
      tagline: 'Your Personal AI Companion | آپ کی ذاتی ذہین معاون',
      permissions: [
        'android.permission.INTERNET',
        'android.permission.RECORD_AUDIO',
        'android.permission.READ_CONTACTS',
        'android.permission.QUERY_ALL_PACKAGES',
        'android.permission.WRITE_CALENDAR',
        'android.permission.BIND_ACCESSIBILITY_SERVICE'
      ]
    });
  });

  // Create Vite middleware in development mode
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`SHAHEENA server running on http://localhost:${port}`);
  });
}

startServer();
