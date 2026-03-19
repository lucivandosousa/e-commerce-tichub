<template>
  <div class="p-6 space-y-8">
    <h1 class="text-3xl font-bold">E-commerce</h1>

    <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
      <ProductCard v-for="product in products" :key="product.id" :product="product" @add="addToCart" />
    </div>

    <Card class="shadow-xl rounded-2xl">
      <template #title>
        Carrinho
      </template>

      <template #content>
        <div v-if="cart.items.length === 0" class="text-center p-6">
          🛒 Seu carrinho está vazio
        </div>

        <div v-else class="space-y-4">
          <div v-for="item in cart.items" :key="item.product.id" class="flex justify-between items-center border-b pb-2">
            <div>
              <p class="font-semibold">
                {{ item.product.name }}
              </p>
              <p class="text-sm text-gray-500">
                R$ {{ item.product.price }}
              </p>
            </div>

            <div class="flex items-center gap-2">
              <Button icon="pi pi-minus" severity="secondary" @click="cart.removeOne(item.product.id)" />
              <span>{{ item.quantity }}</span>
              <Button icon="pi pi-plus" @click="cart.addItem(item.product)" />
              <Button icon="pi pi-trash" severity="danger" @click="cart.removeItem(item.product.id)" />
            </div>
          </div>
        </div>

        <div class="mt-4 text-right">
          <p>Total de itens: {{ totalItems }}</p>

          <p class="text-xl font-bold">
            Total: R$ {{ finalPrice }}
          </p>
        </div>
      </template>
    </Card>
  </div>
</template>

<script setup lang="ts">

import { reactive, computed } from "vue"

import ProductCard from "./components/ProductCard.vue"

import { Product } from "./models/Product"
import { Category } from "./models/Category"
import { Cart } from "./models/Cart"

import Card from "primevue/card"
import Button from "primevue/button"

const electronics = new Category(1, "Eletrônicos")

const products: Product[] = [
  new Product(1, "Notebook", 5000, electronics),
  new Product(2, "Mouse", 100, electronics),
  new Product(3, "Teclado", 200, electronics),
  new Product(4, "Monitor", 1200, electronics),
]

const cart = reactive(new Cart())

function addToCart(product: Product) {
  cart.addItem(product)
}

const totalItems = computed(() => cart.getTotalItems())

const finalPrice = computed(() => cart.getFinalPrice())

</script>
