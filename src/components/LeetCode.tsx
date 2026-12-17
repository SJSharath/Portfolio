export default function LeetCode() {
  const stats = [
    { label: "Easy", count: 40 },
    { label: "Medium", count: 18 },
    { label: "Hard", count: 5 },
  ];

  return (
    <section id="leetcode" data-nav-theme="light" className="bg-[#F5F5F2] text-[#111111] py-24 md:py-32">
      <div className="editorial-container">
        <p className="editorial-kicker mb-12">08 / Problem Solving</p>
        <div className="grid lg:grid-cols-[0.7fr_1.3fr] gap-10 items-end">
          <div>
            <strong className="text-[clamp(5rem,12vw,10rem)] leading-none">63</strong>
            <p className="mt-4 text-xl">Recorded problems solved</p>
            <p className="mt-3 text-sm opacity-65">Static information; not live API data.</p>
          </div>
          <div className="border-t border-[#111111]">
            {stats.map((stat) => (
              <div key={stat.label} className="grid grid-cols-[1fr_auto] py-5 border-b border-[#111111]/30">
                <span className="text-xl">{stat.label}</span>
                <strong className="text-3xl">{stat.count}</strong>
              </div>
            ))}
            <a
              className="inline-block mt-6"
              href="https://leetcode.com/u/SharathchandrareddySJ/"
              target="_blank"
              rel="noopener noreferrer"
            >
              View LeetCode profile
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
