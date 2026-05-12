import { useEffect, useRef } from 'react'
import BottleSVG from './BottleSVG'
import type { Product } from '../../data/products'

interface ProductCardProps {
  product: Product
  onAddToCart: (id: number) => void
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          obs.unobserve(el)
        }
      },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const fmt = (price: number) => 'R$ ' + price.toFixed(2).replace('.', ',')

  return (
    <div ref={ref} className="product-card reveal" onClick={() => onAddToCart(product.id)}>
      <div className="card-img-wrap">
        <BottleSVG color={product.color} />
        {product.badge && <div className="card-badge">{product.badge}</div>}
        <div className="card-overlay">
          <button className="btn-add" onClick={(e) => { e.stopPropagation(); onAddToCart(product.id) }}>
            + Adicionar ao Carrinho
          </button>
        </div>
      </div>
      <div className="card-body">
        <div className="card-region">{product.region}</div>
        <div className="card-name">{product.name}</div>
        <div className="card-year">{product.year}</div>
        <div className="card-footer">
          <div className="card-price">{fmt(product.price)}</div>
          <div className="card-rating">{'★'.repeat(product.stars)}{'☆'.repeat(5 - product.stars)}</div>
        </div>
      </div>
    </div>
  )
}
