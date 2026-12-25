"use client";

import { ArrowUpRightIcon, ListIcon, PhoneIcon, XIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { contact, navigation, routes } from "@/lib/site";
import { BrandLink } from "./brand-link";
import { QuoteLink } from "./quote-link";

export function SiteHeader() {
  const pathname = usePathname();
  const previousPathname = useRef(pathname);
  const menu = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;
    menu.current?.close();
    if (!window.location.hash) {
      document.getElementById("contenu")?.focus({ preventScroll: true });
    }
  }, [pathname]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 80rem)");
    function onResize() {
      if (desktop.matches && menu.current?.open) {
        menu.current.close();
        document.querySelector<HTMLElement>(".desktop-nav a")?.focus();
      }
    }
    desktop.addEventListener("change", onResize);
    return () => desktop.removeEventListener("change", onResize);
  }, []);

  const links = (
    <ul>
      {navigation.map(({ href, title }) => (
        <li key={href}>
          <Link
            href={href}
            aria-current={pathname === href ? "page" : undefined}
            data-section-current={href === routes.services && pathname.startsWith(`${href}/`) ? true : undefined}
          >
            {title} <ArrowUpRightIcon size={22} aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
  const logo = <BrandLink current={pathname === routes.home} />;
  const quote = <QuoteLink current={pathname === routes.contact} />;

  return (
    <header className="site-header" id="haut" tabIndex={-1}>
      <div className="shell header-row">
        {logo}
        <nav className="desktop-nav" aria-label="Navigation principale">
          {links}
          <a className="header-call" href={contact.phoneHref} aria-label={"Appeler le " + contact.phone}>
            <PhoneIcon size={21} aria-hidden />
          </a>
          {quote}
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-haspopup="dialog"
          aria-controls="mobile-menu"
          onClick={() => {
            menu.current?.showModal();
            setOpen(true);
          }}
        >
          Menu <ListIcon size={24} aria-hidden />
        </button>
      </div>
      <dialog
        id="mobile-menu"
        ref={menu}
        aria-label="Menu principal"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if ((event.target as Element).closest("a")) menu.current?.close();
        }}
      >
        <div className="menu-bar">
          <div className="shell header-row">
            {logo}
            <button type="button" className="menu-toggle" onClick={() => menu.current?.close()}>
              Fermer <XIcon size={22} aria-hidden />
            </button>
          </div>
        </div>
        <nav className="shell mobile-nav" aria-label="Navigation principale">
          {links}
          {quote}
          <a className="menu-phone" href={contact.phoneHref}>
            <PhoneIcon size={20} aria-hidden /> Appeler le {contact.phone}
          </a>
        </nav>
      </dialog>
    </header>
  );
}
