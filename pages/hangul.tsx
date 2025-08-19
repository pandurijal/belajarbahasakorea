import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import AudioPlayer from '../components/AudioPlayer';

export default function HangulPage() {
  const [selectedChar, setSelectedChar] = useState<string | null>(null);

  // Hangul consonants (자음)
  const consonants = [
    { char: 'ㄱ', roman: 'g/k', example: '가', exampleMeaning: 'ga', audio: '/audio/ga.mp3' },
    { char: 'ㄴ', roman: 'n', example: '나', exampleMeaning: 'na', audio: '/audio/na.mp3' },
    { char: 'ㄷ', roman: 'd/t', example: '다', exampleMeaning: 'da', audio: '/audio/da.mp3' },
    { char: 'ㄹ', roman: 'r/l', example: '라', exampleMeaning: 'ra', audio: '/audio/ra.mp3' },
    { char: 'ㅁ', roman: 'm', example: '마', exampleMeaning: 'ma', audio: '/audio/ma.mp3' },
    { char: 'ㅂ', roman: 'b/p', example: '바', exampleMeaning: 'ba', audio: '/audio/ba.mp3' },
    { char: 'ㅅ', roman: 's', example: '사', exampleMeaning: 'sa', audio: '/audio/sa.mp3' },
    { char: 'ㅇ', roman: 'ng/silent', example: '아', exampleMeaning: 'a', audio: '/audio/a.mp3' },
    { char: 'ㅈ', roman: 'j', example: '자', exampleMeaning: 'ja', audio: '/audio/ja.mp3' },
    { char: 'ㅊ', roman: 'ch', example: '차', exampleMeaning: 'cha', audio: '/audio/cha.mp3' },
    { char: 'ㅋ', roman: 'k', example: '카', exampleMeaning: 'ka', audio: '/audio/ka.mp3' },
    { char: 'ㅌ', roman: 't', example: '타', exampleMeaning: 'ta', audio: '/audio/ta.mp3' },
    { char: 'ㅍ', roman: 'p', example: '파', exampleMeaning: 'pa', audio: '/audio/pa.mp3' },
    { char: 'ㅎ', roman: 'h', example: '하', exampleMeaning: 'ha', audio: '/audio/ha.mp3' },
  ];

  // Hangul vowels (모음)
  const vowels = [
    { char: 'ㅏ', roman: 'a', example: '아', exampleMeaning: 'a', audio: '/audio/a.mp3' },
    { char: 'ㅑ', roman: 'ya', example: '야', exampleMeaning: 'ya', audio: '/audio/ya.mp3' },
    { char: 'ㅓ', roman: 'eo', example: '어', exampleMeaning: 'eo', audio: '/audio/eo.mp3' },
    { char: 'ㅕ', roman: 'yeo', example: '여', exampleMeaning: 'yeo', audio: '/audio/yeo.mp3' },
    { char: 'ㅗ', roman: 'o', example: '오', exampleMeaning: 'o', audio: '/audio/o.mp3' },
    { char: 'ㅛ', roman: 'yo', example: '요', exampleMeaning: 'yo', audio: '/audio/yo.mp3' },
    { char: 'ㅜ', roman: 'u', example: '우', exampleMeaning: 'u', audio: '/audio/u.mp3' },
    { char: 'ㅠ', roman: 'yu', example: '유', exampleMeaning: 'yu', audio: '/audio/yu.mp3' },
    { char: 'ㅡ', roman: 'eu', example: '으', exampleMeaning: 'eu', audio: '/audio/eu.mp3' },
    { char: 'ㅣ', roman: 'i', example: '이', exampleMeaning: 'i', audio: '/audio/i.mp3' },
  ];

  // Combined examples for demonstration
  const examples = [
    { hangul: '안녕', roman: 'annyeong', meaning: 'Hello (informal)', audio: '/audio/annyeong.mp3' },
    { hangul: '사랑', roman: 'sarang', meaning: 'Love', audio: '/audio/sarang.mp3' },
    { hangul: '행복', roman: 'haengbok', meaning: 'Happiness', audio: '/audio/haengbok.mp3' },
    { hangul: '친구', roman: 'chingu', meaning: 'Friend', audio: '/audio/chingu.mp3' },
  ];

  return (
    <>
      <Head>
        <title>Chart Hangul - Belajar Sistem Penulisan Korea</title>
        <meta name="description" content="Pelajari sistem penulisan Hangul Korea dengan chart interaktif. Lengkap dengan audio dan contoh penggunaan." />
      </Head>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <nav className="text-sm breadcrumbs mb-4">
            <Link href="/" className="text-blue-600 dark:text-blue-400 hover:underline">
              Home
            </Link>
            <span className="mx-2 text-gray-500">/</span>
            <span className="text-gray-900 dark:text-white">Chart Hangul</span>
          </nav>
          
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Chart Hangul Korea
          </h1>
          
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
            Pelajari sistem penulisan Korea dengan chart interaktif lengkap dengan audio
          </p>
        </div>

        {/* Introduction */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🔤 Tentang Hangul
          </h2>
          <div className="grid md:grid-cols-2 gap-4 text-gray-700 dark:text-gray-300">
            <div>
              <p className="mb-2">
                Hangul (한글) adalah sistem penulisan Korea yang terdiri dari 14 konsonan dasar dan 10 vokal dasar.
              </p>
              <p>
                Sistem ini diciptakan pada abad ke-15 dan dikenal sebagai salah satu sistem penulisan paling logis di dunia.
              </p>
            </div>
            <div>
              <h3 className="font-medium mb-2">Cara menggunakan chart:</h3>
              <ul className="space-y-1 text-sm">
                <li>• Klik setiap karakter untuk mendengar audio</li>
                <li>• Pelajari romanisasi dan contoh penggunaan</li>
                <li>• Gabungkan konsonan dan vokal untuk membuat sillable</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Consonants Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            자음 (Consonants)
          </h2>
          <div className="grid grid-cols-7 gap-4 mb-6">
            {consonants.map((consonant, index) => (
              <button
                key={index}
                onClick={() => setSelectedChar(consonant.char)}
                className={`aspect-square rounded-lg border-2 transition-all duration-200 flex flex-col items-center justify-center p-2 ${
                  selectedChar === consonant.char
                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 bg-white dark:bg-gray-700'
                }`}
              >
                <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-1">
                  {consonant.char}
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-300 text-center">
                  {consonant.roman}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Vowels Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            모음 (Vowels)
          </h2>
          <div className="grid grid-cols-5 gap-4 mb-6">
            {vowels.map((vowel, index) => (
              <button
                key={index}
                onClick={() => setSelectedChar(vowel.char)}
                className={`aspect-square rounded-lg border-2 transition-all duration-200 flex flex-col items-center justify-center p-2 ${
                  selectedChar === vowel.char
                    ? 'border-green-600 bg-green-50 dark:bg-green-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 bg-white dark:bg-gray-700'
                }`}
              >
                <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-1">
                  {vowel.char}
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-300 text-center">
                  {vowel.roman}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Character Details */}
        {selectedChar && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Detail Karakter
            </h2>
            {(() => {
              const char = [...consonants, ...vowels].find(c => c.char === selectedChar);
              if (!char) return null;
              
              return (
                <div className="flex items-center gap-6">
                  <div className="text-6xl font-bold text-gray-900 dark:text-white">
                    {char.char}
                  </div>
                  <div className="flex-1">
                    <div className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                      Romanisasi: {char.roman}
                    </div>
                    <div className="text-lg text-gray-600 dark:text-gray-300 mb-3">
                      Contoh: {char.example} ({char.exampleMeaning})
                    </div>
                    <AudioPlayer audioSrc={char.audio} />
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* Word Examples */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            Contoh Kata
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {examples.map((example, index) => (
              <div
                key={index}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                      {example.hangul}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300 mb-1">
                      {example.roman}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {example.meaning}
                    </div>
                  </div>
                  <AudioPlayer audioSrc={example.audio} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Tips */}
        <div className="mt-8 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            💡 Tips Belajar Hangul
          </h2>
          <div className="grid md:grid-cols-2 gap-4 text-gray-700 dark:text-gray-300 text-sm">
            <div>
              <h3 className="font-medium mb-2">Untuk Pemula:</h3>
              <ul className="space-y-1">
                <li>• Mulai dengan menghafal 14 konsonan dasar</li>
                <li>• Lanjutkan dengan 10 vokal dasar</li>
                <li>• Latih penggabungan konsonan + vokal</li>
                <li>• Dengarkan audio berulang kali</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-2">Teknik Mengingat:</h3>
              <ul className="space-y-1">
                <li>• Buat asosiasi visual dengan bentuk karakter</li>
                <li>• Latih menulis dengan tangan</li>
                <li>• Gunakan flashcard untuk mengulang</li>
                <li>• Praktik membaca kata-kata sederhana</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
