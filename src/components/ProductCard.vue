<template>
  <div class="card">
    <img :src="product.image" />
    <h4>{{ product.title }}</h4> <!--muestra el titulo dinamicamente-->
    <p class="price">${{ product.price }}</p>
    <button @click="$emit('add', product)"> <!--emite evento al padre (App.vue)-->
      Añadir al carrito
    </button>
  </div>
</template>

<script setup>
//Define props esperadas
//Comunicación hijo-padre mediante eventos
defineProps({ product: Object })
</script>
