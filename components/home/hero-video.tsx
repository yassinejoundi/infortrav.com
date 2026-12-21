"use client";

import { PauseIcon, PlayIcon } from "@phosphor-icons/react/ssr";
import { useEffect, useRef, useState } from "react";

export function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [reducedMotion, setReducedMotion] = useState<boolean | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);

    updatePreference();
    preference.addEventListener("change", updatePreference);

    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const element = video.current;
    if (!element || reducedMotion === null) return;

    if (reducedMotion) {
      element.pause();
      return;
    }

    void element.play().catch(() => setIsPlaying(false));
  }, [reducedMotion]);

  function togglePlayback() {
    const element = video.current;
    if (!element) return;

    if (element.paused) {
      void element.play().catch(() => setIsPlaying(false));
    } else {
      element.pause();
    }
  }

  return (
    <>
      <video
        ref={video}
        className="hero-video"
        src="/medias/infortrav-hero.mp4"
        poster="/medias/infortrav-hero-poster.jpg"
        autoPlay={reducedMotion === false}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Film d’accueil muet d’INFOR TRAV"
        aria-describedby="hero-video-description"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      <button
        className="hero-video-control"
        type="button"
        aria-label={isPlaying ? "Mettre le film en pause" : "Lire le film"}
        aria-pressed={isPlaying}
        onClick={togglePlayback}
      >
        {isPlaying ? (
          <PauseIcon size={19} weight="fill" aria-hidden="true" />
        ) : (
          <PlayIcon size={19} weight="fill" aria-hidden="true" />
        )}
      </button>
      <span className="sr-only" id="hero-video-description">
        Film muet de quinze secondes présentant la construction, la rénovation, les finitions,
        l’électricité et la climatisation. Un plan de stock est signalé dans le film.
      </span>
    </>
  );
}
