import { products } from '../../data/products'
import ProductCard from './ProductCard'

interface ProductsSectionProps {
  onAddToCart: (id: number) => void
}

export default function ProductsSection({ onAddToCart }: ProductsSectionProps) {
  return (
    <section id="destaques" className="section-produtos">
      <span className="section-eyebrow">Seleção do sommelier</span>
      <h2 className="section-title">Destaques da semana</h2>
      <p className="section-desc">
        Rótulos selecionados com base em harmonização, custo-benefício
        e avaliações internacionais. Estoque limitado.
      </p>
      <div className="products-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />
        ))}
      </div>
    </section>
  )
}
