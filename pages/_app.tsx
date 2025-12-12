import type { AppProps } from 'next/app';
import Head from 'next/head';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { SunIcon, MoonIcon, HomeIcon } from '@heroicons/react/24/outline';
import '../styles/globals.css';

export default function App({ Component, pageProps }: AppProps) {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const isDark = localStorage.getItem('darkMode') === 'true';
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem('darkMode', newDarkMode.toString());
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <>
      <Head>
        <title>Belajar Bahasa Korea - Tool Praktis untuk Belajar Korea</title>
        <meta name="description" content="Tool praktis untuk belajar bahasa Korea: kosakata, frasa, flashcard, dan tes level. Gratis dan mudah digunakan!" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="keywords" content="belajar korea, bahasa korea, kosakata korea, frasa korea, hangul" />
        <link rel="icon" href="/favicon.ico" />
        {process.env.NODE_ENV === 'production' && (
          <script
            defer
            src="https://umami-pr.up.railway.app/script.js"
            data-website-id="0381b1b1-d3d2-4e9c-8b52-1ab45fb2160e"
          />
        )}
      </Head>
      
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Navigation */}
        <nav className="glass-card mx-4 mt-4 sticky top-4 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link href="/" className="flex items-center space-x-3 group">
                <div className="p-2 rounded-xl bg-gradient-to-r from-red-500 via-orange-500 to-pink-500 text-white transform group-hover:scale-110 transition-all duration-300">
                  <HomeIcon className="w-5 h-5" />
                </div>
                <span className="font-bold text-xl gradient-text">
                  BelajarKorea.id
                </span>
              </Link>
              
              <div className="flex items-center space-x-6">
                <Link href="/kosakata/keluarga" className="text-orange-700 dark:text-orange-300 hover:text-red-600 dark:hover:text-pink-400 font-medium transition-colors duration-200 relative group">
                  Kosakata
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-pink-500 group-hover:w-full transition-all duration-300"></span>
                </Link>
                <Link href="/frasa/belanja" className="text-orange-700 dark:text-orange-300 hover:text-red-600 dark:hover:text-pink-400 font-medium transition-colors duration-200 relative group">
                  Frasa
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-pink-500 group-hover:w-full transition-all duration-300"></span>
                </Link>
                <Link href="/tools/romanisasi" className="text-orange-700 dark:text-orange-300 hover:text-red-600 dark:hover:text-pink-400 font-medium transition-colors duration-200 relative group">
                  Tools
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-pink-500 group-hover:w-full transition-all duration-300"></span>
                </Link>
                <Link href="/tes-level" className="text-orange-700 dark:text-orange-300 hover:text-red-600 dark:hover:text-pink-400 font-medium transition-colors duration-200 relative group">
                  Tes
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-pink-500 group-hover:w-full transition-all duration-300"></span>
                </Link>
                
                <button
                  onClick={toggleDarkMode}
                  className="p-3 rounded-xl bg-gradient-to-r from-orange-200 to-pink-200 dark:from-gray-700 dark:to-gray-600 hover:from-orange-300 hover:to-pink-300 dark:hover:from-gray-600 dark:hover:to-gray-500 transition-all duration-300 transform hover:scale-110"
                  aria-label="Toggle dark mode"
                >
                  {darkMode ? (
                    <SunIcon className="w-5 h-5 text-orange-600" />
                  ) : (
                    <MoonIcon className="w-5 h-5 text-orange-700" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main>
          <Component {...pageProps} />
        </main>

        {/* Footer */}
        <footer className="glass-card mx-4 mb-4 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center">
              <p className="text-orange-700 dark:text-orange-300 font-medium">
                © 2024 BelajarKorea.id - Tool praktis untuk belajar bahasa Korea
              </p>
              <p className="text-sm text-orange-600 dark:text-orange-400 mt-2">
                Dibuat dengan <span className="text-red-500 animate-pulse">❤️</span> untuk para pembelajar bahasa Korea
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
