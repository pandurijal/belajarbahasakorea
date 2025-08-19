import { useState } from 'react';
import { PlayIcon, PauseIcon, SpeakerWaveIcon } from '@heroicons/react/24/solid';

interface AudioPlayerProps {
  audioSrc: string;
  className?: string;
}

export default function AudioPlayer({ audioSrc, className = '' }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audio] = useState(() => {
    if (typeof window !== 'undefined') {
      const audioElement = new Audio(audioSrc);
      audioElement.addEventListener('ended', () => setIsPlaying(false));
      return audioElement;
    }
    return null;
  });

  const togglePlay = () => {
    if (!audio) return;
    
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().catch(console.error);
      setIsPlaying(true);
    }
  };

  return (
    <button
      onClick={togglePlay}
      className={`inline-flex items-center justify-center p-2 rounded-full bg-blue-500 hover:bg-blue-600 text-white transition-colors duration-200 ${className}`}
      aria-label="Play audio"
    >
      {isPlaying ? (
        <PauseIcon className="w-4 h-4" />
      ) : (
        <PlayIcon className="w-4 h-4" />
      )}
    </button>
  );
}
