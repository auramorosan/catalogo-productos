# 📦 catálogo-productos

Aplicación web desarrollada con **Vue 3** que permite visualizar un catálogo de productos, filtrarlos por nombre y categoría, añadirlos a un carrito de compras persistente y alternar entre tema claro y oscuro.  
El proyecto consume una API externa para simular un entorno real de frontend conectado a servicios remotos.

## 🚀 Tecnologías utilizadas

- Vue 3  
- Composition API  
- Vite  
- JavaScript (ES6+)  
- CSS  
- Fake Store API  


## 🛠️ Instrucciones de instalación

### Requisitos previos

- Node.js **v16 o superior**
- npm o yarn

### Instalación

1. Clonar el repositorio:

git clone <url-del-repositorio>
cd catalogo-productos

2. Instalar dependencias:

npm install

3. Ejecutar el proyecto en modo desarrollo:

npm run dev

4. Abrir en el navegador:

http://localhost:5173

## ▶️ Cómo ejecutar el proyecto

- `npm run dev` inicia el servidor de desarrollo
- El proyecto utiliza **Vite**, lo que permite un arranque rápido y recarga en caliente (HMR)
- No requiere backend propio, ya que consume una API pública externa

## 🧠 Decisiones técnicas

- **Vue 3 + Composition API**  
  Se eligió por ser el estándar actual del framework, facilitar la organización del estado y mejorar la escalabilidad del proyecto.

- **Uso de `<script setup>`**  
  Reduce el boilerplate y mejora la legibilidad del código.

- **Consumo de API externa (Fake Store API)**  
  Permite simular un entorno real de consumo de datos sin necesidad de un backend propio.

- **Estado local con `ref` y `computed`**  
  Se evitó el uso de Vuex o Pinia para mantener la solución simple, dado que el estado es acotado al componente principal.

- **Persistencia con `localStorage`**  
  Se guarda el estado del carrito y el tema seleccionado para mantener la experiencia del usuario entre recargas.

- **Componentización**  
  Separación clara de responsabilidades entre lógica de negocio y componentes de interfaz.


## 📂 Estructura del proyecto

src/
│
├── components/
│   ├── Cart.vue           # Componente del carrito de compras
│   └── ProductCard.vue    # Tarjeta individual de producto
│
├── services/
│   └── api.js             # Lógica de consumo de la API externa
│
├── assets/
│   └── styles.css         # Estilos globales y tema oscuro
│
├── App.vue                # Componente principal y gestor del estado
├── main.js                # Punto de entrada de la aplicación


## ✨ Funcionalidades

- Listado de productos desde una API externa  
- Búsqueda de productos por nombre  
- Filtro de productos por categoría  
- Visualización del carrito de compras  
- Persistencia del carrito mediante `localStorage`  
- Alternancia entre tema claro y oscuro  
- Persistencia del tema seleccionado entre sesiones  


## 🔄 Flujo y orden de ejecución de la aplicación

1. **main.js**
   - Se crea la instancia de Vue
   - Se importa el componente raíz `App.vue`
   - Se cargan los estilos globales
   - Se monta la aplicación en `#app`

2. **App.vue**
   - Se inicializa el estado reactivo (`products`, `cart`, `search`, `category`, `darkMode`)
   - Se recupera el carrito y el tema desde `localStorage`
   - En `onMounted` se ejecuta la llamada a la API
   - Se procesan las categorías y los filtros mediante `computed`

3. **Renderizado de componentes**
   - `ProductCard.vue` recibe cada producto por `props`
   - `Cart.vue` recibe los productos del carrito
   - La comunicación se realiza mediante **props y eventos personalizados**

4. **Interacción del usuario**
   - El buscador y el selector de categorías filtran los productos en tiempo real
   - El botón de tema alterna la clase `dark` en el `body`
   - El carrito se actualiza y persiste automáticamente


## 🔮 Posibles mejoras

Si se dispusiera de más tiempo, se podrían implementar:

- Manejo de estado global con **Pinia**
- Control de cantidades de productos en el carrito
- Mejor manejo visual de estados de carga y errores
- Skeleton loaders para mejorar la experiencia de usuario
- Tests unitarios con **Vitest**
- Mejoras de accesibilidad (ARIA)
- Diseño responsive más avanzado
- Separación de lógica de negocio en composables

## 👤 Autor

Desarrollado por **[AURA MOROSAN]**