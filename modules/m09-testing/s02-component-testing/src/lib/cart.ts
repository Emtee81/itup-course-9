export interface CartItem {
  price: number
  quantity: number
}

export function cartTotal(items: CartItem[]): number {
  let cents = 0
  for (const item of items) {
    if (!Number.isInteger(item.quantity) || item.quantity < 0) {
      throw new RangeError(`Invalid quantity: ${item.quantity}`)
    }
    cents += Math.round(item.price * 100) * item.quantity
  }
  return cents / 100
}

export function formatPrice(price: number): string {
  return `${price.toFixed(2).replace('.', ',')} €`
}
