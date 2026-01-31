<template>
  <aside class="cart">
    <h3>🛒 Carrito</h3>

    <p v-if="items.length === 0" class="empty">
      No hay productos
    </p>

    <ul>
      <li v-for="(item, i) in items" :key="i">
        <span>{{ item.title }}</span>
        <strong>${{ item.price }}</strong>
        <!--emite evento para eliminar producto-->
        <button @click="$emit('remove', i)">✕</button>
      </li>
    </ul>

    <div class="total" v-if="items.length">
      Total: ${{ total.toFixed(2) }}
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
//recibe el carrito desde el padre
const props = defineProps({ items: Array })
//calcula el total automáticamente
const total = computed(() =>
  props.items.reduce((sum, p) => sum + p.price, 0)
)
</script>


