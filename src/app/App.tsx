import { useState } from 'react'
import { toast } from 'sonner'
import type { CartItem } from '../data/products'
import { products } from '../data/products'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StatsBar from './components/StatsBar'
import ProductsSection from './components/ProductsSection'
import AboutSection from './components/AboutSection'
import NewsletterSection from './components/NewsletterSection'
import Footer from './components/Footer'
import CartSidebar from './components/CartSidebar'

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)

  const cartCount = cart.reduce((s, i) => s + i.qty, 0)

  const addToCart = (id: number) => {
    const product = products.find((p) => p.id === id)!
    setCart((prev) => {
      const existing = prev.find((i) => i.id === id)
      if (existing) return prev.map((i) => i.id === id ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { ...product, qty: 1 }]
    })
    toast.success(`"${product.name}" adicionado ao carrinho`)
  }

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((i) => i.id !== id))
  }

  return (
    <>
      <Navbar cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />
      <Hero />
      <StatsBar />
      <ProductsSection onAddToCart={addToCart} />
      <AboutSection />
      <NewsletterSection />
      <Footer />
      <CartSidebar
        isOpen={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onRemove={removeFromCart}
      />
    </>
  )
}
