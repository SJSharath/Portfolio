import { Link } from "wouter";
import { motion } from "framer-motion";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-background text-foreground relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple/10 rounded-full mix-blend-screen filter blur-[100px] animate-pulse" />
      </div>
      
      <div className="relative z-10 flex flex-col items-center text-center px-4">
        <motion.h1 
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-[150px] md:text-[200px] font-bold tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-b from-foreground to-surface/0"
        >
          404
        </motion.h1>
        
        <motion.h2 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-2xl md:text-4xl font-bold mb-6"
        >
          Page Not Found
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-muted max-w-md mb-10 text-lg"
        >
          The portal you are trying to access doesn't exist or has been moved to another dimension.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          <Link href="/" className="inline-flex items-center gap-2 px-8 py-4 bg-foreground text-background font-medium rounded-full hover:scale-105 transition-transform">
            <Home className="w-5 h-5" />
            Return to Base
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
