import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { useLocation } from "wouter";
import { Moon, Sun, Download, Github, Linkedin, Home, User, Code, Briefcase, Award, Mail } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [, setLocation] = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = (command: () => void) => {
    setOpen(false);
    command();
  };

  const scrollTo = (id: string) => {
    if (window.location.pathname !== "/") {
      setLocation("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 pt-[20vh] bg-background/80 backdrop-blur-sm">
      <div className="fixed inset-0" onClick={() => setOpen(false)} />
      <Command 
        className="relative z-10 w-full max-w-lg overflow-hidden rounded-xl border border-border bg-surface shadow-2xl"
      >
        <Command.Input 
          autoFocus 
          placeholder="Type a command or search..." 
          className="w-full border-b border-border bg-transparent px-4 py-3 outline-none placeholder:text-muted focus:ring-0 text-foreground"
        />
        <Command.List className="max-h-[300px] overflow-y-auto p-2">
          <Command.Empty className="py-6 text-center text-sm text-muted">No results found.</Command.Empty>

          <Command.Group heading="Navigation" className="px-2 text-xs font-medium text-muted py-2">
            <Command.Item onSelect={() => runCommand(() => scrollTo("hero"))} className="flex items-center gap-2 px-2 py-2 rounded-md cursor-pointer hover:bg-muted/10 text-foreground aria-selected:bg-muted/20">
              <Home className="w-4 h-4" /> Home
            </Command.Item>
            <Command.Item onSelect={() => runCommand(() => scrollTo("about"))} className="flex items-center gap-2 px-2 py-2 rounded-md cursor-pointer hover:bg-muted/10 text-foreground aria-selected:bg-muted/20">
              <User className="w-4 h-4" /> About
            </Command.Item>
            <Command.Item onSelect={() => runCommand(() => scrollTo("projects"))} className="flex items-center gap-2 px-2 py-2 rounded-md cursor-pointer hover:bg-muted/10 text-foreground aria-selected:bg-muted/20">
              <Code className="w-4 h-4" /> Projects
            </Command.Item>
            <Command.Item onSelect={() => runCommand(() => scrollTo("experience"))} className="flex items-center gap-2 px-2 py-2 rounded-md cursor-pointer hover:bg-muted/10 text-foreground aria-selected:bg-muted/20">
              <Briefcase className="w-4 h-4" /> Experience
            </Command.Item>
            <Command.Item onSelect={() => runCommand(() => scrollTo("skills"))} className="flex items-center gap-2 px-2 py-2 rounded-md cursor-pointer hover:bg-muted/10 text-foreground aria-selected:bg-muted/20">
              <Award className="w-4 h-4" /> Skills
            </Command.Item>
            <Command.Item onSelect={() => runCommand(() => scrollTo("contact"))} className="flex items-center gap-2 px-2 py-2 rounded-md cursor-pointer hover:bg-muted/10 text-foreground aria-selected:bg-muted/20">
              <Mail className="w-4 h-4" /> Contact
            </Command.Item>
          </Command.Group>

          <Command.Group heading="Actions" className="px-2 text-xs font-medium text-muted py-2 border-t border-border mt-2 pt-4">
            <Command.Item onSelect={() => runCommand(toggleTheme)} className="flex items-center gap-2 px-2 py-2 rounded-md cursor-pointer hover:bg-muted/10 text-foreground aria-selected:bg-muted/20">
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />} Toggle Theme
            </Command.Item>
            <Command.Item onSelect={() => runCommand(() => window.open("/resume.pdf", "_blank"))} className="flex items-center gap-2 px-2 py-2 rounded-md cursor-pointer hover:bg-muted/10 text-foreground aria-selected:bg-muted/20">
              <Download className="w-4 h-4" /> Download Resume
            </Command.Item>
          </Command.Group>

          <Command.Group heading="Links" className="px-2 text-xs font-medium text-muted py-2 border-t border-border mt-2 pt-4">
            <Command.Item onSelect={() => runCommand(() => window.open("https://github.com/SJSharath", "_blank"))} className="flex items-center gap-2 px-2 py-2 rounded-md cursor-pointer hover:bg-muted/10 text-foreground aria-selected:bg-muted/20">
              <Github className="w-4 h-4" /> GitHub
            </Command.Item>
            <Command.Item onSelect={() => runCommand(() => window.open("https://www.linkedin.com/in/sharath-chandra-reddy-b4231a2a8/", "_blank"))} className="flex items-center gap-2 px-2 py-2 rounded-md cursor-pointer hover:bg-muted/10 text-foreground aria-selected:bg-muted/20">
              <Linkedin className="w-4 h-4" /> LinkedIn
            </Command.Item>
          </Command.Group>
        </Command.List>
      </Command>
    </div>
  );
}
