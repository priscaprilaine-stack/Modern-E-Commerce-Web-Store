import type { Category, Product } from '~/types/shop'

type RawNode = Record<string, any>

// Strapi v4 range les champs dans "attributes", Strapi v5 non : on accepte les deux formats.
const unwrap = (node: RawNode): RawNode => node?.attributes ?? node

const relation = (value: any): RawNode | null => {
  const node = value && 'data' in value ? value.data : value
  return node ? unwrap(node) : null
}

const toMediaUrl = (url: string | undefined, mediaBase: string): string => {
  if (!url) return '/placeholder.svg'
  return url.startsWith('http') ? url : `${mediaBase}${url}`
}

const mediaUrls = (value: any, mediaBase: string): string[] => {
  const list: RawNode[] = Array.isArray(value) ? value : (value?.data ?? [])
  return list.map(media => toMediaUrl(unwrap(media).url, mediaBase))
}

export const normalizeProduct = (raw: RawNode, mediaBase: string): Product => {
  const fields = unwrap(raw)
  const category = relation(fields.category)

  return {
    id: String(raw.documentId ?? raw.id),
    title: fields.title ?? 'Produit sans titre',
    description: fields.description ?? '',
    price: Number(fields.price) || 0,
    compareAtPrice: fields.compareAtPrice ? Number(fields.compareAtPrice) : null,
    stock: Number(fields.stock) || 0,
    images: mediaUrls(fields.images, mediaBase),
    category: category ? { name: category.name, slug: category.slug } : null,
    featured: Boolean(fields.featured),
    createdAt: fields.createdAt ?? '',
  }
}

export const normalizeCategory = (raw: RawNode, mediaBase: string): Category => {
  const fields = unwrap(raw)
  const image = mediaUrls(fields.image, mediaBase)[0] ?? null

  return {
    id: String(raw.documentId ?? raw.id),
    name: fields.name ?? 'Catégorie',
    slug: fields.slug ?? String(raw.id),
    image,
  }
}
