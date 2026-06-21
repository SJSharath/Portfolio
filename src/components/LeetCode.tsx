import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

function RingChart({ count, total, color, label, size = 80, strokeWidth = 7 }: {
  count: number;
  total: number;
  color: string;
  label: string;
  size?: number;
  strokeWidth?: number;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = count / total;
  const dashOffset = circumference * (1 - progress);
  const cx = size / 2;
  const cy = size / 2;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
          <circle
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-border opacity-30"
          />
          <circle
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-bold text-foreground">{count}</span>
        </div>
      </div>
      <span className="text-xs font-medium" style={{ color }}>{label}</span>
    </div>
  );
}

export default function LeetCode() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    gsap.fromTo(
      ".leetcode-heading",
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

  const total = 63;
  const easy = 40;
  const medium = 18;
  const hard = 5;

  return (
    <section id="leetcode" className="py-24 md:py-32 bg-surface/30 relative" ref={containerRef}>
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16 text-center max-w-2xl mx-auto">
          <h2 className="leetcode-heading text-sm font-mono text-gold tracking-widest uppercase mb-4">08. Problem Solving</h2>
          <h3 className="leetcode-heading text-3xl md:text-5xl font-bold text-foreground">
            Algorithmic <span className="text-purple italic font-serif">thinking</span>.
          </h3>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto p-8 md:p-12 rounded-3xl bg-surface border border-border flex flex-col md:flex-row items-center gap-12"
        >
          {/* Chart */}
          <div className="w-full md:w-1/2 flex flex-col items-center gap-8">
            {/* Total ring */}
            <div className="relative" style={{ width: 160, height: 160 }}>
              {(() => {
                const size = 160, sw = 10, r = (size - sw) / 2;
                const circ = 2 * Math.PI * r;
                const offset = circ * (1 - total / 100);
                return (
                  <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
                    <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="currentColor"
                      strokeWidth={sw} className="text-border opacity-20" />
                    <circle cx={size/2} cy={size/2} r={r} fill="none"
                      stroke="hsl(258 90% 66%)" strokeWidth={sw}
                      strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round" />
                  </svg>
                );
              })()}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-foreground">{total}</span>
                <span className="text-xs text-muted">Solved</span>
              </div>
            </div>

            {/* Three individual rings */}
            <div className="flex items-center gap-8">
              <RingChart count={easy}   total={easy}   color="#22c55e" label="Easy"   size={90} strokeWidth={8} />
              <RingChart count={medium} total={medium} color="hsl(46 65% 52%)" label="Medium" size={90} strokeWidth={8} />
              <RingChart count={hard}   total={hard}   color="#ef4444" label="Hard"   size={90} strokeWidth={8} />
            </div>
          </div>

          {/* Stats */}
          <div className="w-full md:w-1/2">
            <div className="space-y-4 mb-8">
              {[
                { label: "Easy",   count: easy,   color: "#22c55e",          bg: "bg-green-500/10"  },
                { label: "Medium", count: medium, color: "hsl(46 65% 52%)",  bg: "bg-yellow-500/10" },
                { label: "Hard",   count: hard,   color: "#ef4444",          bg: "bg-red-500/10"    },
              ].map(({ label, count, color, bg }) => (
                <div key={label} className={`flex items-center justify-between p-4 rounded-2xl border border-border ${bg}`}>
                  <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} />
                    <span className="text-sm font-medium text-foreground">{label}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-32 h-1.5 rounded-full bg-border overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${(count / total) * 100}%`, backgroundColor: color }}
                      />
                    </div>
                    <span className="font-bold text-xl text-foreground w-6 text-right">{count}</span>
                  </div>
                </div>
              ))}

              <div className="flex items-center justify-between p-4 rounded-2xl border border-purple/30 bg-purple/5">
                <span className="text-sm font-medium text-foreground">Total Solved</span>
                <span className="font-bold text-xl text-purple">{total}</span>
              </div>
            </div>

            <a
              href="https://leetcode.com/u/SharathchandrareddySJ/"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-leetcode-profile"
              className="inline-flex items-center justify-center gap-2 w-full py-4 bg-foreground text-background font-medium rounded-xl hover:scale-[1.02] transition-transform"
            >
              View Profile <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
