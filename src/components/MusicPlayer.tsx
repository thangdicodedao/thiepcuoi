import { useState, useEffect, useRef } from 'react';
import { Music, Pause } from 'lucide-react';
import { motion } from 'framer-motion';

// Replace these with actual mp3 URLs or local paths in public/music/
const PLAYLIST = [
  '/music/song1.mp3',
  '/music/song2.mp3',
  '/music/song3.mp3'
];

const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Select a random song on mount
    const randomSong = PLAYLIST[Math.floor(Math.random() * PLAYLIST.length)];
    const audio = new Audio(randomSong);
    audio.loop = true; // Auto-loop the song
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(e => console.error("Audio play failed:", e));
      setIsPlaying(true);
      setHasInteracted(true);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={togglePlay}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-colors ${
          isPlaying ? 'bg-wedding-pink-dark text-wedding-brown' : 'bg-white text-wedding-brown'
        } border border-wedding-pink-dark`}
      >
        {isPlaying ? (
          <Pause className="w-6 h-6" />
        ) : (
          <Music className="w-6 h-6" />
        )}

        {isPlaying && (
          <span className="absolute inset-0 rounded-full border-2 border-wedding-pink-dark animate-ping opacity-75"></span>
        )}
      </motion.button>

      {!hasInteracted && (
        <div className="absolute top-0 right-full mr-4 bg-white px-3 py-1 rounded-lg shadow whitespace-nowrap text-sm text-wedding-brown pointer-events-none mt-3 animate-pulse">
          Bật nhạc nhé!
          <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 border-y-8 border-y-transparent border-l-8 border-l-white"></div>
        </div>
      )}
    </div>
  );
};

export default MusicPlayer;
