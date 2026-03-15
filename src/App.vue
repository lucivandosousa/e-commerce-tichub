<template>
  <h1>E-commerce</h1>
  <h2>Produtos</h2>
  <div class="products">
    <ProductCard v-for="product in products" :key="product.id" :product="product" @add="addToCart" />
  </div>
  <hr>
  <h2>Carrinho</h2>
  <p>Total de itens: {{ totalItems }}</p>
  <p>Preço final: R$ {{ finalPrice }}</p>
  <h3>Itens no carrinho</h3>
  <ul>
    <li v-for="item in cart.items" :key="item.product.id">
      {{ item.product.name }} x {{ item.quantity }}
      <button @click="cart.addItem(item.product)">
        +
      </button>
      <button @click="cart.removeOne(item.product.id)">
        -
      </button>
      <button @click="cart.removeItem(item.product.id)">
        Remover
      </button>
    </li>
  </ul>
</template>

<script setup lang="ts">

import { reactive, computed } from "vue"

import ProductCard from "./components/ProductCard.vue"

import { Product } from "./models/Product"
import { Category } from "./models/Category"
import { Cart } from "./models/Cart"

const electronics = new Category(1, "Eletrônicos")

const products: Product[] = [
  new Product(1, "Notebook", 5000, electronics),
  new Product(2, "Mouse", 100, electronics),
  new Product(3, "Teclado", 200, electronics)
]

const cart = reactive(new Cart())

function addToCart(product: Product) {
  cart.addItem(product)
}

const totalItems = computed(() => cart.getTotalItems())

const finalPrice = computed(() => cart.getFinalPrice())

</script>

<style>
.products {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
</style>