# ⚡ VoxaAI Quick Reference

## 🚀 Start Application

```bash
# Terminal 1 - Backend
cd backend
uvicorn main:app --reload --port 8000

# Terminal 2 - Frontend  
cd frontend
npm run dev
```

**Access:** http://localhost:5173 (or 5174 if 5173 is busy)

---

## 📡 API Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/stt` | POST | Speech to text |
| `/api/tts` | POST | Text to speech |
| `/api/translate` | POST | Translation |
| `/health` | GET | Health check |
| `/api/languages` | GET | Supported languages |

---

## 🎤 Voice to Text Usage

1. Click 🎤 microphone button
2. Allow microphone access
3. Speak clearly
4. See transcription
5. Select target language
6. Click "Translate"

---

## 🔊 Text to Voice Usage

1. Type or paste text
2. Select source language
3. Select target language
4. Click "Translate"
5. Click "Speak Original" or "Speak Translated"

---

## 🌍 Top Languages

| Language | Code | Language | Code |
|----------|------|----------|------|
| English | en | Hindi | hi |
| Spanish | es | Tamil | ta |
| French | fr | Telugu | te |
| German | de | Bengali | bn |
| Chinese | zh | Marathi | mr |
| Japanese | ja | Kannada | kn |
| Korean | ko | Malayalam | ml |
| Arabic | ar | Gujarati | gu |

---

## 🔧 Common Commands

```bash
# Install dependencies
cd backend && pip install -r requirements.txt
cd frontend && npm install

# Run tests
npm run test  # Frontend
pytest        # Backend

# Build for production
npm run build  # Frontend

# Check health
curl http://localhost:8000/health
```

---

## 🐛 Quick Troubleshooting

| Issue | Solution |
|-------|----------|
| Microphone not working | Check browser permissions |
| No audio output | Check device volume |
| Translation fails | Check internet connection |
| Port already in use | Use different port or kill process |
| CORS error | Check backend CORS settings |

---

## 📁 Key Files

```
frontend/src/
├── App.jsx                    # Main app with navigation
├── components/
│   ├── VoiceToText.jsx       # Voice input component
│   ├── TextToVoice.jsx       # Voice output component
│   └── AboutApp.jsx          # About page

backend/
├── main.py                    # FastAPI app
├── services/
│   ├── stt.py                # Speech-to-text
│   ├── tts.py                # Text-to-speech
│   └── translation.py        # Translation
```

---

## 🌐 Browser Support

✅ Chrome (Best)
✅ Edge (Best)
✅ Safari (Good)
⚠️ Firefox (Limited)

---

## 📊 Performance

- Speech Recognition: < 1s
- Translation: < 1s
- TTS Generation: < 2s
- Total: < 4s

---

## 🔒 Security Checklist

- [ ] HTTPS enabled
- [ ] CORS configured
- [ ] Rate limiting added
- [ ] Input validation
- [ ] Error handling
- [ ] Logging enabled

---

## 📚 Documentation Links

- [Technical Docs](TECHNICAL_DOCUMENTATION.md)
- [User Guide](USER_GUIDE.md)
- [Deployment Guide](DEPLOYMENT_GUIDE.md)
- [Project Summary](PROJECT_SUMMARY.md)

---

## 💡 Pro Tips

1. Use Chrome for best experience
2. Speak clearly and at normal pace
3. Check internet connection
4. Allow microphone permissions
5. Use headphones to avoid echo

---

## 🆘 Emergency Commands

```bash
# Kill process on port
npx kill-port 8000  # Backend
npx kill-port 5173  # Frontend

# Restart everything
pm2 restart all

# Check logs
pm2 logs

# Clear cache
npm cache clean --force
```

---

## 📞 Quick Help

**Microphone Issues:**
- Settings → Privacy → Microphone → Allow

**Audio Issues:**
- Check volume
- Test with other audio
- Restart browser

**Translation Issues:**
- Check internet
- Try shorter text
- Refresh page

---

**Version:** 1.0.0
**Last Updated:** March 2026
