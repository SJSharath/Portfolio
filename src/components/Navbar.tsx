import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Command, Menu, X } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type NavTheme = "dark" | "light" | "indigo" | "vermilion";

const themeStyles: Record<NavTheme, { background: string; foreground: string; border: string; focusHalo: string }> = {
  dark: {
    background: "#0F0F10",
    foreground: "#FFFFFF",
    border: "rgba(255, 255, 255, 0.15)",
    focusHalo: "#0F0F10",
  },
  light: {
    background: "#F5F5F2",
    foreground: "#111111",
    border: "rgba(17, 17, 17, 0.15)",
    focusHalo: "#FFFFFF",
  },
  indigo: {
    background: "#5230FF",
    foreground: "#FFFFFF",
    border: "rgba(255, 255, 255, 0.2)",
    focusHalo: "#0F0F10",
  },
  vermilion: {
    background: "#FF4D2D",
    foreground: "#111111",
    border: "rgba(17, 17, 17, 0.2)",
    focusHalo: "#FFFFFF",
  },
};

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "GitHub", href: "#github" },
  { name: "LeetCode", href: "#leetcode" },
  { name: "Contact", href: "#contact" },
];

function isNavTheme(value: string | undefined): value is NavTheme {
  return value === "dark" || value === "light" || value === "indigo" || value === "vermilion";
}

export default function Navbar() {
  const [activeTheme, setActiveTheme] = useState<NavTheme>("dark");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const colors = themeStyles[activeTheme];

  useLayoutEffect(() => {
    let frameId = 0;
    let disposed = false;

    const updateTheme = () => {
      if (disposed) return;

      const scrollTop = window.scrollY;
      if (scrollTop <= 0) {
        setActiveTheme((current) => current === "dark" ? current : "dark");
        return;
      }

      const documentHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight,
      );
      if (Math.ceil(scrollTop + window.innerHeight) >= documentHeight - 2) {
        const footerTheme = document.querySelector<HTMLElement>("footer[data-nav-theme]")?.dataset.navTheme;
        if (isNavTheme(footerTheme)) setActiveTheme((current) => current === footerTheme ? current : footerTheme);
        return;
      }

      const headerHeight = headerRef.current?.getBoundingClientRect().height ?? 80;
      const line = headerHeight / 2;
      const themedSections = Array.from(document.querySelectorAll<HTMLElement>("[data-nav-theme]"));
      let activeSection: HTMLElement | undefined;

      for (const section of themedSections) {
        const bounds = section.getBoundingClientRect();
        if (bounds.top <= line && bounds.bottom > line) activeSection = section;
      }

      if (!activeSection) {
        activeSection = themedSections
          .filter((section) => section.getBoundingClientRect().top <= line)
          .at(-1) ?? themedSections[0];
      }

      const nextTheme = activeSection?.dataset.navTheme;
      if (isNavTheme(nextTheme)) {
        setActiveTheme((current) => current === nextTheme ? current : nextTheme);
      }
    };

    const scheduleThemeUpdate = () => {
      if (disposed || frameId !== 0) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        updateTheme();
      });
    };

    updateTheme();
    window.addEventListener("scroll", scheduleThemeUpdate, { passive: true });
    window.addEventListener("resize", scheduleThemeUpdate);
    window.addEventListener("orientationchange", scheduleThemeUpdate);
    window.addEventListener("pageshow", scheduleThemeUpdate);
    window.addEventListener("load", scheduleThemeUpdate);
    document.addEventListener("load", scheduleThemeUpdate, true);
    window.visualViewport?.addEventListener("resize", scheduleThemeUpdate);
    window.visualViewport?.addEventListener("scroll", scheduleThemeUpdate);

    const resizeObserver = typeof ResizeObserver === "undefined"
      ? undefined
      : new ResizeObserver(scheduleThemeUpdate);
    if (resizeObserver) {
      resizeObserver.observe(document.documentElement);
      if (headerRef.current) resizeObserver.observe(headerRef.current);
      document.querySelectorAll<HTMLElement>("[data-nav-theme]").forEach((section) => {
        resizeObserver.observe(section);
      });
    }

    void document.fonts?.ready.then(scheduleThemeUpdate);

    return () => {
      disposed = true;
      if (frameId !== 0) window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", scheduleThemeUpdate);
      window.removeEventListener("resize", scheduleThemeUpdate);
      window.removeEventListener("orientationchange", scheduleThemeUpdate);
      window.removeEventListener("pageshow", scheduleThemeUpdate);
      window.removeEventListener("load", scheduleThemeUpdate);
      document.removeEventListener("load", scheduleThemeUpdate, true);
      window.visualViewport?.removeEventListener("resize", scheduleThemeUpdate);
      window.visualViewport?.removeEventListener("scroll", scheduleThemeUpdate);
      resizeObserver?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [mobileMenuOpen]);

  const scrollToSection = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const openCommandPalette = () => {
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true }));
    setMobileMenuOpen(false);
  };

  const headerStyle = {
    backgroundColor: colors.background,
    color: colors.foreground,
    borderBottomColor: colors.border,
    "--nav-focus-halo": colors.focusHalo,
  } as CSSProperties;

  return (
    <motion.header
      ref={headerRef}
      initial={false}
      style={headerStyle}
      className="portfolio-navbar fixed top-0 left-0 right-0 z-40 h-20 border-b motion-safe:transition-colors motion-safe:duration-200 motion-safe:ease-out"
    >
      <div className="editorial-container h-full flex items-center justify-between gap-5">
        <a href="#hero" onClick={(event) => scrollToSection(event, "#hero")} className="no-underline">
          <span className="block font-bold leading-tight">Y. Sharath Chandra Reddy</span>
          <span className="serif-italic block text-xs mt-1 opacity-80">AI Engineer &amp; Full Stack Developer</span>
        </a>

        <nav className="hidden lg:flex items-center" aria-label="Primary navigation">
          <ul className="flex items-center gap-5 text-sm">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} onClick={(event) => scrollToSection(event, link.href)}>
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={openCommandPalette}
            className="serif-italic ml-6 inline-flex items-center gap-2 text-sm underline underline-offset-[5px]"
            aria-label="Open command palette"
          >
            <Command className="h-4 w-4" aria-hidden="true" />
            Commands
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="lg:hidden p-2"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <div
        id="mobile-navigation"
        aria-hidden={!mobileMenuOpen}
        className={`lg:hidden absolute top-full left-0 right-0 border-b ${
          mobileMenuOpen ? "block" : "hidden"
        }`}
        style={{
          backgroundColor: colors.background,
          color: colors.foreground,
          borderBottomColor: colors.border,
        }}
      >
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, height: "auto" }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
              aria-label="Mobile navigation"
              className="overflow-hidden"
            >
              <ul className="editorial-container flex flex-col py-4 gap-3 text-sm">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} onClick={(event) => scrollToSection(event, link.href)} className="block py-1">
                      {link.name}
                    </a>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={openCommandPalette}
                    className="serif-italic inline-flex items-center gap-2 py-1 underline underline-offset-[5px]"
                  >
                    <Command className="h-4 w-4" aria-hidden="true" />
                    Commands
                  </button>
                </li>
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
