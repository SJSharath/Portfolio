import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GraduationCap, Code2, Trophy, Cloud } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

function Counter({ end, suffix = "", label, icon: Icon }: { end: number, suffix?: string, label: string, icon: any }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView && ref.current) {
      gsap.to({ val: 0 }, {
        val: end,
        duration: 2,
        ease: "power2.out",
        onUpdate: function() {
          if (ref.current) {
            const val = end % 1 !== 0
              ? this.targets()[0].val.toFixed(1)
              : Math.round(this.targets()[0].val);
            ref.current.innerHTML = val + suffix;
          }
        }
      });
    }
  }, [isInView, end, suffix]);

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-surface/50 border border-border rounded-2xl backdrop-blur-sm group hover:border-purple/30 transition-colors">
      <div className="w-12 h-12 bg-purple/10 text-purple rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
        <Icon className="w-6 h-6" />
      </div>
      <div className="text-3xl font-bold text-foreground mb-1">
        <span ref={ref}>0</span>
      </div>
      <div className="text-sm text-muted text-center">{label}</div>
    </div>
  );
}

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    gsap.fromTo(
      ".about-heading",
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
    <section id="about" className="py-24 md:py-32 relative" ref={containerRef}>
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row gap-12 lg:gap-24 items-start">
          
          <div className="md:w-1/2">
            <h2 className="about-heading text-sm font-mono text-gold tracking-widest uppercase mb-4">01. About Me</h2>
            <h3 className="about-heading text-3xl md:text-5xl font-bold mb-6 text-foreground">
              Engineering <span className="text-purple italic font-serif">intelligence</span> into every product.
            </h3>
            
            <div className="about-heading space-y-4 text-muted text-lg leading-relaxed">
              <p>
                Hello! I'm Y. Sharath Chandra Reddy, an AI Engineer and Full Stack Developer pursuing my B.Tech in Computer Science (Data Science) at Malla Reddy University.
              </p>
              <p>
                I thrive at the intersection of artificial intelligence and scalable web architecture. My goal is to build products that don't just solve problems, but do so with elegance and technical precision.
              </p>
              <p>
                Beyond coding, I'm passionate about tech communities. As the Founder of the AWS Cloud Club Initiative at my university, I actively mentor peers and organize technical workshops to foster a culture of innovation.
              </p>
            </div>
          </div>

          <div className="md:w-1/2 w-full grid grid-cols-2 gap-4 about-heading mt-10 md:mt-0">
            <Counter end={7.6} suffix="" label="CGPA (Current)" icon={GraduationCap} />
            <Counter end={11} suffix="+" label="GitHub Repositories" icon={Code2} />
            <Counter end={63} suffix="+" label="LeetCode Problems" icon={Trophy} />
            <div className="flex flex-col items-center justify-center p-6 bg-surface/50 border border-border rounded-2xl backdrop-blur-sm group hover:border-gold/30 transition-colors">
              <div className="w-12 h-12 bg-gold/10 text-gold rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Cloud className="w-6 h-6" />
              </div>
              <div className="text-xl font-bold text-foreground mb-1 text-center">AWS Club</div>
              <div className="text-sm text-muted text-center">Founder & Lead</div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
