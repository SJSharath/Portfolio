import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    gsap.fromTo(
      ".exp-heading",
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
    <section id="experience" className="py-24 md:py-32 relative" ref={containerRef}>
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16 max-w-2xl">
          <h2 className="exp-heading text-sm font-mono text-gold tracking-widest uppercase mb-4">03. Experience</h2>
          <h3 className="exp-heading text-3xl md:text-5xl font-bold text-foreground">
            Where I've <span className="text-purple italic font-serif">worked</span>.
          </h3>
        </div>

        <div className="max-w-4xl relative">
          {/* Vertical line */}
          <div className="absolute left-[20px] top-0 bottom-0 w-px bg-border md:left-1/2 md:-translate-x-1/2" />

          {/* Item 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative pl-16 md:pl-0 md:w-1/2 md:pr-12 md:text-right mb-12"
          >
            {/* Dot */}
            <div className="absolute left-[15px] md:left-auto md:right-[-5px] top-6 w-[11px] h-[11px] rounded-full bg-gold shadow-[0_0_10px_rgba(212,175,55,0.5)] z-10" />
            
            <div className="p-6 rounded-2xl bg-surface border border-border hover:border-gold/30 transition-colors">
              <div className="text-gold font-mono text-sm mb-2">2023 — Present</div>
              <h4 className="text-xl font-bold text-foreground">Android Developer Virtual Intern</h4>
              <div className="text-purple mb-4">Google AICTE EduSkills</div>
              <p className="text-muted text-sm leading-relaxed">
                Developed and optimized Android applications utilizing modern architectural patterns. Gained hands-on experience with mobile app lifecycle, UI/UX implementation, and API integration in a professional virtual environment.
              </p>
            </div>
          </motion.div>

          {/* You can add more experience items here following the pattern above, alternating sides using md:ml-auto md:pl-12 for the right side */}
        </div>
      </div>
    </section>
  );
}
