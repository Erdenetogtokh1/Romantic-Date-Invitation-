import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

const START_SECONDS = 14;

interface Props {
  audioUrl: string;
}

export default function AudioPlayer({ audioUrl }: Props) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const startAutomatically = () => {
      if (audio.paused) play(audio);
    };

    if (audio.readyState >= HTMLMediaElement.HAVE_METADATA) {
      startAutomatically();
    } else {
      audio.addEventListener('loadedmetadata', startAutomatically, { once: true });
      return () => audio.removeEventListener('loadedmetadata', startAutomatically);
    }
  }, [audioUrl]);

  const play = (audio: HTMLAudioElement, restart = false) => {
    if (restart || audio.currentTime < START_SECONDS) {
      audio.currentTime = START_SECONDS;
    }
    audio.play().catch(() => setIsPlaying(false));
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) play(audio);
    else audio.pause();
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="fixed top-4 right-4 z-40 flex items-center gap-2">
      <button
        type="button"
        onClick={togglePlay}
        title={isPlaying ? "Хөгжмийг түр зогсоох" : "Хөгжим тоглуулах"}
        className="h-10 px-3 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center cursor-pointer hover:scale-105 transition-transform shadow-lg border border-white/10 text-white/80 hover:text-white text-xs font-semibold gap-1.5 select-none"
      >
        {isPlaying ? (
          <>
            <Pause className="w-4 h-4 fill-current text-[var(--color-romantic-300)]" />
            <span className="hidden sm:inline text-[11px]">Хөгжим тоглож байна</span>
          </>
        ) : (
          <>
            <Play className="w-4 h-4 fill-current ml-0.5" />
            <span className="hidden sm:inline text-[11px]">Хөгжим тоглуулах</span>
          </>
        )}
      </button>
      {isPlaying && (
          <button
            type="button"
            aria-label={isMuted ? "Дууг нээх" : "Дууг хаах"}
            onClick={toggleMute}
            className="p-3 rounded-full bg-black/40 hover:text-white text-white/80 transition-colors"
          >
            {isMuted ? <VolumeX size={12} /> : <Volume2 size={12} />}
          </button>
      )}

      <audio
        ref={audioRef}
        src={audioUrl}
        preload="metadata"
        
        onEnded={event => play(event.currentTarget, true)}
        onPlaying={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        id="romantic-audio-player"
      />
    </div>
  );
}
