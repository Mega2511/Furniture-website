export default function Inspiration({ products }) {
  return (
    <section id="inspiration">
      <div className="wrap insp">
        <div>
          <h2>Ideas for your own room</h2>
          <p>See how our pieces look up close, then build a room that feels like yours.</p>
          <a href="#products" className="btn">Browse products</a>
        </div>
        <div className="insp-imgs">
          {products.slice(0, 2).map(p => (
            <div key={p.id}>
              <img src={p.images[1] || p.images[0]} alt={`${p.title} in a room`} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}