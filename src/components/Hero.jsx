export default function Hero({ products }) {
  const item = products.find(p => p.tags.includes('sofas')) || products[0]

  return (
    <section className="hero" id="home">
      <div className="wrap">
        <div>
          <h1>Furniture that makes a home feel settled</h1>
          <p>Warm woods, soft upholstery and quiet shapes for every room, from the bedroom to the bathroom.</p>
          <a href="#products" className="btn">Shop the collection</a>
        </div>
        <div className="hero-img">
          {item && <img src={item.images[0]} alt={item.title} />}
        </div>
      </div>
    </section>
  )
}