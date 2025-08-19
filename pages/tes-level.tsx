import { GetStaticProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import fs from 'fs';
import path from 'path';
import { CheckCircleIcon, XCircleIcon, ArrowRightIcon, CogIcon } from '@heroicons/react/24/solid';

interface Question {
  pertanyaan: string;
  pilihan: string[];
  jawaban: string;
  kategori: string;
  tipe: string;
}

interface TesLevelProps {
  allQuestions: Question[];
}

export default function TesLevelPage({ allQuestions }: TesLevelProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<string[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [questionCount, setQuestionCount] = useState(25);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    // Load progress from localStorage
    const savedProgress = localStorage.getItem('quizProgress');
    if (savedProgress) {
      const progress = JSON.parse(savedProgress);
      setCurrentQuestion(progress.currentQuestion || 0);
      setSelectedAnswers(progress.selectedAnswers || []);
      setQuizStarted(progress.quizStarted || false);
    }
  }, []);

  useEffect(() => {
    // Save progress to localStorage
    const progress = {
      currentQuestion,
      selectedAnswers,
      quizStarted,
    };
    localStorage.setItem('quizProgress', JSON.stringify(progress));
  }, [currentQuestion, selectedAnswers, quizStarted]);

  const handleStartQuiz = () => {
    // Generate random questions from the comprehensive database
    const shuffledQuestions = [...allQuestions].sort(() => Math.random() - 0.5);
    const selectedQuestions = shuffledQuestions.slice(0, questionCount);
    
    setQuestions(selectedQuestions);
    setQuizStarted(true);
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setShowResults(false);
  };

  const handleAnswerSelect = (answer: string) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = answer;
    setSelectedAnswers(newAnswers);
  };

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Calculate score and show results
      const correctAnswers = selectedAnswers.filter((answer, index) => 
        answer === questions[index].jawaban
      ).length;
      setScore(correctAnswers);
      setShowResults(true);
      localStorage.removeItem('quizProgress'); // Clear progress after completion
    }
  };

  const handleRestartQuiz = () => {
    setQuizStarted(false);
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setShowResults(false);
    setScore(0);
    setQuestions([]);
    localStorage.removeItem('quizProgress');
  };

  const getScoreColor = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getRecommendation = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 80) {
      return {
        level: 'Tingkat Menengah',
        suggestion: 'Kamu sudah menguasai dasar-dasar! Coba pelajari frasa dan kosakata yang lebih kompleks.',
        nextStep: '/frasa/perjalanan'
      };
    }
    if (percentage >= 60) {
      return {
        level: 'Tingkat Dasar',
        suggestion: 'Tidak buruk! Fokus pada kosakata dasar dan frasa sehari-hari.',
        nextStep: '/kosakata/makanan'
      };
    }
    return {
      level: 'Tingkat Pemula',
      suggestion: 'Mulai dari dasar dengan mempelajari kosakata dan frasa sederhana.',
      nextStep: '/kosakata/makanan'
    };
  };

  if (!quizStarted) {
    return (
      <>
        <Head>
          <title>Tes Level Bahasa Korea - Belajar Bahasa Korea</title>
          <meta name="description" content="Uji kemampuan bahasa Korea kamu dengan kuis interaktif. Dapatkan rekomendasi materi pembelajaran berdasarkan hasil tes." />
        </Head>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Tes Level Bahasa Korea
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              Uji kemampuan bahasa Korea kamu dengan kuis interaktif dari bank soal {allQuestions.length} pertanyaan
            </p>

            {/* Settings Panel */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <CogIcon className="w-5 h-5" />
                  Pengaturan Tes
                </h2>
                <button
                  onClick={() => setShowSettings(!showSettings)}
                  className="text-blue-600 hover:text-blue-700 text-sm"
                >
                  {showSettings ? 'Sembunyikan' : 'Tampilkan'}
                </button>
              </div>
              
              {showSettings && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Jumlah Pertanyaan: {questionCount}
                    </label>
                    <input
                      type="range"
                      min="20"
                      max="50"
                      step="5"
                      value={questionCount}
                      onChange={(e) => setQuestionCount(Number(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                    />
                    <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                      <span>20</span>
                      <span>35</span>
                      <span>50</span>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Pertanyaan akan dipilih secara acak dari {allQuestions.length} soal yang tersedia
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                Informasi Tes
              </h2>
              <div className="grid md:grid-cols-2 gap-6 text-left">
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white mb-2">Aturan Tes:</h3>
                  <ul className="space-y-1 text-gray-600 dark:text-gray-300 text-sm">
                    <li>• {questionCount} pertanyaan pilihan ganda (acak)</li>
                    <li>• Setiap pertanyaan memiliki 3 pilihan jawaban</li>
                    <li>• Tidak ada batas waktu</li>
                    <li>• Progress akan tersimpan otomatis</li>
                    <li>• Mencakup kosakata dan frasa dasar</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white mb-2">Setelah Selesai:</h3>
                  <ul className="space-y-1 text-gray-600 dark:text-gray-300 text-sm">
                    <li>• Dapatkan skor dan level kamu</li>
                    <li>• Rekomendasi materi pembelajaran</li>
                    <li>• Link ke konten yang sesuai</li>
                    <li>• Analisis hasil per kategori</li>
                    <li>• Review jawaban yang salah</li>
                  </ul>
                </div>
              </div>
            </div>

            <button
              onClick={handleStartQuiz}
              className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200 text-lg"
            >
              🚀 Mulai Tes ({questionCount} Pertanyaan)
            </button>
          </div>
        </div>
      </>
    );
  }

  if (showResults) {
    const recommendation = getRecommendation();
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <>
        <Head>
          <title>Hasil Tes Level - Belajar Bahasa Korea</title>
        </Head>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Hasil Tes Level
            </h1>
          </div>

          {/* Score Display */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 mb-8 text-center">
            <div className={`text-6xl font-bold ${getScoreColor()} mb-4`}>
              {percentage}%
            </div>
            <div className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
              {score} dari {questions.length} benar
            </div>
            <div className="text-lg text-gray-600 dark:text-gray-300">
              Level: {recommendation.level}
            </div>
          </div>

          {/* Recommendation */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              📈 Rekomendasi Pembelajaran
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              {recommendation.suggestion}
            </p>
            <Link href={recommendation.nextStep} className="btn-primary inline-block">
              Mulai Belajar
            </Link>
          </div>

          {/* Category Analysis */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
              📊 Analisis per Kategori
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              {(() => {
                const categoryStats: { [key: string]: { correct: number; total: number } } = {};
                questions.forEach((question, index) => {
                  const category = question.kategori;
                  if (!categoryStats[category]) {
                    categoryStats[category] = { correct: 0, total: 0 };
                  }
                  categoryStats[category].total++;
                  if (selectedAnswers[index] === question.jawaban) {
                    categoryStats[category].correct++;
                  }
                });
                
                return Object.entries(categoryStats).map(([category, stats]) => {
                  const percentage = Math.round((stats.correct / stats.total) * 100);
                  const getColor = () => {
                    if (percentage >= 80) return 'text-green-600 bg-green-50 dark:bg-green-900/20';
                    if (percentage >= 60) return 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20';
                    return 'text-red-600 bg-red-50 dark:bg-red-900/20';
                  };
                  
                  return (
                    <div key={category} className={`p-4 rounded-lg ${getColor()}`}>
                      <div className="font-medium capitalize mb-1">{category.replace('-', ' ')}</div>
                      <div className="text-sm">{stats.correct}/{stats.total} ({percentage}%)</div>
                    </div>
                  );
                });
              })()}
            </div>
          </div>

          {/* Review Answers */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
              📝 Review Jawaban
            </h2>
          <div className="space-y-4">
            {questions.map((question, index) => {
              const isCorrect = selectedAnswers[index] === question.jawaban;
              
              // Extract Korean text from question for romanization display
              const koreanMatch = question.pertanyaan.match(/'([^']+)'/);  
              const koreanText = koreanMatch ? koreanMatch[1] : '';
              
              // Find romanization for the Korean text
              const getRomanization = (korean: string) => {
                // This is a simplified approach - in a real app you'd have a proper lookup
                const romanizationMap: {[key: string]: string} = {
                  '안녕하세요': 'annyeonghaseyo',
                  '감사합니다': 'gamsahamnida',
                  '죄송합니다': 'joesonghamnida',
                  '실례합니다': 'sillyehamnida',
                  '안녕히 가세요': 'annyeonghi-gaseyo',
                  '어디예요?': 'eodiyeyo',
                  '얼마예요?': 'eolmayeyo',
                  '도와주세요': 'dowajuseyo',
                  '이거 주세요': 'igeo-juseyo',
                  '네': 'ne',
                  '아니요': 'aniyo',
                  '모르겠어요': 'moreugesseoyo',
                  '괜찮아요': 'gwaenchanayo',
                  '좋아요': 'johayo',
                  '싫어요': 'silheoyo'
                };
                return romanizationMap[korean] || '';
              };
              
              const romanization = getRomanization(koreanText);
              
              return (
                <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    {isCorrect ? (
                      <CheckCircleIcon className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                    ) : (
                      <XCircleIcon className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                    )}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-medium text-gray-900 dark:text-white">
                          {index + 1}. {question.pertanyaan}
                        </span>
                        <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-gray-600 dark:text-gray-400 capitalize">
                          {question.kategori.replace('-', ' ')}
                        </span>
                      </div>
                      {koreanText && romanization && (
                        <div className="text-xs text-gray-500 dark:text-gray-400 italic mb-2">
                          Pengucapan: {romanization}
                        </div>
                      )}
                      <div className="text-sm text-gray-600 dark:text-gray-300">
                        Jawaban kamu: <span className={isCorrect ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>{selectedAnswers[index]}</span>
                      </div>
                      {!isCorrect && (
                        <div className="text-sm text-gray-600 dark:text-gray-300">
                          Jawaban benar: <span className="text-green-600 font-medium">{question.jawaban}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          </div>

          {/* Actions */}
          <div className="text-center">
            <button
              onClick={handleRestartQuiz}
              className="btn-secondary mr-4"
            >
              Coba Lagi
            </button>
            <Link href="/" className="btn-primary">
              Kembali ke Home
            </Link>
          </div>
        </div>
      </>
    );
  }

  const currentQ = questions[currentQuestion];
  const isAnswered = selectedAnswers[currentQuestion] !== undefined;

  return (
    <>
      <Head>
        <title>Tes Level Bahasa Korea - Pertanyaan {currentQuestion + 1} - Belajar Bahasa Korea</title>
      </Head>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-300 mb-2">
            <span>Pertanyaan {currentQuestion + 1} dari {questions.length}</span>
            <span>{Math.round(((currentQuestion + 1) / questions.length) * 100)}%</span>
          </div>
          <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            {currentQ.pertanyaan}
          </h2>

          <div className="space-y-3">
            {currentQ.pilihan.map((pilihan, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(pilihan)}
                className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-200 ${
                  selectedAnswers[currentQuestion] === pilihan
                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20 text-blue-900 dark:text-blue-100'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white'
                }`}
              >
                <div className="flex items-center">
                  <div className={`w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center ${
                    selectedAnswers[currentQuestion] === pilihan
                      ? 'border-blue-600 bg-blue-600'
                      : 'border-gray-300 dark:border-gray-600'
                  }`}>
                    {selectedAnswers[currentQuestion] === pilihan && (
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    )}
                  </div>
                  {pilihan}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
            disabled={currentQuestion === 0}
            className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Sebelumnya
          </button>

          <button
            onClick={handleNextQuestion}
            disabled={!isAnswered}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {currentQuestion === questions.length - 1 ? 'Selesai' : 'Selanjutnya'}
            <ArrowRightIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  const filePath = path.join(process.cwd(), 'data/tes-level-comprehensive.json');
  const jsonData = fs.readFileSync(filePath, 'utf8');
  const allQuestions = JSON.parse(jsonData);

  return {
    props: {
      allQuestions,
    },
  };
};
