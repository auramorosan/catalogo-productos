<template>
  <header>
    <!--v-model: lo que el usuario escribe se guarda en search y si search cambia en el código, el input se actualiza solo-->
    <input v-model="search" placeholder="Buscar producto" />
    <select v-model="category"> <!--guarda la categoria seleccionada-->
      <option value="">Todas las categorías</option>
      <!--renderiza dinámicamente las categorias únicas-->
      <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>
    </select>
    <button @click="toggleTheme">Tema {{ darkMode ? 'Claro' : 'Oscuro' }}</button>
  </header>

  <div class="layout">
    <section class="products">
      <!--tarjeta de producto con nombre, precio y añadir al carrito-->
      <!---->
      <ProductCard
        v-for="p in filteredProducts" 
        :key="p.id"
        :product="p" 
        @add="addToCart"
      />
    </section>
    <!--Pasa el carrito al componente Cart y escucha eventos para eliminar productos-->
    <Cart :items="cart" @remove="removeFromCart" />
  </div>
</template>

<script setup>
//APIs reactivas de Vue 3
import { ref, computed, onMounted } from 'vue'
import { getProducts } from './services/api'
import ProductCard from './components/ProductCard.vue'
import Cart from './components/Cart.vue'
//estado reactivo para productos
const products = ref([]) 
//estados para UI (carga y error)
const loading = ref(true)
const error = ref(false)
//filtros de busqueda
const search = ref('')
const category = ref('')
//Recupera carrito desde localStorage, si no existe, usa array vacío
const cart = ref(JSON.parse(localStorage.getItem('cart')) || [])
//recupera el tema guardado
const darkMode = ref(JSON.parse(localStorage.getItem('darkMode')) || false)

onMounted(async () => {
  try {
    products.value = await getProducts()//llama la API y guarda los productos
  } catch {
    error.value = true //manejo de error
  } finally {
    loading.value = false //se ejecuta siempre
  }
})
//extrae categorias unicas, computed se recalcula solo cuando cambian productos
const categories = computed(() =>
  [...new Set(products.value.map(p => p.category))]
)
//aplica filtros de búsqueda y categoría
const filteredProducts = computed(() =>
  products.value
    .filter(p => p.title.toLowerCase().includes(search.value.toLowerCase()))
    .filter(p => !category.value || p.category === category.value)
)
//Añade producto al carrito, persiste el estado
function addToCart(product) {
  cart.value.push(product)
  localStorage.setItem('cart', JSON.stringify(cart.value))
}
//elimina un producto por índice
function removeFromCart(index) {
  cart.value.splice(index, 1)
  localStorage.setItem('cart', JSON.stringify(cart.value))
}
//Alterna tema, guarda preferencia, modifica el DOM global (body)
function toggleTheme() {
  darkMode.value = !darkMode.value
  localStorage.setItem('darkMode', JSON.stringify(darkMode.value))
  document.body.classList.toggle('dark', darkMode.value)
}
</script>

