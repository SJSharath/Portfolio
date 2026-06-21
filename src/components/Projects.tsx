import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { projects } from "@/data/projects";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    gsap.fromTo(
      ".projects-heading",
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
    <section id="projects" className="py-24 md:py-32 bg-surface/30 relative" ref={containerRef}>
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16">
          <h2 className="projects-heading text-sm font-mono text-gold tracking-widest uppercase mb-4">02. Featured Work</h2>
          <h3 className="projects-heading text-3xl md:text-5xl font-bold text-foreground">
            Built to <span className="text-purple italic font-serif">scale</span>.
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative flex flex-col justify-between p-8 rounded-3xl bg-surface border border-border hover:border-purple/50 transition-all duration-500 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
              
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl bg-purple/10 flex items-center justify-center text-purple">
                    <span className="font-mono font-bold text-xl">{project.title.charAt(0)}</span>
                  </div>
                  <div className="flex gap-4">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-foreground transition-colors" aria-label={`GitHub for ${project.title}`}>
                      <Github className="w-5 h-5" />
                    </a>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-gold transition-colors" aria-label={`Live Demo for ${project.title}`}>
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>
                
                <h4 className="text-2xl font-bold text-foreground mb-3 group-hover:text-purple transition-colors">{project.title}</h4>
                <p className="text-muted mb-8 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((tech) => (
                  <span key={tech} className="px-3 py-1 text-xs font-mono rounded-full bg-background border border-border text-muted-foreground group-hover:border-purple/20 group-hover:text-purple transition-colors">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
