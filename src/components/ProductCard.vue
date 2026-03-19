<template>
  <Card class="shadow-lg rounded-2xl p-4">
    <template #title>
      {{ product.name }}
    </template>

    <template #content>
      <p class="text-gray-500">
        Categoria: {{ product.category.title }}
      </p>

      <p class="text-xl font-bold mt-2">
        R$ {{ product.price }}
      </p>
    </template>

    <template #footer>
      <Button label="Adicionar" icon="pi pi-shopping-cart" class="w-full" @click="addProduct" />
    </template>
  </Card>
</template>

<script setup lang="ts">

import { Product } from "../models/Product"

import Card from "primevue/card"
import Button from "primevue/button"

const props = defineProps<{
  product: Product
}>()

const emit = defineEmits<{
  (event: "add", product: Product): void
}>()

function addProduct() {
  emit("add", props.product)
}

</script>
