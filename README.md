# 🧠 Smart Learn

> **An AI-powered learning platform — upload anything, chat with your content, and master any topic through quizzes and flashcards.**

Smart Learn transforms the way you study. Upload PDFs, videos, audio files, or simply paste a link — then chat with an AI tutor, generate flashcards, and test yourself with quizzes. All powered by AI, all in one place.

---

## 🎯 Product Vision

To make studying effortless and interactive. Smart Learn lets you bring your learning material in any format and instantly turn it into an engaging, AI-driven study experience — whether you want to have a conversation with your notes, drill flashcards, or challenge yourself with a quiz.

---

## 🗂️ Core Features

### 1. 🤖 AI Tutor Chatbot
- Chat naturally with an AI tutor about any topic or your uploaded content.
- Ask follow-up questions, request explanations, and get step-by-step breakdowns.
- Context-aware responses drawn directly from your uploaded files or links.
- Like having a personal tutor available 24/7.

### 2. 📁 Multi-Format File Uploading
- **PDF** — upload lecture notes, textbooks, past papers, or research articles.
- **Video** — upload recorded lectures or educational videos for AI analysis.
- **Audio** — upload podcasts, voice notes, or recorded classes.
- All content is processed and made available across the entire app.

### 3. 🔗 Link Pasting
- Paste any URL — articles, YouTube videos, Wikipedia pages, documentation, etc.
- Smart Learn fetches and processes the content automatically.
- No need to download or convert anything manually.

### 4. 🃏 Quiz & Flashcard Generator
- **From your content**: Auto-generate quizzes and flashcards based on uploaded files or pasted links.
- **From any topic**: Enter any subject or topic to generate quizzes and flashcards on demand — no upload needed.
- Flashcards with interactive flip animations for active recall practice.
- Quizzes with instant feedback and detailed explanations for every answer.

---

## 💻 Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Authentication**: NextAuth.js (Google OAuth + Prisma Adapter)
- **Database**: Prisma ORM (PostgreSQL in production / SQLite locally)
- **Styling**: Vanilla CSS (Light & Dark Mode, Glassmorphism, CSS Animations)
- **Icons**: Lucide React
- **AI**: Google Gemini API (`gemini-3.5-flash`, `gemini-3.1-flash-lite`, `gemini-3-flash-preview` with automatic fallback)

---

## 🚀 Getting Started

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables by copying `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Fill in your `GEMINI_API_KEY`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `NEXTAUTH_SECRET`, and `DATABASE_URL` (leave `DATABASE_URL` unset or `file:./prisma/dev.db` for local SQLite).

3. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application in action.

---

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! Feel free to check the issues page or submit a Pull Request.