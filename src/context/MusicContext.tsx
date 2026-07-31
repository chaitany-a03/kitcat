import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import backgroundMusic from '../assets/music/Snowman - Sia.m4a';

interface MusicContextType {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  currentTrack: string | null;
  playTrack: (src?: string) => void;
  pauseTrack: () => void;
  togglePlay: () => void;
  toggleMute: () => void;
  changeVolume: (volume: number) => void;
}

const MusicContext = createContext<MusicContextType | undefined>(undefined);

export const MusicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.3); // Initial 30% volume
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Initialize native HTML5 Audio element on mount
  useEffect(() => {
    try {
      const audio = new Audio(backgroundMusic);
      audio.loop = true;
      audio.volume = 0; // Starts at 0 for 2s fade-in
      audio.muted = isMuted;
      audio.preload = 'auto';

      audio.onplay = () => setIsPlaying(true);
      audio.onpause = () => setIsPlaying(false);
      audio.onended = () => setIsPlaying(false);

      audioRef.current = audio;
    } catch (err) {
      console.warn('Audio init silent error:', err);
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (fadeIntervalRef.current) {
        clearInterval(fadeIntervalRef.current);
      }
    };
  }, []);

  // Sync volume with Audio element when changed by user
  useEffect(() => {
    if (audioRef.current && isPlaying && !fadeIntervalRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume, isPlaying]);

  // Sync mute state with Audio element
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  // Start playing with 2-second fade-in over target 30% volume
  const playTrack = () => {
    if (!audioRef.current) return;

    if (fadeIntervalRef.current) {
      clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }

    audioRef.current.volume = 0;
    const playPromise = audioRef.current.play();

    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          // 2-second fade in (20 steps of 100ms)
          let currentVol = 0;
          const targetVol = volume; // 0.3
          const increment = targetVol / 20;

          fadeIntervalRef.current = setInterval(() => {
            currentVol = Math.min(targetVol, currentVol + increment);
            if (audioRef.current) {
              audioRef.current.volume = currentVol;
            }
            if (currentVol >= targetVol) {
              if (fadeIntervalRef.current) {
                clearInterval(fadeIntervalRef.current);
                fadeIntervalRef.current = null;
              }
            }
          }, 100);
        })
        .catch((err) => {
          console.warn('Audio play error (user gesture required):', err);
        });
    }
  };

  const pauseTrack = () => {
    if (fadeIntervalRef.current) {
      clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      pauseTrack();
    } else {
      playTrack();
    }
  };

  const toggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  const changeVolume = (vol: number) => {
    const clamped = Math.max(0, Math.min(1, vol));
    setVolume(clamped);
    if (audioRef.current && !fadeIntervalRef.current) {
      audioRef.current.volume = clamped;
    }
  };

  return (
    <MusicContext.Provider
      value={{
        isPlaying,
        isMuted,
        volume,
        currentTrack: backgroundMusic,
        playTrack,
        pauseTrack,
        togglePlay,
        toggleMute,
        changeVolume,
      }}
    >
      {children}
    </MusicContext.Provider>
  );
};

export const useMusic = () => {
  const context = useContext(MusicContext);
  if (context === undefined) {
    throw new Error('useMusic must be used within a MusicProvider');
  }
  return context;
};
