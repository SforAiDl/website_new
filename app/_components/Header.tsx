"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import styles from "./Header.module.css";

const NAV_LINKS = [
  { href: "/", label: "home" },
  { href: "/projects", label: "projects" },
  { href: "/people", label: "people" },
  { href: "/publications", label: "publications" },
  { href: "/outreach", label: "outreach" },
];

export default function Header() {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!sidebarOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSidebarOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 769px)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setSidebarOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [sidebarOpen]);

  return (
    <>
      <header className={styles.header} id="site-header">
        <div className={styles.headerInner}>
          <div className={styles.logo}>
            <Link href="/" onClick={() => setSidebarOpen(false)}>
              <img src="/assets/logo_dark.png" alt="" />
              <span>SAiDL</span>
            </Link>
          </div>

          <button
            className={`${styles.hamburger} ${sidebarOpen ? styles.active : ""}`}
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label={sidebarOpen ? "Close menu" : "Open menu"}
            aria-expanded={sidebarOpen}
            aria-controls="nav-menu"
            id="hamburger-button"
            type="button"
          >
            <span />
            <span />
          </button>

          <nav
            className={`${styles.nav} ${sidebarOpen ? styles.navActive : ""}`}
            id="nav-menu"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={pathname === link.href ? styles.current : ""}
                aria-current={pathname === link.href ? "page" : undefined}
                onClick={() => setSidebarOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <div
        className={`${styles.overlay} ${sidebarOpen ? styles.overlayActive : ""}`}
        onClick={() => setSidebarOpen(false)}
      />
    </>
  );
}
