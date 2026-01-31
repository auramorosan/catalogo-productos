//Define una función asíncrona exportable para obtener productos
export async function getProducts() {
  //Llama a una API externa usando fetch
  const res = await fetch('https://fakestoreapi.com/products')
  if (!res.ok) throw new Error('Error cargando productos')
  return res.json()//devuleve la respuesta en formato JSON
}
