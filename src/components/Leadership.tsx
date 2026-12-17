export default function Leadership() {
  return (
    <section id="leadership" data-nav-theme="vermilion" className="bg-[#FF4D2D] text-[#111111] py-24 md:py-32">
      <div className="editorial-container">
        <p className="editorial-kicker mb-12">04 / Leadership</p>
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-end">
          <div>
            <h2 className="text-[clamp(2.5rem,5vw,5rem)] font-bold leading-[1.02] tracking-[-0.03em]">
              AWS Cloud Club Initiative
            </h2>
            <p className="mt-5 text-xl font-medium">Founder &amp; Lead / Malla Reddy University</p>
          </div>
          <div className="border-t border-[#111111]">
            <div className="py-5 border-b border-[#111111]/40">
              <strong className="block text-5xl">10+</strong>
              <span>Technical workshops organized</span>
            </div>
            <div className="py-5 border-b border-[#111111]/40">
              <strong className="block text-5xl">50+</strong>
              <span>Students mentored in cloud architecture</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
