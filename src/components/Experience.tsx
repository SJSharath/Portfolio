export default function Experience() {
  return (
    <section id="experience" data-nav-theme="dark" className="bg-[#0F0F10] text-white py-24 md:py-32">
      <div className="editorial-container">
        <p className="editorial-kicker mb-12">03 / Experience</p>
        <div className="grid md:grid-cols-[0.28fr_0.72fr] gap-8 border-t border-white/40 pt-6">
          <p className="editorial-kicker">2023 — Present*</p>
          <div>
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.025em]">
              Android Developer Virtual Intern
            </h2>
            <p className="mt-3 text-lg">Google AICTE EduSkills</p>
            <ul className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-3 max-w-3xl text-base">
              {["Android application development", "Architecture patterns", "Application lifecycle", "UI/UX", "API integration"].map((item) => (
                <li key={item} className="border-b border-white/25 pb-3">{item}</li>
              ))}
            </ul>
            <p className="mt-8 text-sm opacity-65">* Date range requires verification.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
