import { GetStaticProps, GetStaticPaths } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import fs from 'fs';
import path from 'path';
import FrasaCard from '../../components/FrasaCard';

interface Frasa {
  korea: string;
  arti: string;
  romaji: string;
  audio: string;
}

interface FrasaData {
  judul: string;
  frasa: Frasa[];
}

interface FrasaPageProps {
  data: FrasaData;
  slug: string;
  availableCategories: string[];
}

export default function FrasaPage({ data, slug, availableCategories }: FrasaPageProps) {
  return (
    <>
      <Head>
        <title>{data.judul} - Belajar Bahasa Korea</title>
        <meta name="description" content={`Pelajari ${data.judul.toLowerCase()} dalam bahasa Korea. Frasa praktis untuk kehidupan sehari-hari dengan audio dan terjemahan.`} />
      </Head>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <nav className="text-sm breadcrumbs mb-4">
            <Link href="/" className="text-blue-600 dark:text-blue-400 hover:underline">
              Home
            </Link>
            <span className="mx-2 text-gray-500">/</span>
            <span className="text-gray-600 dark:text-gray-300">Frasa</span>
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
                href={`/frasa/${category}`}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  category === slug 
                    ? 'bg-green-600 text-white' 
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                {category === 'belanja' ? 'Belanja' : 'Perjalanan'}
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

        {/* Phrases Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {data.frasa.map((frasa, index) => (
            <FrasaCard
              key={index}
              korea={frasa.korea}
              arti={frasa.arti}
              romaji={frasa.romaji}
              audio={frasa.audio}
            />
          ))}
        </div>

        {/* Tips Section */}
        <div className="mt-12 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            💡 Tips Menggunakan Frasa
          </h2>
          <div className="grid md:grid-cols-2 gap-4 text-gray-700 dark:text-gray-300">
            <div>
              <h3 className="font-medium mb-2">Saat Berlatih:</h3>
              <ul className="space-y-1 text-sm">
                <li>• Dengarkan audio berulang kali</li>
                <li>• Coba ucapkan dengan intonasi yang tepat</li>
                <li>• Hafalkan situasi penggunaannya</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-2">Saat Praktek:</h3>
              <ul className="space-y-1 text-sm">
                <li>• Mulai dengan frasa yang sederhana</li>
                <li>• Gunakan gesture yang sesuai</li>
                <li>• Jangan takut untuk mencoba</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Progress Section */}
        <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Progress Belajar
          </h2>
          <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-3 mb-4">
            <div 
              className="bg-green-600 h-3 rounded-full transition-all duration-300"
              style={{ width: '100%' }}
            ></div>
          </div>
          <p className="text-gray-600 dark:text-gray-300">
            Kamu telah melihat {data.frasa.length} frasa dari kategori {data.judul.toLowerCase()}
          </p>
        </div>
      </div>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const dataDirectory = path.join(process.cwd(), 'data/frasa');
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
  const filePath = path.join(process.cwd(), 'data/frasa', `${slug}.json`);
  const jsonData = fs.readFileSync(filePath, 'utf8');
  const data = JSON.parse(jsonData);

  // Get all available categories
  const dataDirectory = path.join(process.cwd(), 'data/frasa');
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
