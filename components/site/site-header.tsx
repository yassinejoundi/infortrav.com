"use client";

import { ListIcon, XIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation, routes } from "@/lib/site";
import { BrandLink } from "./brand-link";
import { QuoteLink } from "./quote-link";

export function SiteHeader() {
  const pathname = usePathname();
  const previousPathname = useRef(pathname);
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const open = openedOn === pathname;

  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;
    document.getElementById("contenu")?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpenedOn(null);
          toggle.current?.focus();
        }
      }}
    >
      <div className="shell header-row">
        <div onClickCapture={() => setOpenedOn(null)}><BrandLink current={pathname === routes.home} /></div>
        <button
          type="button"
          className="menu-toggle"
          ref={toggle}
          aria-expanded={open}
          aria-controls="site-navigation"
          onClick={() => setOpenedOn(open ? null : pathname)}
        >
          {open ? <XIcon size={22} aria-hidden="true" /> : <ListIcon size={22} aria-hidden="true" />}
          Menu
        </button>
        <nav
          className="site-nav"
          id="site-navigation"
          aria-label="Navigation principale"
          data-open={open}
          onClick={(event) => {
            if ((event.target as Element).closest("a")) setOpenedOn(null);
          }}
        >
          <ul>
            {navigation.map(({ href, title }) => (
              <li key={href}>
                <Link href={href} aria-current={pathname === href ? "page" : undefined}>{title}</Link>
              </li>
            ))}
          </ul>
          <QuoteLink current={pathname === routes.contact} />
        </nav>
      </div>
    </header>
  );
}
