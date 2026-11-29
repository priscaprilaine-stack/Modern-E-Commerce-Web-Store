export interface ProductCategory {
  name: string
  slug: string
}

export interface Product {
  id: string
  title: string
  description: string
  price: number
  compareAtPrice: number | null
  stock: number
  images: string[]
  category: ProductCategory | null
  featured: boolean
  createdAt: string
}

export interface Category {
  id: string
  name: string
  slug: string
  image: string | null
}

export interface CartItem {
  id: string
  title: string
  price: number
  image: string
  qty: number
  stock: number
}

export interface ShopUser {
  id: number
  username: string
  email: string
}
