import axios from 'axios'

export const api = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 12000,
})

export const fetchProducts = async () => {
  const { data } = await api.get('/products?limit=100')
  return data.products.map(p => ({
    id: p.id,
    title: p.title,
    price: p.price,
    image: p.thumbnail,  // dummyjson uses 'thumbnail'
    category: p.category,
    rating: {
      rate: p.rating,
      count: p.stock,
    },
  }))
}

export const fetchProductById = async (id) => {
  const { data } = await api.get(`/products/${id}`)
  return {
    id: data.id,
    title: data.title,
    price: data.price,
    image: data.thumbnail,
    category: data.category,
    rating: {
      rate: data.rating,
      count: data.stock,
    },
  }}
