import { useEffect, useState } from 'react'

const API = 'https://dummyjson.com/products/category/furniture'

export default function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(API)
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json() })
      .then(d => setProducts(d.products))
      .catch(setError)
      .finally(() => setLoading(false))
  }, [])

  return { products, loading, error }
}

