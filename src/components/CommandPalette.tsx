import { useEffect, useRef, useState } from "react";
import { Command } from "cmdk";
import { useLocation } from "wouter";
import { Github, Linkedin, Home, User, Code, Briefcase, Award, Mail } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [, setLocation] = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      } else if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((isOpen) => {
          if (!isOpen) {
            previouslyFocused.current = document.activeElement instanceof HTMLElement
              ? document.activeElement
              : null;
          }
          return !isOpen;
        });
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!open) {
      // Only restore focus after the palette was actually open, not on first mount.
      if (!wasOpen.current) return;
      wasOpen.current = false;
      const returnTarget = previouslyFocused.current?.isConnected
        ? previouslyFocused.current
        : document.querySelector<HTMLElement>(".portfolio-navbar button[aria-controls='mobile-navigation']");
      returnTarget?.focus();
      previouslyFocused.current = null;
      return;
    }

    wasOpen.current = true;
    const trapTab = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const focusable = Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]):not([tabindex="-1"]), input:not([disabled]), [tabindex="0"]',
        ) ?? [],
      );
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", trapTab);
    return () => document.removeEventListener("keydown", trapTab);
  }, [open]);

  const runCommand = (command: () => void) => {
    setOpen(false);
    command();
  };

  const scrollTo = (id: string) => {
    const behavior = prefersReducedMotion ? "auto" : "smooth";
    if (window.location.pathname !== "/") {
      setLocation("/");
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior }), 100);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior });
    }
  };

  if (!open) return null;

  return (
    <div
      ref={dialogRef}
      className="fixed inset-0 z-[110] flex items-start justify-center bg-[#0F0F10] p-4 pt-[15vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <button
        type="button"
        className="fixed inset-0 cursor-default"
        tabIndex={-1}
        aria-label="Close command palette"
        onClick={() => setOpen(false)}
      />
      <Command className="relative z-10 w-full max-w-lg overflow-hidden border border-white/25 bg-[#0F0F10] text-white shadow-2xl">
        <Command.Input
          autoFocus
          aria-label="Search commands"
          placeholder="Type a command or search..."
          className="w-full border-b border-white/20 bg-transparent px-4 py-3 text-white outline-none placeholder:text-white/50 focus:ring-0"
        />
        <Command.List className="max-h-[min(60vh,420px)] overflow-y-auto p-2">
          <Command.Empty className="py-6 text-center text-sm text-white/65">No results found.</Command.Empty>

          <Command.Group
            heading="Navigation"
            className="px-2 py-2 text-xs font-medium text-white [&_[cmdk-group-heading]]:text-white/60"
          >
            <Command.Item onSelect={() => runCommand(() => scrollTo("hero"))} className="flex items-center gap-2 px-2 py-2 text-white hover:bg-white/10 data-[selected=true]:bg-white/15 data-[selected=true]:text-white">
              <Home className="w-4 h-4" aria-hidden="true" /> Home
            </Command.Item>
            <Command.Item onSelect={() => runCommand(() => scrollTo("about"))} className="flex items-center gap-2 px-2 py-2 text-white hover:bg-white/10 data-[selected=true]:bg-white/15 data-[selected=true]:text-white">
              <User className="w-4 h-4" aria-hidden="true" /> About
            </Command.Item>
            <Command.Item onSelect={() => runCommand(() => scrollTo("projects"))} className="flex items-center gap-2 px-2 py-2 text-white hover:bg-white/10 data-[selected=true]:bg-white/15 data-[selected=true]:text-white">
              <Code className="w-4 h-4" aria-hidden="true" /> Projects
            </Command.Item>
            <Command.Item onSelect={() => runCommand(() => scrollTo("experience"))} className="flex items-center gap-2 px-2 py-2 text-white hover:bg-white/10 data-[selected=true]:bg-white/15 data-[selected=true]:text-white">
              <Briefcase className="w-4 h-4" aria-hidden="true" /> Experience
            </Command.Item>
            <Command.Item onSelect={() => runCommand(() => scrollTo("skills"))} className="flex items-center gap-2 px-2 py-2 text-white hover:bg-white/10 data-[selected=true]:bg-white/15 data-[selected=true]:text-white">
              <Award className="w-4 h-4" aria-hidden="true" /> Skills
            </Command.Item>
            <Command.Item onSelect={() => runCommand(() => scrollTo("contact"))} className="flex items-center gap-2 px-2 py-2 text-white hover:bg-white/10 data-[selected=true]:bg-white/15 data-[selected=true]:text-white">
              <Mail className="w-4 h-4" aria-hidden="true" /> Contact
            </Command.Item>
          </Command.Group>

          <Command.Group
            heading="Links"
            className="mt-2 border-t border-white/20 px-2 py-4 text-xs font-medium text-white [&_[cmdk-group-heading]]:text-white/60"
          >
            <Command.Item onSelect={() => runCommand(() => window.open("https://github.com/SJSharath", "_blank", "noopener,noreferrer"))} className="flex items-center gap-2 px-2 py-2 text-white hover:bg-white/10 data-[selected=true]:bg-white/15 data-[selected=true]:text-white">
              <Github className="w-4 h-4" aria-hidden="true" /> GitHub
            </Command.Item>
            <Command.Item onSelect={() => runCommand(() => window.open("https://www.linkedin.com/in/sharath-chandra-reddy-b4231a2a8/", "_blank", "noopener,noreferrer"))} className="flex items-center gap-2 px-2 py-2 text-white hover:bg-white/10 data-[selected=true]:bg-white/15 data-[selected=true]:text-white">
              <Linkedin className="w-4 h-4" aria-hidden="true" /> LinkedIn
            </Command.Item>
          </Command.Group>
        </Command.List>
      </Command>
    </div>
  );
}
