import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowRightIcon, ClipboardIcon, CheckIcon } from '@heroicons/react/24/outline';

export default function RomanisasiPage() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);

  // Simple romanization mapping (mock implementation)
  const romanizationMap: { [key: string]: string } = {
    'annyeong': '안녕',
    'annyeonghaseyo': '안녕하세요',
    'gamsahamnida': '감사합니다',
    'saranghae': '사랑해',
    'mianhae': '미안해',
    'ne': '네',
    'aniyo': '아니요',
    'jal': '잘',
    'mot': '못',
    'hal': '할',
    'su': '수',
    'isseoyo': '있어요',
    'eopseoyo': '없어요',
    'joayo': '좋아요',
    'silheoyo': '싫어요',
    'molla': '몰라',
    'ara': '알아',
    'mollayo': '몰라요',
    'arayo': '알아요',
    'wae': '왜',
    'eodie': '어디에',
    'eodiseo': '어디서',
    'eottae': '어때',
    'eotteoke': '어떻게',
    'museun': '무슨',
    'nugu': '누구',
    'eonje': '언제',
    'eolma': '얼마',
    'mwo': '뭐',
    'bap': '밥',
    'mul': '물',
    'cha': '차',
    'coffee': '커피',
    'kimbap': '김밥',
    'ramyeon': '라면'
  };

  const handleInputChange = (value: string) => {
    setInput(value);
    
    // Simple conversion logic
    const words = value.toLowerCase().split(' ');
    const converted = words.map(word => {
      // Remove punctuation for lookup
      const cleanWord = word.replace(/[.,!?]/g, '');
      return romanizationMap[cleanWord] || word;
    });
    
    setOutput(converted.join(' '));
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const examples = [
    { roman: 'annyeonghaseyo', hangul: '안녕하세요', meaning: 'Halo (formal)' },
    { roman: 'gamsahamnida', hangul: '감사합니다', meaning: 'Terima kasih' },
    { roman: 'saranghae', hangul: '사랑해', meaning: 'Aku cinta kamu' },
    { roman: 'mianhae', hangul: '미안해', meaning: 'Maaf' },
  ];

  return (
    <>
      <Head>
        <title>Tool Romanisasi Korea - Belajar Bahasa Korea</title>
        <meta name="description" content="Konversi teks romanisasi Latin ke Hangul Korea. Tool praktis untuk belajar penulisan bahasa Korea." />
      </Head>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <nav className="text-sm breadcrumbs mb-4">
            <Link href="/" className="text-blue-600 dark:text-blue-400 hover:underline">
              Home
            </Link>
            <span className="mx-2 text-gray-500">/</span>
            <span className="text-gray-600 dark:text-gray-300">Tools</span>
            <span className="mx-2 text-gray-500">/</span>
            <span className="text-gray-900 dark:text-white">Romanisasi</span>
          </nav>
          
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Tool Romanisasi Korea
          </h1>
          
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
            Konversi teks romanisasi Latin ke tulisan Hangul Korea dengan mudah
          </p>
        </div>

        {/* Main Tool */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Masukkan Romanisasi:
              </label>
              <textarea
                value={input}
                onChange={(e) => handleInputChange(e.target.value)}
                placeholder="Contoh: annyeonghaseyo"
                className="w-full h-32 p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Output */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Hasil Hangul:
              </label>
              <div className="relative">
                <textarea
                  value={output}
                  readOnly
                  className="w-full h-32 p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-600 text-gray-900 dark:text-white text-lg font-medium"
                />
                {output && (
                  <button
                    onClick={copyToClipboard}
                    className="absolute top-2 right-2 p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors duration-200"
                    title="Copy to clipboard"
                  >
                    {copied ? (
                      <CheckIcon className="w-5 h-5 text-green-600" />
                    ) : (
                      <ClipboardIcon className="w-5 h-5" />
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-6">
            <ArrowRightIcon className="w-6 h-6 text-orange-500" />
          </div>
        </div>

        {/* Examples */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Contoh Konversi
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {examples.map((example, index) => (
              <div 
                key={index}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 cursor-pointer"
                onClick={() => handleInputChange(example.roman)}
              >
                <div className="text-sm text-gray-500 dark:text-gray-400">Romanisasi:</div>
                <div className="font-medium text-gray-900 dark:text-white mb-1">{example.roman}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Hangul:</div>
                <div className="text-lg font-bold text-blue-600 dark:text-blue-400 mb-1">{example.hangul}</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">{example.meaning}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            📝 Cara Menggunakan
          </h2>
          <div className="grid md:grid-cols-2 gap-4 text-gray-700 dark:text-gray-300">
            <div>
              <h3 className="font-medium mb-2">Langkah-langkah:</h3>
              <ol className="space-y-1 text-sm list-decimal list-inside">
                <li>Ketik kata atau frasa dalam romanisasi</li>
                <li>Lihat hasil konversi Hangul di sebelah kanan</li>
                <li>Klik tombol copy untuk menyalin hasil</li>
                <li>Coba contoh dengan mengklik kartu contoh</li>
              </ol>
            </div>
            <div>
              <h3 className="font-medium mb-2">Tips:</h3>
              <ul className="space-y-1 text-sm">
                <li>• Gunakan huruf kecil untuk hasil terbaik</li>
                <li>• Ketik per kata, dipisah dengan spasi</li>
                <li>• Tool ini mendukung kata-kata umum</li>
                <li>• Untuk kata yang tidak dikenal, akan tetap ditampilkan</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Limitations */}
        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
          <h3 className="font-medium text-amber-800 dark:text-amber-200 mb-2">
            ⚠️ Catatan Penting
          </h3>
          <p className="text-sm text-amber-700 dark:text-amber-300">
            Tool ini adalah implementasi sederhana untuk pembelajaran dasar. 
            Untuk konversi yang lebih akurat dan lengkap, disarankan menggunakan 
            kamus atau tool romanisasi profesional.
          </p>
        </div>
      </div>
    </>
  );
}
