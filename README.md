# 🎬 Video Compressor Pro - Video File Compression Up to 10GB

[![React](https://img.shields.io/badge/React-18.1.1-blue.svg)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5.1.0-lightgrey.svg)](https://expressjs.com/)
[![FFmpeg](https://img.shields.io/badge/FFmpeg-Supported-orange.svg)](https://ffmpeg.org/)
[![Railway](https://img.shields.io/badge/Deployment-Railway-blue.svg)](https://railway.app/)

אפליקציית ווב מתקדמת לדחיסת קבצי וידאו גדולים עם ממשק משתמש מודרני ואינטואיטיבי.

A modern web application for compressing large video files (up to 10GB) with a clean, intuitive user interface.

## ✨ תכונות | Features

- 🎥 **דחיסת וידאו מתקדמת**: תמיכה במגוון פורמטים (MP4, AVI, MKV, MOV, WMV, FLV, WebM, 3GP)
- 📏 **סגנונות דחיסה שונים**: Quality יעל, מאזנים, וקטנים ככל האפשר
- 📁 **תמיכה בקבצים גדולים**: עד 10GB לכל קובץ
- 📊 **מעקב התקדמות בזמן אמת**: ממשק אינטרנטי עם עדכונים חיים
- 🔒 **מוגן ובטוח**: טיפול מאובטח בקבצי וידאו גדולים
- 🚀 **מוכן לפריסה**: Railway, Docker, ומגוון פלטפורמות ענן

## 🛠️ טכנולוגיות | Technology Stack

### Frontend
- **React 19** - בצירוף TypeScript
- **Vite** - בונה וכלי פיתוח מהיר
- **CSS3** - עיצוב מותאם אישית

### Backend
- **Node.js** with **Express 5**
- **FFmpeg** - עיבוד וידאו מקצועי
- **Multer** - טיפול בקבצים גדולים
- **UUID** - זיהוי ייחודי לתקלות

### Deployment
- **Railway** - פריסה אוטומטית
- **Docker** - קונטיינריזציה
- **Health Checks** - מעקב אחר תקינות השרת

## 📋 דרישות מערכת | System Requirements

- **Node.js 18+**
- **FFmpeg** (מותקן במערכת)
- **npm** או **yarn**
- **Git** לניהול קוד

## 🚀 התקנה והפעלה | Installation & Setup

### 1. הורד וחלץ | Download & Extract
```bash
# הורד את הקבצים וחלץ לתיקייה
mkdir video-compressor-pro
cd video-compressor-pro
# חלץ את קבצי ה-zip לכאן
```

> **זכור**: הקבצים כבר מוכנים עם Git

### 2. התקן תלויות | Install Dependencies
```bash
npm install
```

### 3. התחל שרת פיתוח | Start Development Server
```bash
npm run dev
```

השרת יתחיל על:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3001

### 4. גלישה באינטרנט | Web Access
פתח בתפרן: [`http://localhost:5173`](http://localhost:5173)

## 📖 שימוש | Usage

1. **העלה קובץ וידאו**: לחץ על אזור ההעלאה או גרור קובץ
2. **בחר רמת דחיסה**: איכות גבוהה / מאוזנים / קטנים ככל האפשר
3. **התחל דחיסה**: המתן להתקדמות בזמן אמת
4. **הורד קובץ דחוס**: הקובץ יהיה זמין להורדה

## 🔌 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/compress` | POST | התחל דחיסת וידאו |
| `/status/:jobId` | GET | בדוק סטטוס דחיסה |
| `/download/:jobId` | GET | הורד קובץ דחוס |
| `/health` | GET | בדיקת תקינות שרת |

### דוגמת בקשת דחיסה | Compression Request Example
```bash
curl -X POST \
  http://localhost:3001/compress \
  -F "video=@my-video.mp4" \
  -F "quality=balanced"
```

## 🌐 פריסה בענן | Cloud Deployment

### Railway (מומלץ)
```bash
# העלה ל-GitHub
git add .
git commit -m "Video Compressor Pro Ready"
git push origin main

# פריסה אוטומטית ב-Railway
# railway.json ו-Dockerfile מוכנים לשימוש
```

### Docker
```bash
# בנה תמונה
docker build -t video-compressor .

# הרץ קולטינר
docker run -p 3001:3001 video-compressor
```

## 🔧 פתרון בעיות | Troubleshooting

### FFmpeg לא נמצא | FFmpeg Not Found
```bash
# Windows
winget install ffmpeg

# macOS
brew install ffmpeg

# Linux
sudo apt-get install ffmpeg
```

### בעיות הרשאות | Permission Issues
```bash
# Windows - הרץ כ-admin
# macOS/Linux - בדוק הרשאות תיקיות uploads/ ו-processed/
```

### זיכרון או דיסק מלא | Memory/Storage Issues
- קבצים גדולים נמחקים אוטומטית אחרי 24 שעות
- בדוק נפח דיסק זמין
- הגדל RAM אם נחוץ

## 📅 ניקוי אוטומטי | Automatic Cleanup

- קבצים דחוסים נמחקים אחרי 24 שעות
- קבצים מקוריים נמחקים שעה אחרי דחיסה
- ניקוי אוטומטי בכל שעה

## 🤝 תרומה | Contributing

1. Fork את הפרויקט
2. צור branch לעבודה: `git checkout -b feature/amazing-feature`
3. Commit שינויים: `git commit -m 'Add amazing feature'`
4. Push ל-branch: `git push origin feature/amazing-feature`
5. פתח Pull Request

## 📝 רישיון | License

ISC License - ראיית קוד פתוח.

## 📞 למידע נוסף | Support

לשאלות או בעיות: פתח Issue ב-GitHub

**נבנה עם ❤️ על ידי Yosef Baskin**

---
*אפליקציה זו מותאמת לכל הסטנדרטים המודרניים של פיתוח ווב ומעוצבת לספק חוויית משתמש מעולה.*
