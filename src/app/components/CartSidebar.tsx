import { toast } from 'sonner'
import BottleSVG from './BottleSVG'
import type { CartItem } from '../../data/products'

interface CartSidebarProps {
  isOpen: boolean
  items: CartItem[]
  onClose: () => void
  onRemove: (id: number) => void
}

export default function CartSidebar({ isOpen, items, onClose, onRemove }: CartSidebarProps) {
  const total = items.reduce((s, i) => s + i.price * i.qty, 0)
  const fmt = (val: number) => 'R$ ' + val.toFixed(2).replace('.', ',')

  const checkout = () => {
    toast.success('Redirecionando para o pagamento…')
    setTimeout(onClose, 1200)
  }

  return (
    <>
      <div className={`cart-overlay${isOpen ? ' open' : ''}`} onClick={onClose} />
      <div className={`cart-sidebar${isOpen ? ' open' : ''}`}>
        <div className="cart-header">
          <span className="cart-title">Seu Carrinho</span>
          <button className="cart-close" onClick={onClose}>✕</button>
        </div>
        <div className="cart-items">
          {items.length === 0 ? (
            <div className="cart-empty">Seu carrinho está vazio.<br />Adicione alguns rótulos!</div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-img">
                  <BottleSVG color={item.color} />
                </div>
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-price">{fmt(item.price * item.qty)} × {item.qty}</div>
                </div>
                <button className="cart-item-remove" onClick={() => onRemove(item.id)}>✕</button>
              </div>
            ))
          )}
        </div>
        {items.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total</span>
              <span>{fmt(total)}</span>
            </div>
            <button className="btn-checkout" onClick={checkout}>Finalizar Compra</button>
          </div>
        )}
      </div>
    </>
  )
}
