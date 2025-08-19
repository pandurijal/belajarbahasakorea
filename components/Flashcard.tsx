import { useState } from 'react';
import AudioPlayer from './AudioPlayer';
import { ArrowPathIcon } from '@heroicons/react/24/outline';

interface FlashcardProps {
  korea: string;
  arti: string;
  romaji: string;
  audio: string;
  showKorean?: boolean;
}

export default function Flashcard({ korea, arti, romaji, audio, showKorean = true }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div className="relative w-full max-w-md mx-auto">
      <div 
        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 min-h-[200px] cursor-pointer transition-all duration-300 hover:shadow-xl border-2 border-gray-200 dark:border-gray-700"
        onClick={handleFlip}
      >
        <div className="flex flex-col items-center justify-center h-full">
          {!isFlipped ? (
            <div className="text-center">
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {showKorean ? korea : arti}
              </h3>
              {showKorean && (
                <p className="text-sm text-gray-500 dark:text-gray-400 italic mb-4">
                  {romaji}
                </p>
              )}
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Klik untuk melihat {showKorean ? 'arti' : 'bahasa Korea'}
              </p>
            </div>
          ) : (
            <div className="text-center">
              <h3 className="text-2xl font-semibold text-blue-600 dark:text-blue-400 mb-2">
                {showKorean ? arti : korea}
              </h3>
              {!showKorean && (
                <p className="text-sm text-gray-500 dark:text-gray-400 italic mb-4">
                  {romaji}
                </p>
              )}
              <div className="flex justify-center">
                <AudioPlayer audioSrc={audio} />
              </div>
            </div>
          )}
        </div>
        
        <div className="absolute top-4 right-4">
          <ArrowPathIcon className="w-5 h-5 text-gray-400" />
        </div>
      </div>
      
      <div className="text-center mt-4">
        <button
          onClick={handleFlip}
          className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200 text-sm font-medium"
        >
          {isFlipped ? 'Kembali' : 'Lihat Arti'}
        </button>
      </div>
    </div>
  );
}
