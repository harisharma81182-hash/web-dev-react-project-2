import { useEffect, useState } from 'react'
import { fetchProducts } from '../services/api'

let cache = null

export function useProducts() {
  const [products, setProducts] = useState(cache ?? [])
  const [loading, setLoading] = useState(!cache)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (cache) {
      setProducts(cache)
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null) // reset error on each fetch attempt

    fetchProducts()
      .then((data) => {
        cache = data
        setProducts(data)
      })
      .catch((err) => {
        cache = null // clear cache on failure so retry is possible
        setError(err?.message || 'Unable to fetch products, please try again.')
      })
      .finally(() => setLoading(false))
  }, [])

  const retry = () => {
    cache = null
    setError(null)
    setLoading(true)
    setProducts([])

    fetchProducts()
      .then((data) => {
        cache = data
        setProducts(data)
      })
      .catch((err) => {
        setError(err?.message || 'Unable to fetch products, please try again.')
      })
      .finally(() => setLoading(false))
  }

  return { products, setProducts, loading, error, retry }
}