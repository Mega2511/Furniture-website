import ProductCard from './ProductCard'

export default function ProductList({ products, loading, error, onAdd }) {
  return (
    <section className="products-bg" id="products">
      <div className="wrap">
        <div className="head">
          <h2>Featured products</h2>
          <p>Our current favourites, with prices already reduced.</p>
        </div>
        <div className="grid">
          {loading && <p className="state">Loading products…</p>}
          {error && <p className="state">Products could not load. Check your internet connection and refresh.</p>}
          {products.map(p => <ProductCard key={p.id} product={p} onAdd={onAdd} />)}
        </div>
      </div>
    </section>
  )
}