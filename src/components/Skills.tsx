import { skills } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" data-nav-theme="dark" className="bg-[#0F0F10] text-white py-24 md:py-32">
      <div className="editorial-container">
        <p className="editorial-kicker mb-12">06 / Tech Stack</p>
        <div className="border-t border-white/40">
          {skills.map((category, idx) => (
            <div key={category.category} className="grid md:grid-cols-[0.35fr_0.65fr] gap-6 py-7 border-b border-white/25">
              <h3 className="editorial-kicker">0{idx + 1} / {category.category}</h3>
              <p className="text-xl md:text-2xl leading-relaxed">
                {category.items.map((skill) => skill.name).join("  /  ")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
