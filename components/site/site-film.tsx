"use client";

import { PlayIcon, XIcon } from "@phosphor-icons/react/ssr";
import { useRef } from "react";

const films = {
  chantiers: {
    duration: "0:16",
    description: "Vue des fondations, travaux sous un escalier extérieur et finitions au plafond. Film sans son.",
  },
  installations: {
    duration: "0:12",
    description: "Intervention sur une armoire électrique, puis ouverture d’un volet roulant avec une commande tactile. Film sans son.",
  },
};

export function SiteFilm({ name = "chantiers" }: { name?: keyof typeof films }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const film = useRef<HTMLVideoElement>(null);

  return (
    <>
      <button
        className="film-trigger"
        aria-haspopup="dialog"
        onClick={() => {
          dialog.current?.showModal();
          film.current?.play().catch(() => {
            // Native controls remain available if playback is blocked.
          });
        }}
      >
        <PlayIcon weight="fill" size={18} aria-hidden />
        Voir le film <span>{films[name].duration}</span>
      </button>
      <dialog
        ref={dialog}
        className="site-film"
        aria-label="Chantiers INFOR TRAV"
        onClose={() => film.current?.pause()}
      >
        <form method="dialog">
          <button>Fermer <XIcon size={18} aria-hidden /></button>
        </form>
        <video
          ref={film}
          src={"/medias/" + name + ".mp4"}
          preload="none"
          controls
          playsInline
          aria-label={films[name].description}
        />
      </dialog>
    </>
  );
}
