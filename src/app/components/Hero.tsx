export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <p className="hero-eyebrow">Adega & Empório · Inovação</p>
        <h1 className="hero-title">
          A arte de escolher<br />
          a bebida <em>certa</em>
        </h1>
        <p className="hero-subtitle">
          Curadoria exclusiva de rótulos nacionais e importados,
          selecionados por sommeliers certificados para cada
          ocasião e paladar.
        </p>
        <div className="hero-cta">
          <a href="#destaques" className="btn-primary">Ver Catálogo</a>
          <a href="#sobre" className="btn-ghost">Nossa história</a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-glow"></div>
        <div className="hero-bottle-wrap">
          <svg className="hero-bottle" viewBox="0 0 160 520" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="60" y="0" width="40" height="60" rx="4" fill="#C9A84C" opacity=".8" />
            <rect x="64" y="55" width="32" height="30" rx="2" fill="#8B1A2E" />
            <path d="M55 85 C40 110 30 150 30 200 L30 460 C30 480 45 495 80 495 C115 495 130 480 130 460 L130 200 C130 150 120 110 105 85 Z" fill="#3D0B14" />
            <path d="M55 85 C40 110 30 150 30 200 L30 460 C30 480 45 495 80 495 C115 495 130 480 130 460 L130 200 C130 150 120 110 105 85 Z" fill="url(#bottleGrad)" opacity=".4" />
            <defs>
              <linearGradient id="bottleGrad" x1="30" y1="0" x2="130" y2="0">
                <stop offset="0%" stopColor="#fff" stopOpacity=".3" />
                <stop offset="50%" stopColor="#fff" stopOpacity="0" />
                <stop offset="100%" stopColor="#000" stopOpacity=".2" />
              </linearGradient>
            </defs>
            <rect x="48" y="240" width="64" height="80" rx="3" fill="rgba(245,239,230,.06)" stroke="rgba(201,168,76,.3)" strokeWidth="1" />
            <text x="80" y="265" textAnchor="middle" fontFamily="serif" fontSize="8" fill="rgba(201,168,76,.8)">VINHO</text>
            <text x="80" y="278" textAnchor="middle" fontFamily="serif" fontSize="10" fill="rgba(245,239,230,.7)">FINO</text>
            <text x="80" y="295" textAnchor="middle" fontFamily="sans-serif" fontSize="6" fill="rgba(201,168,76,.6)">RESERVE · 2019</text>
            <ellipse cx="80" cy="490" rx="50" ry="8" fill="rgba(0,0,0,.35)" />
          </svg>
        </div>
      </div>
    </section>
  )
}
