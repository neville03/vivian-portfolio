"use client";

import Image from "next/image";
import { useRef } from "react";

export default function Video({ src, poster, title }: { src: string; poster: string; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const open = () => {
    dialog.current?.showModal();
    // Blocked autoplay is fine: the player still has its own controls.
    video.current?.play().catch(() => {});
  };
  const close = () => dialog.current?.close();

  return (
    <>
      <button type="button" className="shot play" aria-label={`Play video: ${title}`} onClick={open}>
        <Image src={poster} alt="" width={1024} height={576} unoptimized />
        <span aria-hidden="true">
          <b>
            <svg viewBox="0 0 9 10">
              <path d="M0 0l9 5-9 5z" />
            </svg>
            Play video
          </b>
        </span>
      </button>
      <dialog
        ref={dialog}
        className="player"
        aria-label={title}
        onClose={() => video.current?.pause()}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <button type="button" className="pill" onClick={close}>
          Close
        </button>
        <video ref={video} src={src} poster={poster} preload="none" controls playsInline />
      </dialog>
    </>
  );
}
