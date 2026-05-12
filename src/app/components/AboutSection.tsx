export default function AboutSection() {
  return (
    <section id="sobre" className="section-sobre">
      <div>
        <span className="section-eyebrow">Nossa história</span>
        <h2 className="section-title" style={{ color: 'var(--cream)' }}>
          Mais de duas décadas cultivando bons gostos
        </h2>
        <p className="section-desc">
          Fundada em 1998 na Serra Gaúcha, a Adega da Frade nasceu do amor
          pela enologia e do desejo de democratizar o acesso a rótulos de
          qualidade, sem abrir mão do atendimento personalizado.
        </p>
        <div className="about-features">
          <div className="about-feature">
            <div className="feature-icon">🍇</div>
            <div>
              <div className="feature-title">Curadoria especializada</div>
              <div className="feature-desc">Cada garrafa passa pela aprovação de nossos sommeliers antes de entrar no catálogo.</div>
            </div>
          </div>
          <div className="about-feature">
            <div className="feature-icon">📦</div>
            <div>
              <div className="feature-title">Entrega segura</div>
              <div className="feature-desc">Embalagens térmicas e logística especializada para preservar a qualidade até sua adega.</div>
            </div>
          </div>
          <div className="about-feature">
            <div className="feature-icon">🏆</div>
            <div>
              <div className="feature-title">Preços diretos</div>
              <div className="feature-desc">Importação direta e parcerias com vinícolas garantem o melhor custo-benefício.</div>
            </div>
          </div>
        </div>
      </div>
      <div className="about-visual">
        <div className="about-circle">
          <div>
            <div className="about-big-num">26</div>
          </div>
          <div className="about-big-label">Anos de tradição</div>
        </div>
      </div>
    </section>
  )
}
