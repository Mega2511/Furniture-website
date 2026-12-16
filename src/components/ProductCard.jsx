import { useState } from 'react'

const money = n =>
  '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export default function ProductCard({ product: p, onAdd }) {
  const [added, setAdded] = useState(false)
  const now = p.price * (1 - p.discountPercentage / 100)

  const handleAdd = () => {
    onAdd()
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <article className="card">
      <div className="ph">
        <img src={p.thumbnail} alt={p.title} loading="lazy" />
        <span className="badge">-{Math.round(p.discountPercentage)}%</span>
      </div>
      <div className="info">
        <h3>{p.title}</h3>
        <span className="brand">{p.brand}</span>
        <span className="rating">★ {p.rating.toFixed(1)} · {p.availabilityStatus}</span>
        <div className="price"><b>{money(now)}</b><s>{money(p.price)}</s></div>
        <button className="btn add" type="button" onClick={handleAdd}>
          {added ? 'Added' : 'Add to cart'}
        </button>
      </div>
    </article>
  )
}