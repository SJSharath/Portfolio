import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { Github as GithubIcon, Star, GitFork, BookMarked } from "lucide-react";

export default function GitHub() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    gsap.fromTo(
      ".github-heading",
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        }
      }
    );
  }, []);

  // Static heatmap mock data
  const weeks = Array.from({ length: 52 }, () => 
    Array.from({ length: 7 }, () => Math.floor(Math.random() * 4))
  );

  return (
    <section id="github" className="py-24 md:py-32 relative" ref={containerRef}>
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="github-heading text-sm font-mono text-gold tracking-widest uppercase mb-4">07. Open Source</h2>
            <h3 className="github-heading text-3xl md:text-5xl font-bold text-foreground">
              Code in the <span className="text-purple italic font-serif">open</span>.
            </h3>
          </div>
          <motion.a
            href="https://github.com/SJSharath"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-surface border border-border rounded-full text-sm font-medium hover:border-purple/50 transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            View on GitHub
          </motion.a>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1 p-8 rounded-3xl bg-surface border border-border flex flex-col justify-center"
          >
            <div className="w-16 h-16 bg-purple/10 text-purple rounded-full flex items-center justify-center mb-6">
              <BookMarked className="w-8 h-8" />
            </div>
            <div className="text-5xl font-bold text-foreground mb-2">11+</div>
            <div className="text-muted mb-8">Public Repositories</div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">JavaScript/TypeScript</span>
                <div className="w-32 h-2 bg-background rounded-full overflow-hidden">
                  <div className="h-full bg-gold w-[60%]" />
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Python</span>
                <div className="w-32 h-2 bg-background rounded-full overflow-hidden">
                  <div className="h-full bg-purple w-[25%]" />
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Java</span>
                <div className="w-32 h-2 bg-background rounded-full overflow-hidden">
                  <div className="h-full bg-foreground w-[15%]" />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 p-8 rounded-3xl bg-surface border border-border overflow-hidden"
          >
            <h4 className="text-xl font-bold mb-6">Contribution Activity</h4>
            <div className="w-full overflow-x-auto pb-4">
              <div className="flex gap-1 min-w-[700px]">
                {weeks.map((week, i) => (
                  <div key={i} className="flex flex-col gap-1">
                    {week.map((day, j) => (
                      <div 
                        key={j} 
                        className={`w-3 h-3 rounded-sm ${
                          day === 0 ? 'bg-background' : 
                          day === 1 ? 'bg-purple/30' : 
                          day === 2 ? 'bg-purple/60' : 'bg-purple'
                        }`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 border border-border rounded-xl hover:border-gold/30 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <a href="#" className="font-bold hover:text-purple transition-colors">LegAI</a>
                  <div className="flex gap-3 text-xs text-muted">
                    <span className="flex items-center gap-1"><Star className="w-3 h-3"/> 12</span>
                    <span className="flex items-center gap-1"><GitFork className="w-3 h-3"/> 4</span>
                  </div>
                </div>
                <p className="text-xs text-muted line-clamp-2">AI legal assistant using Gemini API + Firebase.</p>
              </div>
              <div className="p-4 border border-border rounded-xl hover:border-gold/30 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <a href="#" className="font-bold hover:text-purple transition-colors">Sentinel</a>
                  <div className="flex gap-3 text-xs text-muted">
                    <span className="flex items-center gap-1"><Star className="w-3 h-3"/> 8</span>
                    <span className="flex items-center gap-1"><GitFork className="w-3 h-3"/> 2</span>
                  </div>
                </div>
                <p className="text-xs text-muted line-clamp-2">Sentiment analysis for social media growth.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
