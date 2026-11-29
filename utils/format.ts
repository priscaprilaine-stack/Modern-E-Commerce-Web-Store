const currency = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' })

export const formatPrice = (value: number): string => currency.format(value)

export const roundMoney = (value: number): number => Math.round(value * 100) / 100

export const normalizeText = (value: string): string =>
  value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
