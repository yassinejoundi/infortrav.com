"use client";

import { PauseIcon, PlayIcon } from "@phosphor-icons/react/ssr";
import { useEffect, useId, useRef, useState } from "react";
import { cloudinaryImageUrl, cloudinaryVideoUrl } from "@/lib/cloudinary";

export function HeroVideo({
  src = "/medias/infortrav-hero.mp4",
  poster = "/medias/infortrav-hero-poster.jpg",
  label = "Film d’accueil muet d’INFOR TRAV",
  description = "Film muet en plein cadre montrant des travaux de construction, de finition, d’électricité et de climatisation.",
  width = 960,
  height = 720,
  useCloudinary = true,
}: {
  readonly src?: string;
  readonly poster?: string;
  readonly label?: string;
  readonly description?: string;
  readonly width?: number;
  readonly height?: number;
  readonly useCloudinary?: boolean;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const descriptionId = useId();
  const manuallyPaused = useRef(false);
  const [reducedMotion, setReducedMotion] = useState<boolean | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoSrc = useCloudinary ? cloudinaryVideoUrl(src) : src;
  const posterSrc = useCloudinary ? cloudinaryImageUrl(poster, width) : poster;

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

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        element.pause();
        return;
      }

      if (reducedMotion) {
        element.pause();
        return;
      }

      if (manuallyPaused.current) return;
      void element.play().catch(() => setIsPlaying(false));
    }, { threshold: 0.25 });

    observer.observe(element);
    return () => observer.disconnect();
  }, [reducedMotion]);

  function togglePlayback() {
    const element = video.current;
    if (!element) return;

    if (element.paused) {
      manuallyPaused.current = false;
      void element.play().catch(() => setIsPlaying(false));
    } else {
      manuallyPaused.current = true;
      element.pause();
    }
  }

  return (
    <>
      <video
        ref={video}
        className="hero-video"
        src={videoSrc}
        poster={posterSrc}
        width={width}
        height={height}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        aria-describedby={descriptionId}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        Votre navigateur ne permet pas la lecture de cette vidéo.
      </video>
      <button
        className="hero-video-control"
        type="button"
        aria-label={isPlaying ? "Mettre le film en pause" : "Lire le film"}
        onClick={togglePlayback}
      >
        {isPlaying ? (
          <PauseIcon size={19} weight="fill" aria-hidden="true" />
        ) : (
          <PlayIcon size={19} weight="fill" aria-hidden="true" />
        )}
      </button>
      <span className="sr-only" id={descriptionId}>
        {description}
      </span>
    </>
  );
}
