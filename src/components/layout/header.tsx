"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { Arrow } from "@/components/ui/arrow";
import { Wordmark } from "./wordmark";
import styles from "./header.module.css";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    const desktop = window.matchMedia("(min-width: 901px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      window.removeEventListener("scroll", update);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, []);

  function closeMenu() {
    setOpen(false);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLElement>) {
    if (!open) return;
    if (event.key === "Escape") {
      setOpen(false);
      toggle.current?.focus();
      return;
    }
    if (event.key !== "Tab") return;
    // Keep keyboard focus inside the open menu instead of tabbing into
    // the page content hidden behind it.
    const focusable = Array.from(
      headerRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      ) ?? [],
    ).filter((el) => el.offsetParent !== null);
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) {
      last.focus();
      event.preventDefault();
    } else if (!event.shiftKey && document.activeElement === last) {
      first.focus();
      event.preventDefault();
    }
  }

  return (
    <header
      ref={headerRef}
      className={`${styles.header} ${scrolled ? styles.scrolled : ""}${open ? ` ${styles.open}` : ""}`}
      onKeyDown={handleKeyDown}
    >
      <div className={`container ${styles.inner}`}>
        <Wordmark onClick={closeMenu} />
        <button
          ref={toggle}
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="main-navigation"
          aria-label={open ? site.labels.closeMenu : site.labels.openMenu}
          onClick={() => setOpen(!open)}
        >
          <span>{open ? site.labels.close : site.labels.menu}</span>
          <span className={styles.bars} aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
        <nav
          id="main-navigation"
          aria-label={site.labels.primaryNavigation}
          className={`${styles.nav}${open ? ` ${styles.navOpen}` : ""}`}
        >
          {site.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={styles.navLink}
              aria-current={
                item.href === "/#programme" && pathname.startsWith("/services/")
                  ? "true"
                  : undefined
              }
              onClick={closeMenu}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={site.contactHref}
            onClick={closeMenu}
            className={styles.contact}
          >
            {site.labels.contact} <Arrow direction="up-right" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
