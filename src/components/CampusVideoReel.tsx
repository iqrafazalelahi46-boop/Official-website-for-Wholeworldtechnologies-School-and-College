import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { CAMPUS_TOUR_CHAPTERS } from '../lib/defaults';

interface CampusVideoReelProps {
  compact?: boolean;
}

export function CampusVideoReel({ compact = false }: CampusVideoReelProps) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const chapter = CAMPUS_TOUR_CHAPTERS[index];

  useEffect(() => {
    if (!playing) return;
    const stepMs = 100;
    const totalMs = chapter.durationSec * 1000;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        const next = prev + (stepMs / totalMs) * 100;
        if (next >= 100) {
          setIndex((cur) => (cur + 1) % CAMPUS_TOUR_CHAPTERS.length);
          return 0;
        }
        return next;
      });
    }, stepMs);
    return () => window.clearInterval(timer);
  }, [playing, chapter.durationSec, index]);

  const selectSlide = (nextIdx: number) => {
    const normalized =
      (nextIdx + CAMPUS_TOUR_CHAPTERS.length) % CAMPUS_TOUR_CHAPTERS.length;
    setIndex(normalized);
    setProgress(0);
  };

  return (
    <div className="bg-navy-deep text-white rounded-xl overflow-hidden border border-navy-soft shadow-lg">
      {/* Main Viewport */}
      <div className={`relative ${compact ? 'aspect-[16/9]' : 'aspect-[16/9] max-h-[540px] w-full'} bg-navy-deep overflow-hidden`}>
        <img
          key={`${chapter.id}-${playing ? 'play' : 'pause'}`}
          src={chapter.image}
          alt={chapter.alt}
          className={`w-full h-full object-cover ${playing ? chapter.motionClass : ''}`}
        />

        {/* Contrast scrim for legible controls and caption */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#09172E]/90 via-[#09172E]/20 to-[#09172E]/30" />

        {/* Center Play Trigger when paused */}
        {!playing && (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label="Play virtual campus tour video"
            className="absolute inset-0 flex items-center justify-center group cursor-pointer focus:outline-none"
          >
            <span className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gold/95 hover:bg-gold text-white shadow-xl transition-transform group-hover:scale-105">
              <Play className="w-7 h-7 sm:w-8 sm:h-8 ml-1" fill="currentColor" aria-hidden="true" />
            </span>
          </button>
        )}

        {/* Top-left Label */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs font-medium text-white/90">
          <span className="tracking-wide">
            Campus Virtual Tour · {index + 1} / {CAMPUS_TOUR_CHAPTERS.length}
          </span>
          <span className="tabular-nums text-white/75">
            {playing ? 'Playing' : 'Preview Reel'}
          </span>
        </div>

        {/* Bottom Overlay Text + Controls */}
        <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 space-y-3">
          <div className="max-w-2xl">
            <h3 className="font-serif-display text-lg sm:text-2xl font-semibold text-white leading-snug">
              {chapter.title}
            </h3>
            <p className="text-xs sm:text-sm text-white/80 mt-1 line-clamp-2">
              {chapter.subtitle}
            </p>
          </div>

          {/* Progress Bar */}
          <div className="h-1 w-full bg-white/25 rounded-full overflow-hidden">
            <div
              className="h-full bg-gold-bright transition-[width] duration-100 ease-linear"
              style={{ width: `${playing ? progress : 0}%` }}
            />
          </div>

          {/* Playback Controls */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-white/15 hover:bg-white/25 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                {playing ? (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    Play Tour
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => selectSlide(index - 1)}
                aria-label="Previous chapter"
                className="p-1.5 rounded-md bg-white/10 hover:bg-white/25 text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => selectSlide(index + 1)}
                aria-label="Next chapter"
                className="p-1.5 rounded-md bg-white/10 hover:bg-white/25 text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <span className="hidden sm:inline text-xs text-white/70">
              Replace or add YouTube videos anytime in Admin Panel
            </span>
          </div>
        </div>
      </div>

      {/* Chapter Strip */}
      <div className="bg-navy px-3 py-3 flex items-center gap-2 overflow-x-auto">
        {CAMPUS_TOUR_CHAPTERS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              selectSlide(i);
              setPlaying(true);
            }}
            className={`shrink-0 flex items-center gap-2.5 pr-3 pl-1.5 py-1 rounded-md text-left transition-colors cursor-pointer border ${
              i === index
                ? 'bg-navy-soft border-gold text-white'
                : 'border-transparent text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <img
              src={item.image}
              alt=""
              className="w-12 h-8 object-cover rounded shrink-0"
            />
            <span className="text-xs font-medium whitespace-nowrap">
              {item.title.replace(/^\d+\.\s*/, '')}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
