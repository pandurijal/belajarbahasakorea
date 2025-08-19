import Head from 'next/head';
import Link from 'next/link';
import { 
  BookOpenIcon,
  ChatBubbleLeftRightIcon,
  RectangleStackIcon,
  BeakerIcon,
  AcademicCapIcon,
  LanguageIcon
} from '@heroicons/react/24/outline';

export default function Home() {
  const features = [
    {
      title: 'Kosakata',
      description: 'Pelajari kosakata Korea berdasarkan kategori seperti makanan, emosi, dan lainnya',
      icon: BookOpenIcon,
      href: '/kosakata/keluarga',
      gradient: 'from-red-400 to-orange-500',
      emoji: '📚'
    },
    {
      title: 'Frasa',
      description: 'Frasa praktis untuk situasi sehari-hari seperti belanja dan perjalanan',
      icon: ChatBubbleLeftRightIcon,
      href: '/frasa/belanja',
      gradient: 'from-orange-400 to-pink-500',
      emoji: '💬'
    },
    {
      title: 'Flashcard',
      description: 'Latihan dengan flashcard interaktif untuk mengingat kosakata',
      icon: RectangleStackIcon,
      href: '/flashcard/keluarga',
      gradient: 'from-pink-400 to-red-500',
      emoji: '🎴'
    },
    {
      title: 'Romanisasi',
      description: 'Tool untuk mengkonversi teks Latin ke Hangul Korea',
      icon: LanguageIcon,
      href: '/tools/romanisasi',
      gradient: 'from-red-500 to-orange-400',
      emoji: '🔄'
    },
    {
      title: 'Tes Level',
      description: 'Uji kemampuan dengan 200+ soal acak. Pilih 20-50 pertanyaan per tes!',
      icon: AcademicCapIcon,
      href: '/tes-level',
      gradient: 'from-orange-500 to-pink-400',
      emoji: '🎯'
    },
    {
      title: 'Chart Hangul',
      description: 'Pelajari sistem penulisan Korea dengan chart interaktif',
      icon: BeakerIcon,
      href: '/hangul',
      gradient: 'from-pink-500 to-red-400',
      emoji: '🔤'
    }
  ];

  return (
    <>
      <Head>
        <title>Belajar Bahasa Korea - Tool Praktis untuk Belajar Korea</title>
        <meta name="description" content="Tool praktis untuk belajar bahasa Korea: kosakata, frasa, flashcard, dan tes level. Gratis dan mudah digunakan!" />
      </Head>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="py-20 text-center relative">
          <div className="absolute inset-0 bg-gradient-to-br from-red-100/50 via-orange-100/50 to-pink-100/50 dark:from-red-900/20 dark:via-orange-900/20 dark:to-pink-900/20 rounded-3xl -z-10"></div>
          <h1 className="text-5xl md:text-7xl font-extrabold gradient-text mb-6 bounce-in">
            Belajar Bahasa Korea
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-pink-500 floating">
              🌸 Tanpa Ribet 🌸
            </span>
          </h1>
          <p className="text-xl text-gray-700 dark:text-gray-200 max-w-2xl mx-auto mb-8">
            Tool praktis untuk mempelajari bahasa Korea dengan mudah. 
            Akses kosakata, frasa, flashcard, dan tes level secara gratis!
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/kosakata/keluarga" className="btn-primary inline-flex items-center space-x-2">
              <span>🚀</span>
              <span>Mulai Belajar</span>
            </Link>
            <Link href="/tes-level" className="btn-secondary inline-flex items-center space-x-2">
              <span>🎯</span>
              <span>Tes Level Korea</span>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="py-20">
          <h2 className="text-4xl font-bold text-center gradient-text mb-12">
            🎉 Fitur Pembelajaran 🎉
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Link key={feature.title} href={feature.href} className="group">
                  <div className="card group-hover:scale-105 transform transition-all duration-300 cursor-pointer relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-red-200/50 to-pink-200/50 rounded-bl-full transform rotate-45 translate-x-4 -translate-y-4"></div>
                    <div className={`bg-gradient-to-br ${feature.gradient} w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg mb-4 transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-300 floating`} style={{animationDelay: `${index * 0.2}s`}}>
                      <span className="text-3xl">{feature.emoji}</span>
                    </div>
                    <h3 className="text-2xl font-bold gradient-text mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      {feature.description}
                    </p>
                    <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-8 h-8 bg-gradient-to-r from-red-400 to-pink-400 rounded-full flex items-center justify-center text-white font-bold">
                        →
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Statistics */}
        <div className="py-20 glass-card relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 via-orange-500/10 to-pink-500/10 -z-10"></div>
          <div className="text-center">
            <h2 className="text-4xl font-bold gradient-text mb-12">
              ✨ Kenapa Pilih BelajarKorea.id? ✨
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="transform hover:scale-110 transition-all duration-300">
                <div className="text-6xl font-extrabold bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent mb-2 floating">200+</div>
                <div className="text-xl font-semibold text-orange-700 dark:text-orange-300">🎯 Soal Tes Level</div>
              </div>
              <div className="transform hover:scale-110 transition-all duration-300">
                <div className="text-6xl font-extrabold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent mb-2 floating" style={{animationDelay: '0.2s'}}>9</div>
                <div className="text-xl font-semibold text-orange-700 dark:text-orange-300">📚 Kategori Kosakata</div>
              </div>
              <div className="transform hover:scale-110 transition-all duration-300">
                <div className="text-6xl font-extrabold bg-gradient-to-r from-pink-500 to-red-500 bg-clip-text text-transparent mb-2 floating" style={{animationDelay: '0.4s'}}>100%</div>
                <div className="text-xl font-semibold text-orange-700 dark:text-orange-300">🎉 Gratis</div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="py-20 text-center relative">
          <div className="absolute inset-0 bg-gradient-to-br from-pink-100/50 via-red-100/50 to-orange-100/50 dark:from-pink-900/20 dark:via-red-900/20 dark:to-orange-900/20 rounded-3xl -z-10"></div>
          <h2 className="text-4xl font-bold gradient-text mb-6">
            🚀 Siap Memulai Perjalanan Belajar Korea? 🚀
          </h2>
          <p className="text-xl text-gray-700 dark:text-gray-200 mb-8 max-w-2xl mx-auto">
            Mulai dari dasar dan berkembang dengan tool-tool praktis kami. 
            <span className="font-semibold text-red-500">Gratis selamanya!</span>
          </p>
          <Link href="/kosakata/keluarga" className="btn-primary inline-flex items-center space-x-2 text-xl px-10 py-4">
            <span>✨</span>
            <span>Mulai Sekarang</span>
            <span>✨</span>
          </Link>
        </div>
      </div>
    </>
  );
}
