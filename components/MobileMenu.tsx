"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const pages = [
  { href: "/", label: "Home" },
  { href: "/how-to-play", label: "How to play" },
  { href: "/history", label: "History" },
  { href: "/updates", label: "Updates" },
  { href: "/support", label: "Support" },
  { href: "/privacy", label: "Privacy" },
];

const sections = [
  { href: "/#new", label: "What’s new" },
  { href: "/#game", label: "The game" },
  { href: "/#clubs", label: "Clubs" },
  { href: "/#community", label: "Community" },
  { href: "/#faq", label: "FAQ" },
];

/** The menu button and its panel, shown where the header has no room for the full row of links. */
export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onBack = () => setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("popstate", onBack);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("popstate", onBack);
    };
  }, [open]);

  return (
    <div
      className="mobile-menu"
      onBlur={(e) => {
        // Tabbing past the last link closes the panel, so focus never sits behind it.
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      <button ref={button} type="button" className="menu-button" aria-label="Menu" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
        <i /><i /><i />
      </button>
      <div className="menu-scrim" hidden={!open} onClick={close} />
      <nav id="mobile-menu" className="menu-panel" aria-label="Menu" hidden={!open}>
        <ul className="menu-pages">
          {pages.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} onClick={close} aria-current={pathname === href ? "page" : undefined}>{label}</Link>
            </li>
          ))}
        </ul>
        <p id="menu-sections">On the home page</p>
        <ul className="menu-sections" aria-labelledby="menu-sections">
          {sections.map(({ href, label }) => (
            <li key={href}><Link href={href} onClick={close}>{label}</Link></li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
