import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { Users, Award, Shield } from "lucide-react";

export default function Leadership() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    gsap.fromTo(
      ".lead-heading",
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
    <section id="leadership" className="py-24 md:py-32 bg-surface/30 relative" ref={containerRef}>
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16">
          <h2 className="lead-heading text-sm font-mono text-gold tracking-widest uppercase mb-4">04. Leadership</h2>
          <h3 className="lead-heading text-3xl md:text-5xl font-bold text-foreground">
            Building <span className="text-purple italic font-serif">communities</span>.
          </h3>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative overflow-hidden rounded-3xl bg-surface border border-border p-8 md:p-12"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-gold/10 via-transparent to-purple/5 -z-10" />
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center justify-center p-3 bg-gold/10 rounded-2xl mb-6">
                <Users className="w-8 h-8 text-gold" />
              </div>
              <h4 className="text-3xl md:text-4xl font-bold text-foreground mb-4">AWS Cloud Club Initiative</h4>
              <p className="text-xl text-purple mb-6 font-medium">Founder & Lead</p>
              <p className="text-muted leading-relaxed mb-8">
                Founded and scaled the AWS Cloud Club at Malla Reddy University. Built a community of passionate developers focused on cloud computing, organizing workshops, and fostering peer-to-peer mentorship.
              </p>
              
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3 text-muted">
                  <Award className="w-5 h-5 text-gold" />
                  <span>Organized 10+ technical workshops</span>
                </div>
                <div className="flex items-center gap-3 text-muted">
                  <Shield className="w-5 h-5 text-purple" />
                  <span>Mentored 50+ students in cloud architecture</span>
                </div>
              </div>
            </div>
            
            <div className="relative h-64 md:h-full min-h-[300px] rounded-2xl overflow-hidden border border-border bg-background flex items-center justify-center">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.1)_0%,transparent_70%)]" />
              <div className="text-center">
                <span className="text-6xl font-bold text-foreground block mb-2">AWS</span>
                <span className="text-xl text-muted tracking-widest uppercase font-mono">Cloud Club</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
