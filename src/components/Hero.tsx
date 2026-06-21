import { motion, type Variants } from "framer-motion";
import { ArrowDown, ChevronRight, Download, Send } from "lucide-react";
import { useMagneticButton } from "@/hooks/useMagneticButton";
import { cn } from "@/lib/utils";
import ThreeBackground from "./ThreeBackground";

function MagneticButton({
  children,
  className,
  href,
  variant = "primary",
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  href?: string;
  variant?: "primary" | "outline" | "ghost";
  onClick?: () => void;
}) {
  const { ref, x, y, handleMouseMove, handleMouseLeave } = useMagneticButton();

  const baseStyles = "relative inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-medium transition-all duration-300 rounded-full overflow-hidden group";
  
  const variants = {
    primary: "bg-foreground text-background hover:scale-105",
    outline: "border border-border text-foreground hover:bg-surface/50 hover:border-gold/50",
    ghost: "text-muted hover:text-foreground",
  };

  const Component = href ? "a" : "button";
  
  return (
    <motion.div
      ref={ref as any}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      <Component
        href={href}
        onClick={onClick}
        className={cn(baseStyles, variants[variant], className)}
      >
        {variant === "primary" && (
          <span className="absolute inset-0 w-full h-full -z-10 bg-gradient-to-r from-gold via-purple to-gold opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
        )}
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </Component>
    </motion.div>
  );
}

export default function Hero() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <ThreeBackground />
      
      {/* Decorative Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple/20 rounded-full mix-blend-screen filter blur-[100px] animate-pulse -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold/10 rounded-full mix-blend-screen filter blur-[100px] animate-pulse delay-1000 -z-10" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold/30 bg-gold/5 text-gold text-xs font-medium backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gold"></span>
            </span>
            Available for opportunities
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.1] mb-6">
            <motion.span variants={itemVariants} className="block text-foreground">AI Engineer.</motion.span>
            <motion.span variants={itemVariants} className="block text-transparent bg-clip-text bg-gradient-to-r from-purple to-foreground">Full Stack Developer.</motion.span>
            <motion.span variants={itemVariants} className="block text-gold">Future Founder.</motion.span>
          </h1>
          
          <motion.p variants={itemVariants} className="text-lg md:text-xl text-muted max-w-2xl mb-10 leading-relaxed">
            Building intelligent products, cloud solutions, and scalable software experiences.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4">
            <MagneticButton href="#projects" variant="primary">
              View Projects <ChevronRight className="w-4 h-4" />
            </MagneticButton>
            <MagneticButton href="/resume.pdf" variant="outline">
              Download Resume <Download className="w-4 h-4" />
            </MagneticButton>
            <MagneticButton href="#contact" variant="ghost">
              Contact Me <Send className="w-4 h-4" />
            </MagneticButton>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted"
      >
        <span className="text-xs uppercase tracking-widest font-mono">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
