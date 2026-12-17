export default function About() {
  return (
    <section id="about" data-nav-theme="light" className="bg-[#F5F5F2] text-[#111111] py-24 md:py-32">
      <div className="editorial-container">
        <p className="editorial-kicker mb-10">01 / About</p>
        <div className="grid lg:grid-cols-[1.35fr_0.65fr] gap-12 lg:gap-20">
          <div>
            <h2 className="text-[clamp(2.5rem,5vw,5rem)] font-bold leading-[1.02] tracking-[-0.03em] mb-10">
              Engineering intelligence into every product.
            </h2>
            <div className="max-w-[65ch] space-y-5 text-base md:text-lg leading-[1.65]">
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

          <div className="border-t border-[#111111] self-start">
            {[
              ["7.6", "CGPA"],
              ["11+", "GitHub repositories"],
              ["63+", "LeetCode problems"],
              ["AWS Club", "Founder & Lead"],
            ].map(([value, label]) => (
              <div key={label} className="grid grid-cols-[1fr_1fr] gap-4 py-5 border-b border-[#111111]/30">
                <strong className="text-3xl md:text-4xl font-semibold tracking-tight">{value}</strong>
                <span className="text-sm leading-snug self-end">{label}</span>
              </div>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
}
