import { certifications } from "@/data/certifications";

export default function Certifications() {
  return (
    <section id="certifications" data-nav-theme="light" className="bg-[#F5F5F2] text-[#111111] py-24 md:py-32">
      <div className="editorial-container">
        <p className="editorial-kicker mb-12">05 / Certifications</p>
        <ol className="border-t border-[#111111]">
          {certifications.map((cert, index) => (
            <li key={cert} className="grid grid-cols-[3rem_1fr] gap-4 py-6 border-b border-[#111111]/30">
              <span className="editorial-kicker">0{index + 1}</span>
              <span className="text-xl md:text-2xl font-medium">{cert}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
