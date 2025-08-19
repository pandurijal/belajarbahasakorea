import { GetStaticProps, GetStaticPaths } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import fs from 'fs';
import path from 'path';
import KartuKosakata from '../../components/KartuKosakata';

interface Kata {
  korea: string;
  arti: string;
  romaji: string;
  audio: string;
}

interface KosakataData {
  judul: string;
  kata: Kata[];
}

interface KosakataPageProps {
  data: KosakataData;
  slug: string;
  availableCategories: string[];
}

const getCategoryName = (category: string): string => {
  const categoryNames: { [key: string]: string } = {
    'makanan': 'Makanan',
    'emosi': 'Emosi',
    'keluarga': 'Keluarga',
    'warna': 'Warna',
    'tubuh': 'Bagian Tubuh',
    'hewan': 'Hewan',
    'waktu': 'Waktu',
    'angka': 'Angka',
    'pakaian': 'Pakaian'
  };
  return categoryNames[category] || category;
};

export default function KosakataPage({ data, slug, availableCategories }: KosakataPageProps) {
  return (
    <>
      <Head>
        <title>{data.judul} - Belajar Bahasa Korea</title>
        <meta name="description" content={`Pelajari ${data.judul.toLowerCase()} dalam bahasa Korea. Dilengkapi dengan audio dan arti dalam bahasa Indonesia.`} />
      </Head>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <nav className="text-sm breadcrumbs mb-4">
            <Link href="/" className="text-blue-600 dark:text-blue-400 hover:underline">
              Home
            </Link>
            <span className="mx-2 text-gray-500">/</span>
            <span className="text-gray-600 dark:text-gray-300">Kosakata</span>
            <span className="mx-2 text-gray-500">/</span>
            <span className="text-gray-900 dark:text-white">{data.judul}</span>
          </nav>
          
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {data.judul}
          </h1>
          
          <div className="flex flex-wrap gap-2 mb-6">
            {availableCategories.map((category) => (
              <Link 
                key={category}
                href={`/kosakata/${category}`}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  category === slug 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                {getCategoryName(category)}
              </Link>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              href={`/flashcard/${slug}`}
              className="btn-primary inline-block text-center"
            >
              Mode Flashcard
            </Link>
            <Link 
              href="/tes-level"
              className="btn-secondary inline-block text-center"
            >
              Tes Kemampuan
            </Link>
          </div>
        </div>

        {/* Vocabulary Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.kata.map((kata, index) => (
            <KartuKosakata
              key={index}
              korea={kata.korea}
              arti={kata.arti}
              romaji={kata.romaji}
              audio={kata.audio}
            />
          ))}
        </div>

        {/* Progress Section */}
        <div className="mt-12 bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Progress Belajar
          </h2>
          <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-3 mb-4">
            <div 
              className="bg-blue-600 h-3 rounded-full transition-all duration-300"
              style={{ width: '100%' }}
            ></div>
          </div>
          <p className="text-gray-600 dark:text-gray-300">
            Kamu telah melihat {data.kata.length} kosakata dari kategori {data.judul.toLowerCase()}
          </p>
        </div>
      </div>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const dataDirectory = path.join(process.cwd(), 'data/kosakata');
  const filenames = fs.readdirSync(dataDirectory);
  
  const paths = filenames.map((name) => ({
    params: {
      slug: name.replace(/\.json$/, ''),
    },
  }));

  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const slug = params?.slug as string;
  const filePath = path.join(process.cwd(), 'data/kosakata', `${slug}.json`);
  const jsonData = fs.readFileSync(filePath, 'utf8');
  const data = JSON.parse(jsonData);

  // Get all available categories
  const dataDirectory = path.join(process.cwd(), 'data/kosakata');
  const filenames = fs.readdirSync(dataDirectory);
  const availableCategories = filenames.map(name => name.replace(/\.json$/, ''));

  return {
    props: {
      data,
      slug,
      availableCategories,
    },
  };
};
