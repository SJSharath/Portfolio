export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  return (
    <footer data-nav-theme="dark" className="bg-[#0F0F10] text-white py-10">
      <div className="editorial-container">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
          <strong>Y. Sharath Chandra Reddy</strong>
          <a href="mailto:cherryreddy1th@gmail.com">Email</a>
          <a href="https://github.com/SJSharath" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/sharath-chandra-reddy-b4231a2a8/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
        <div className="mt-10 pt-5 border-t border-white/30 flex justify-between gap-6 text-sm">
          <p>&copy; {new Date().getFullYear()} Y. Sharath Chandra Reddy</p>
          <button onClick={scrollToTop} className="underline underline-offset-4">Top</button>
        </div>
      </div>
    </footer>
  );
}
