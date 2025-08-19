import { useState, useEffect } from 'react';
import AudioPlayer from './AudioPlayer';
import { HeartIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

interface FrasaCardProps {
  korea: string;
  arti: string;
  romaji: string;
  audio: string;
}

export default function FrasaCard({ korea, arti, romaji, audio }: FrasaCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('favoritePhrases') || '[]');
    setIsFavorite(favorites.includes(korea));
  }, [korea]);

  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem('favoritePhrases') || '[]');
    if (isFavorite) {
      const newFavorites = favorites.filter((fav: string) => fav !== korea);
      localStorage.setItem('favoritePhrases', JSON.stringify(newFavorites));
      setIsFavorite(false);
    } else {
      favorites.push(korea);
      localStorage.setItem('favoritePhrases', JSON.stringify(favorites));
      setIsFavorite(true);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200 border-l-4 border-green-500">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
            {korea}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-2 italic">
            {romaji}
          </p>
          <p className="text-base text-gray-600 dark:text-gray-300 italic">
            {arti}
          </p>
        </div>
        <button
          onClick={toggleFavorite}
          className="ml-4 text-red-500 hover:text-red-600 transition-colors duration-200"
          aria-label="Toggle favorite"
        >
          {isFavorite ? (
            <HeartSolidIcon className="w-6 h-6" />
          ) : (
            <HeartIcon className="w-6 h-6" />
          )}
        </button>
      </div>
      <div className="flex justify-end">
        <AudioPlayer audioSrc={audio} />
      </div>
    </div>
  );
}
