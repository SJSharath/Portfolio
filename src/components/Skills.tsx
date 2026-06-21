import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { skills } from "@/data/skills";

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    gsap.fromTo(
      ".skills-heading",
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

  return (
    <section id="skills" className="py-24 md:py-32 bg-surface/30 relative" ref={containerRef}>
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16">
          <h2 className="skills-heading text-sm font-mono text-gold tracking-widest uppercase mb-4">06. Tech Stack</h2>
          <h3 className="skills-heading text-3xl md:text-5xl font-bold text-foreground">
            Tools of the <span className="text-purple italic font-serif">trade</span>.
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((category, idx) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="p-8 rounded-3xl bg-surface border border-border hover:border-gold/30 transition-colors"
            >
              <h4 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                <span className="text-purple text-sm font-mono">0{idx + 1}.</span> {category.category}
              </h4>
              <div className="flex flex-wrap gap-3">
                {category.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-background border border-border text-sm font-medium text-muted-foreground hover:text-foreground hover:border-purple/50 transition-colors"
                  >
                    {skill.name}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
