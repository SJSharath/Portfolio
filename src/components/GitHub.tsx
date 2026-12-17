export default function GitHub() {
  return (
    <section id="github" data-nav-theme="vermilion" className="bg-[#FF4D2D] text-[#111111] py-24 md:py-32">
      <div className="editorial-container">
        <p className="editorial-kicker mb-12">07 / Open Source</p>
        <div className="grid md:grid-cols-2 gap-10 items-end">
          <div>
            <strong className="text-[clamp(5rem,12vw,10rem)] leading-none">11+</strong>
            <p className="mt-4 text-xl">Public repositories</p>
          </div>
          <div className="border-t border-[#111111]/40 pt-5">
            <p className="max-w-[65ch] leading-[1.65]">
              GitHub profile and repository selection.
              Live API metrics and contribution activity are not embedded.
            </p>
            <a className="inline-block mt-6" href="https://github.com/SJSharath" target="_blank" rel="noopener noreferrer">
              View GitHub profile
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
