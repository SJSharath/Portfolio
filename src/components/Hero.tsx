import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="hero" data-nav-theme="dark" className="min-h-[100svh] bg-[#0F0F10] text-white pt-20">
      <div className="editorial-container min-h-[calc(100svh-5rem)] flex flex-col justify-between py-8 md:py-10">
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1 }}
          className="editorial-kicker"
        >
          Portfolio / 2026
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.7 }}
          className="max-w-[1350px]"
        >
          <h1 className="hero-name font-bold">
            Y. Sharath Chandra Reddy
          </h1>
          <p className="serif-italic mt-4 text-[clamp(1.25rem,2.4vw,2.25rem)] max-w-5xl">
            AI Engineer &amp; Full Stack Developer
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-end border-t border-white/35 pt-6">
          <p className="max-w-[65ch] text-base md:text-lg leading-[1.65]">
            Engineer building AI-driven and full-stack web systems. AWS Student Builder Campus Leader at Malla Reddy University.
          </p>
          <div className="serif-italic flex flex-wrap gap-x-8 gap-y-3 md:justify-end">
            <a href="#projects">View Projects</a>
            <a href="#contact">Contact</a>
            <a href="mailto:cherryreddy1th@gmail.com">Email</a>
          </div>
        </div>
      </div>
    </section>
  );
}
