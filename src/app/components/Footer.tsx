export default function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div>
          <div className="footer-brand">Adega da Frade</div>
          <p className="footer-tagline">
            Adega & Empório especializado em vinhos nacionais e importados desde 1998.
            Curadoria com alma, entrega com cuidado.
          </p>
        </div>
        <div>
          <div className="footer-col-title">Navegue</div>
          <ul className="footer-links">
            <li><a href="#destaques">Catálogo</a></li>
            <li><a href="#sobre">A Adega</a></li>
            <li><a href="#newsletter">Clube</a></li>
            <li><a href="#">Blog</a></li>
          </ul>
        </div>
        <div>
          <div className="footer-col-title">Categorias</div>
          <ul className="footer-links">
            <li><a href="#">Tintos</a></li>
            <li><a href="#">Brancos</a></li>
            <li><a href="#">Espumantes</a></li>
            <li><a href="#">Rosés</a></li>
          </ul>
        </div>
        <div>
          <div className="footer-col-title">Contato</div>
          <ul className="footer-links">
            <li><a href="#">contato@adegadafrade.com.br</a></li>
            <li><a href="#">(54) 3000-0000</a></li>
            <li><a href="#">Bento Gonçalves, RS</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2024 Adega da Frade. Todos os direitos reservados.</span>
        <span>Beba com moderação. Venda proibida para menores de 18 anos.</span>
      </div>
    </footer>
  )
}
