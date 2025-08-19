# Belajar Bahasa Korea - Korean Learning Companion Website

A modern, static, and SEO-ready companion tool website for people learning Korean. Built with Next.js and Tailwind CSS, featuring vocabulary, phrases, flashcards, romanization tools, and level tests.

## 🚀 Features

- **Vocabulary Learning**: Category-based Korean vocabulary with audio pronunciation
- **Phrase Collections**: Practical Korean phrases for daily situations
- **Interactive Flashcards**: Spaced repetition learning with shuffle functionality
- **Romanization Tool**: Convert Latin text to Hangul characters
- **Level Tests**: Assess Korean proficiency with interactive quizzes
- **Hangul Chart**: Interactive learning chart for Korean writing system
- **Dark Mode**: Full dark/light mode support
- **Mobile-First**: Responsive design optimized for all devices
- **Offline-Ready**: Static export for fast loading and reliability

## 🛠 Tech Stack

- **Framework**: Next.js 15 (Pages Router)
- **Styling**: Tailwind CSS 4
- **Language**: TypeScript
- **Icons**: Heroicons
- **Data**: JSON files (no database required)
- **Build**: Static export for deployment on any static host

## 📁 Project Structure

```
belajarbahasakorea/
├── components/           # Reusable React components
│   ├── AudioPlayer.tsx
│   ├── Flashcard.tsx
│   ├── KartuKosakata.tsx
│   └── FrasaCard.tsx
├── data/                # JSON data files
│   ├── kosakata/
│   │   ├── makanan.json
│   │   └── emosi.json
│   ├── frasa/
│   │   ├── belanja.json
│   │   └── perjalanan.json
│   └── tes-level.json
├── pages/               # Next.js pages
│   ├── index.tsx        # Homepage
│   ├── kosakata/[slug].tsx
│   ├── frasa/[slug].tsx
│   ├── flashcard/[slug].tsx
│   ├── tools/romanisasi.tsx
│   ├── tes-level.tsx
│   └── hangul.tsx
├── public/              # Static assets
│   ├── audio/           # Audio pronunciation files
│   ├── robots.txt
│   └── sitemap.xml
└── styles/
    └── globals.css      # Global styles
```

## 🏃‍♂️ Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

Build the static site:
```bash
npm run build
```

This generates a static export in the `out/` directory that can be deployed to any static hosting service.

## 📖 Usage

### Adding New Content

#### Adding Vocabulary

1. Create a new JSON file in `data/kosakata/`:
```json
{
  "judul": "Category Name",
  "kata": [
    {
      "korea": "한글",
      "arti": "Indonesian translation",
      "audio": "/audio/filename.mp3"
    }
  ]
}
```

2. Add corresponding audio files to `public/audio/`

#### Adding Phrases

1. Create a new JSON file in `data/frasa/`:
```json
{
  "judul": "Category Name",
  "frasa": [
    {
      "korea": "Korean phrase",
      "arti": "Indonesian translation",
      "audio": "/audio/filename.mp3"
    }
  ]
}
```

#### Adding Test Questions

Add questions to `data/tes-level.json`:
```json
[
  {
    "pertanyaan": "What does '안녕하세요' mean?",
    "pilihan": ["Hello", "Thank you", "Goodbye"],
    "jawaban": "Hello"
  }
]
```

## 🚀 Deployment

This project generates a static site that can be deployed to:

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Build command: `npm run build`
3. Output directory: `out`

### Cloudflare Pages
1. Connect your repository
2. Build command: `npm run build`
3. Output directory: `out`

### Other Static Hosts
Upload the contents of the `out/` directory to any static hosting service.

## 📱 Browser Support

- Chrome/Edge 90+
- Firefox 90+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Add your content or features
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source. Feel free to use it as a template for your own language learning websites.

---

Built with ❤️ for Korean language learners everywhere.
