"use client";

import { useRef } from "react";
import { nav, site } from "./content";

export default function Menu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <>
      <button type="button" className="pill menu-button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        Menu
        <svg viewBox="0 0 16 12" aria-hidden="true">
          <path d="M0 1h16M0 6h16M0 11h16" />
        </svg>
      </button>
      <dialog ref={dialog} className="menu" aria-label="Menu" onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="menu-panel">
          <button type="button" className="pill menu-close" onClick={close}>
            Close
          </button>
          <nav aria-label="Main">
            {nav.map((item) => (
              <a key={item.href} href={item.href} onClick={close}>
                {item.label}
              </a>
            ))}
          </nav>
          <a className="menu-email" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>
      </dialog>
    </>
  );
}
