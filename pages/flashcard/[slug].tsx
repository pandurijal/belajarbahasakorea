import { GetStaticProps, GetStaticPaths } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import fs from 'fs';
import path from 'path';
import Flashcard from '../../components/Flashcard';
import { ArrowLeftIcon, ArrowRightIcon, ArrowsUpDownIcon } from '@heroicons/react/24/outline';

interface Item {
  korea: string;
  arti: string;
  romaji: string;
  audio: string;
}

interface FlashcardData {
  judul: string;
  kata?: Item[];
  frasa?: Item[];
}

interface FlashcardPageProps {
  data: FlashcardData;
  slug: string;
  isPhrase: boolean;
}

export default function FlashcardPage({ data, slug, isPhrase }: FlashcardPageProps) {
  const items = data.kata || data.frasa || [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [shuffledItems, setShuffledItems] = useState(items);
  const [showKorean, setShowKorean] = useState(true);

  useEffect(() => {
    setShuffledItems(items);
  }, [items]);

  const shuffleItems = () => {
    const shuffled = [...items].sort(() => Math.random() - 0.5);
    setShuffledItems(shuffled);
    setCurrentIndex(0);
  };

  const nextCard = () => {
    setCurrentIndex((prev) => (prev + 1) % shuffledItems.length);
  };

  const prevCard = () => {
    setCurrentIndex((prev) => (prev - 1 + shuffledItems.length) % shuffledItems.length);
  };

  const toggleDirection = () => {
    setShowKorean(!showKorean);
  };

  return (
    <>
      <Head>
        <title>Flashcard {data.judul} - Belajar Bahasa Korea</title>
        <meta name="description" content={`Latihan flashcard ${data.judul.toLowerCase()} untuk memperkuat ingatan kosakata dan frasa bahasa Korea`} />
      </Head>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <nav className="text-sm breadcrumbs mb-4">
            <Link href="/" className="text-blue-600 dark:text-blue-400 hover:underline">
              Home
            </Link>
            <span className="mx-2 text-gray-500">/</span>
            <Link 
              href={isPhrase ? `/frasa/${slug}` : `/kosakata/${slug}`}
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              {isPhrase ? 'Frasa' : 'Kosakata'}
            </Link>
            <span className="mx-2 text-gray-500">/</span>
            <span className="text-gray-900 dark:text-white">Flashcard</span>
          </nav>
          
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Flashcard {data.judul}
          </h1>
          
          <div className="text-gray-600 dark:text-gray-300 mb-6">
            Kartu {currentIndex + 1} dari {shuffledItems.length}
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap gap-4 mb-8 justify-center">
          <button
            onClick={shuffleItems}
            className="flex items-center gap-2 btn-secondary"
          >
            <ArrowsUpDownIcon className="w-4 h-4" />
            Acak Kartu
          </button>
          
          <button
            onClick={toggleDirection}
            className="btn-secondary"
          >
            {showKorean ? 'Korea → Indonesia' : 'Indonesia → Korea'}
          </button>
        </div>

        {/* Flashcard */}
        <div className="mb-8">
          {shuffledItems.length > 0 && (
            <Flashcard
              korea={shuffledItems[currentIndex].korea}
              arti={shuffledItems[currentIndex].arti}
              romaji={shuffledItems[currentIndex].romaji}
              audio={shuffledItems[currentIndex].audio}
              showKorean={showKorean}
            />
          )}
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mb-8">
          <button
            onClick={prevCard}
            className="flex items-center gap-2 btn-secondary"
            disabled={shuffledItems.length <= 1}
          >
            <ArrowLeftIcon className="w-4 h-4" />
            Sebelumnya
          </button>
          
          <div className="flex space-x-2">
            {shuffledItems.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                  index === currentIndex 
                    ? 'bg-blue-600' 
                    : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'
                }`}
              />
            ))}
          </div>
          
          <button
            onClick={nextCard}
            className="flex items-center gap-2 btn-secondary"
            disabled={shuffledItems.length <= 1}
          >
            Selanjutnya
            <ArrowRightIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Progress */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Progress Latihan
          </h2>
          <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-3 mb-4">
            <div 
              className="bg-purple-600 h-3 rounded-full transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / shuffledItems.length) * 100}%` }}
            ></div>
          </div>
          <p className="text-gray-600 dark:text-gray-300">
            Progress: {currentIndex + 1} dari {shuffledItems.length} kartu
          </p>
        </div>

        {/* Tips */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            💡 Tips Menggunakan Flashcard
          </h2>
          <div className="grid md:grid-cols-2 gap-4 text-gray-700 dark:text-gray-300 text-sm">
            <div>
              <h3 className="font-medium mb-2">Untuk Hasil Optimal:</h3>
              <ul className="space-y-1">
                <li>• Ulangi setiap hari selama 10-15 menit</li>
                <li>• Fokus pada kartu yang sulit</li>
                <li>• Gunakan mode acak untuk variasi</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-2">Teknik Belajar:</h3>
              <ul className="space-y-1">
                <li>• Coba tebak sebelum membalik kartu</li>
                <li>• Ucapkan kata/frasa dengan keras</li>
                <li>• Bayangkan situasi penggunaannya</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  // Get vocabulary files
  const kosakataDirectory = path.join(process.cwd(), 'data/kosakata');
  const kosakataFiles = fs.readdirSync(kosakataDirectory);
  
  // Get phrase files
  const frasaDirectory = path.join(process.cwd(), 'data/frasa');
  const frasaFiles = fs.readdirSync(frasaDirectory);
  
  const paths = [
    ...kosakataFiles.map((name) => ({
      params: {
        slug: name.replace(/\.json$/, ''),
      },
    })),
    ...frasaFiles.map((name) => ({
      params: {
        slug: name.replace(/\.json$/, ''),
      },
    }))
  ];

  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const slug = params?.slug as string;
  
  // Try vocabulary first
  let filePath = path.join(process.cwd(), 'data/kosakata', `${slug}.json`);
  let isPhrase = false;
  
  if (!fs.existsSync(filePath)) {
    // Try phrases
    filePath = path.join(process.cwd(), 'data/frasa', `${slug}.json`);
    isPhrase = true;
  }
  
  const jsonData = fs.readFileSync(filePath, 'utf8');
  const data = JSON.parse(jsonData);

  return {
    props: {
      data,
      slug,
      isPhrase,
    },
  };
};
