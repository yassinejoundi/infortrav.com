"use client";

import { ArrowLeftIcon, ArrowRightIcon, ArrowsOutIcon, XIcon } from "@phosphor-icons/react/ssr";
import { CldImage } from "next-cloudinary";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { cloudinaryConfig, cloudinaryImageUrl, cloudinaryPublicId } from "@/lib/cloudinary";
import { ProjectPhoto } from "@/components/site/project-photo";
import { scrollReveal } from "@/lib/scroll-motion";

type Photo = { src: string; alt: string };

export function PhotoPair({ photos, trade, lead }: {
  photos: [Photo, Photo];
  trade: string;
  lead: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? null : photos[index];

  function move(step: number) {
    setIndex((position) => ((position ?? 0) + step + photos.length) % photos.length);
  }

  return (
    <>
      <div className="work-pair">
        {photos.map((photo, i) => (
          <motion.a
            key={photo.src}
            href={cloudinaryImageUrl(photo.src)}
            {...scrollReveal(i ? "right" : "left", "media", i * 0.1)}
            aria-label={"Agrandir la photo — " + photo.alt}
            aria-haspopup="dialog"
            onClick={(event) => {
              if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              setIndex(i);
              dialog.current?.showModal();
            }}
          >
            <ProjectPhoto
              photo={photo}
              eager={lead && i === 0}
              sizes={i === 0
                ? "(min-width: 85rem) 840px, (min-width: 40rem) 65vw, 100vw"
                : "(min-width: 85rem) 580px, (min-width: 40rem) 45vw, 100vw"}
            />
            <span><ArrowsOutIcon size={20} aria-hidden /></span>
          </motion.a>
        ))}
      </div>
      <dialog
        className="work-viewer"
        ref={dialog}
        aria-label={"Photos du chantier — " + trade}
        onClose={() => setIndex(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
      >
        <div>
          <strong>{trade}</strong>
          <button onClick={() => dialog.current?.close()}>Fermer <XIcon size={20} aria-hidden /></button>
        </div>
        {current && (
          <div className="work-full">
            <CldImage config={cloudinaryConfig} src={cloudinaryPublicId(current.src)} alt={current.alt} fill sizes="100vw" loading="eager" />
          </div>
        )}
        <div>
          <button aria-label="Photo précédente" onClick={() => move(-1)}><ArrowLeftIcon size={22} aria-hidden /></button>
          <p aria-live="polite">{index !== null && (index + 1) + " / " + photos.length + " · " + current?.alt}</p>
          <button aria-label="Photo suivante" onClick={() => move(1)}><ArrowRightIcon size={22} aria-hidden /></button>
        </div>
      </dialog>
    </>
  );
}
