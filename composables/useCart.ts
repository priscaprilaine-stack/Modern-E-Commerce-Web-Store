import type { CartItem, Product } from '~/types/shop'
import { roundMoney } from '~/utils/format'

const STORAGE_KEY = 'atelier-cart'
export const SHIPPING_FLAT_RATE = 6.9
export const FREE_SHIPPING_THRESHOLD = 100

export const useCart = () => {
  const items = useState<CartItem[]>('cart-items', () => [])
  const { push } = useToast()

  const persist = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value))
  }

  const restore = () => {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
      items.value = Array.isArray(stored) ? stored : []
    } catch {
      items.value = []
    }
  }

  const findItem = (id: string) => items.value.find(item => item.id === id)

  const addItem = (product: Product, qty = 1) => {
    if (product.stock <= 0) {
      push({ type: 'error', title: 'Produit épuisé', message: product.title })
      return
    }

    const existing = findItem(product.id)
    const current = existing?.qty ?? 0
    const next = Math.min(current + qty, product.stock)

    if (next === current) {
      push({ type: 'warning', title: 'Stock maximum atteint', message: `Il ne reste que ${product.stock} exemplaire(s).` })
      return
    }

    if (existing) {
      existing.qty = next
    } else {
      items.value.push({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.images[0] ?? '/placeholder.svg',
        qty: next,
        stock: product.stock,
      })
    }

    persist()
    push({ type: 'success', title: 'Ajouté au panier', message: product.title })
  }

  const setQuantity = (id: string, qty: number) => {
    const item = findItem(id)
    if (!item) return
    item.qty = Math.min(Math.max(1, Math.floor(qty)), item.stock)
    persist()
  }

  const removeItem = (id: string) => {
    items.value = items.value.filter(item => item.id !== id)
    persist()
  }

  const clear = () => {
    items.value = []
    persist()
  }

  const count = computed(() => items.value.reduce((sum, item) => sum + item.qty, 0))
  const subtotal = computed(() => roundMoney(items.value.reduce((sum, item) => sum + item.price * item.qty, 0)))
  const shipping = computed(() => {
    if (subtotal.value === 0 || subtotal.value >= FREE_SHIPPING_THRESHOLD) return 0
    return SHIPPING_FLAT_RATE
  })
  const total = computed(() => roundMoney(subtotal.value + shipping.value))

  return { items, count, subtotal, shipping, total, restore, addItem, setQuantity, removeItem, clear }
}
