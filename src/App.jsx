import { useState } from 'react'
import useProducts from './useProducts'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Categories from './components/Categories'
import ProductList from './components/ProductList'
import Inspiration from './components/Inspiration'
import Footer from './components/Footer'

export default function App() {
  const { products, loading, error } = useProducts()
  const [cartCount, setCartCount] = useState(0)

  return (
    <>
      <Navbar cartCount={cartCount} />
      <main>
        <Hero products={products} />
        <Categories products={products} loading={loading} />
        <ProductList
          products={products}
          loading={loading}
          error={error}
          onAdd={() => setCartCount(c => c + 1)}
        />
        <Inspiration products={products} />
      </main>
      <Footer />
    </>
  )
}
