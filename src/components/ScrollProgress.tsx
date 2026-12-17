import { useScrollProgress } from "@/hooks/useScrollProgress";
import { motion } from "framer-motion";

export default function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <motion.div
      className="fixed top-20 left-0 right-0 z-30 h-1 origin-left bg-white shadow-[0_0_0_1px_#111111]"
      style={{ scaleX: progress }}
      aria-hidden="true"
    />
  );
}
