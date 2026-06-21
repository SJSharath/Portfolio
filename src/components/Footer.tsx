import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-8 border-t border-border bg-background">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-1 text-lg font-bold tracking-tighter">
          <span className="text-foreground">Y.</span>
          <span className="text-gold">S</span>
          <span className="text-purple">C</span>
          <span className="text-foreground">R</span>
        </div>
        
        <p className="text-sm text-muted text-center md:text-left">
          &copy; {new Date().getFullYear()} Y. Sharath Chandra Reddy. Built with React, TypeScript & Framer Motion.
        </p>

        <button 
          onClick={scrollToTop}
          className="w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center text-muted hover:text-foreground hover:border-gold/50 transition-colors"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
}
