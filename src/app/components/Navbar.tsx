interface NavbarProps {
  cartCount: number
  onCartOpen: () => void
}

export default function Navbar({ cartCount, onCartOpen }: NavbarProps) {
  return (
    <nav className="navbar">
      <a className="nav-logo" href="#">Adega da Frade</a>
      <ul className="nav-links">
        <li><a href="#destaques">Vinhos</a></li>
        <li><a href="#sobre">A Adega</a></li>
        <li><a href="#newsletter">Clube</a></li>
        <li><a href="#">Contato</a></li>
      </ul>
      <button className="nav-cart" onClick={onCartOpen}>
        🛒 Carrinho <span className="cart-count">{cartCount}</span>
      </button>
    </nav>
  )
}
