<template>
  <div class="card">
    <h3>{{ product.name }}</h3>
    <p>Categoria: {{ product.category.title }}</p>
    <p>Preço: R$ {{ product.price }}</p>
    <button @click="addProduct">
      Adicionar
    </button>
  </div>
</template>

<script setup lang="ts">

import { Product } from "../models/Product"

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

<style scoped>
.card {
  border: 1px solid #ccc;
  padding: 16px;
  border-radius: 8px;
}
</style>