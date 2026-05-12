import { useState } from 'react'
import { toast } from 'sonner'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')

  const subscribe = () => {
    if (!email || !email.includes('@')) {
      toast.error('Insira um e-mail válido')
      return
    }
    setEmail('')
    toast.success('Inscrição realizada! Bem-vindo ao Clube Vinho Fino 🍷')
  }

  return (
    <section id="newsletter" className="section-newsletter">
      <div className="newsletter-wrap reveal">
        <span className="section-eyebrow">Clube Adega da Frade</span>
        <h2 className="section-title">Receba novidades e ofertas exclusivas</h2>
        <p className="section-desc" style={{ margin: '1rem auto 0', textAlign: 'center' }}>
          Seja o primeiro a saber sobre lançamentos, promoções e conteúdo sobre harmonização.
        </p>
        <div className="newsletter-form">
          <input
            className="newsletter-input"
            type="email"
            placeholder="Seu melhor e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && subscribe()}
          />
          <button className="newsletter-btn" onClick={subscribe}>Inscrever-se</button>
        </div>
      </div>
    </section>
  )
}
