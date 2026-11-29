import type { Category, Product } from '~/types/shop'
import { DEMO_CATEGORIES, DEMO_PRODUCTS } from '~/data/demo'
import { normalizeCategory, normalizeProduct } from '~/utils/strapi'

interface Collection<T> {
  items: T[]
  isDemo: boolean
}

interface Single<T> {
  item: T | null
  isDemo: boolean
}

interface StrapiList {
  data: Record<string, any>[]
}

interface StrapiSingle {
  data: Record<string, any> | null
}

export const useStrapi = () => {
  const { public: { strapiUrl } } = useRuntimeConfig()
  const demoMode = useState('shop-demo', () => false)
  const mediaBase = strapiUrl.replace(/\/api\/?$/, '')

  const fallback = <T>(reason: unknown, items: T[]): Collection<T> => {
    console.warn('[Strapi] API indisponible, données de démonstration utilisées.', reason)
    demoMode.value = true
    return { items, isDemo: true }
  }

  const getProducts = async (): Promise<Collection<Product>> => {
    try {
      const response = await $fetch<StrapiList>(`${strapiUrl}/products`, {
        query: { populate: '*', sort: 'createdAt:desc' },
      })
      if (!Array.isArray(response?.data)) throw new Error('Réponse inattendue')
      return { items: response.data.map(raw => normalizeProduct(raw, mediaBase)), isDemo: false }
    } catch (error) {
      return fallback(error, DEMO_PRODUCTS)
    }
  }

  const getProduct = async (id: string): Promise<Single<Product>> => {
    try {
      const response = await $fetch<StrapiSingle>(`${strapiUrl}/products/${encodeURIComponent(id)}`, {
        query: { populate: '*' },
      })
      if (!response?.data) return { item: null, isDemo: false }
      return { item: normalizeProduct(response.data, mediaBase), isDemo: false }
    } catch (error) {
      const collection = fallback(error, DEMO_PRODUCTS)
      return { item: collection.items.find(product => product.id === id) ?? null, isDemo: true }
    }
  }

  const getCategories = async (): Promise<Collection<Category>> => {
    try {
      const response = await $fetch<StrapiList>(`${strapiUrl}/categories`, {
        query: { populate: '*' },
      })
      if (!Array.isArray(response?.data)) throw new Error('Réponse inattendue')
      return { items: response.data.map(raw => normalizeCategory(raw, mediaBase)), isDemo: false }
    } catch (error) {
      return fallback(error, DEMO_CATEGORIES)
    }
  }

  return { getProducts, getProduct, getCategories, demoMode }
}
