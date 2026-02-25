'use client'

import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { useCart } from '@/context/cart-context'

export default function CartSidebar() {
  const { items, isOpen, closeCart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart()

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        role="dialog"
        aria-label="Shopping cart"
        className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-card border-l border-border flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-7 py-6 border-b border-border">
          <div className="flex items-center gap-3">
            <ShoppingBag size={18} className="text-gold" />
            <span className="text-lg tracking-[0.15em] uppercase font-medium">
              Your Cart
            </span>
            {totalItems > 0 && (
              <span className="text-sm text-muted-foreground">({totalItems})</span>
            )}
          </div>
          <button
            onClick={closeCart}
            aria-label="Close cart"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-7 py-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <ShoppingBag size={40} className="text-muted-foreground/30" />
              <p className="text-muted-foreground tracking-wide">Your cart is empty</p>
              <button
                onClick={closeCart}
                className="text-sm tracking-widest uppercase text-gold border border-gold-dim px-6 py-2 hover:bg-gold hover:text-primary-foreground transition-all duration-200"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <ul className="flex flex-col gap-6">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-4">
                  {/* Image */}
                  <div className="w-20 h-20 shrink-0 bg-surface-raised border border-border overflow-hidden">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Info */}
                  <div className="flex flex-col justify-between flex-1 min-w-0">
                    <div>
                      <p className="text-xs tracking-widest uppercase text-gold-muted mb-0.5">{product.brand}</p>
                      <p className="text-sm font-medium leading-tight text-foreground truncate">{product.name}</p>
                      <p className="text-sm text-muted-foreground mt-0.5">${product.price.toLocaleString()}</p>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      {/* Qty */}
                      <div className="flex items-center border border-border">
                        <button
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-gold transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-7 text-center text-sm">{quantity}</span>
                        <button
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          aria-label="Increase quantity"
                          className="w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-gold transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(product.id)}
                        aria-label="Remove item"
                        className="text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-7 py-6 border-t border-border space-y-4">
            <div className="flex justify-between items-baseline">
              <span className="text-sm tracking-widest uppercase text-muted-foreground">Subtotal</span>
              <span className="text-xl font-medium text-foreground">${totalPrice.toLocaleString()}</span>
            </div>
            <p className="text-xs text-muted-foreground">Taxes and shipping calculated at checkout</p>
            <button className="w-full py-3.5 bg-gold text-primary-foreground text-sm tracking-[0.2em] uppercase font-medium hover:opacity-90 transition-opacity duration-200">
              Proceed to Checkout
            </button>
            <button
              onClick={closeCart}
              className="w-full py-3 border border-border text-sm tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground hover:border-foreground/50 transition-all duration-200"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
