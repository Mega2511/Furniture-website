export default function Categories({ products, loading }) {
  return (
    <section id="categories">
      <div className="wrap">
        <div className="head">
          <h2>Shop by category</h2>
          <p>Pick a room piece and see what we have.</p>
        </div>
        <div className="cats">
          {loading && <p className="state">Loading categories…</p>}
          {products.map(p => (
            <a className="cat" href="#products" key={p.id}>
              <div className="ph"><img src={p.thumbnail} alt={p.title} loading="lazy" /></div>
              <h3>{p.tags[1] || p.category}</h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}