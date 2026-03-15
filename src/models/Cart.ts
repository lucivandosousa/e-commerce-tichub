import type { CartItem } from "@/interfaces/CartItem"
import { Product } from "./Product"

export class Cart {

  items: CartItem[] = []

  addItem(product: Product) {
    const item = this.items.find(
      i => i.product.id === product.id
    )

    if (item) {
      item.quantity++
    } else {
      this.items.push({
        product,
        quantity: 1
      })
    }
  }

  removeOne(productId: number) {
    const item = this.items.find(
      i => i.product.id === productId
    )

    if (!item) return

    item.quantity--

    if (item.quantity <= 0) {
      this.removeItem(productId)
    }
  }

  removeItem(productId: number) {
    this.items = this.items.filter(
      i => i.product.id !== productId
    )
  }

  getTotalItems() {
    return this.items.reduce(
      (total, item) => total + item.quantity,
      0
    )
  }

  getFinalPrice() {
    return this.items.reduce(
      (total, item) =>
        total + item.product.price * item.quantity,
      0
    )
  }

}