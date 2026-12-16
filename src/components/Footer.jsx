export default function Footer() {
  const handleSubmit = e => {
    e.preventDefault()
    e.target.reset()
    alert('Thanks for subscribing!')
  }

  return (
    <footer id="contact">
      <div className="wrap">
        <div className="foot">
          <div>
            <h4>Furniro</h4>
            <p>Furniture for calm, lived-in homes.</p>
          </div>
          <div>
            <h4>Shop</h4>
            <ul>
              <li><a href="#categories">Categories</a></li>
              <li><a href="#products">Products</a></li>
              <li><a href="#inspiration">Inspiration</a></li>
            </ul>
          </div>
          <div>
            <h4>Help</h4>
            <ul>
              <li><a href="#">Shipping</a></li>
              <li><a href="#">Returns</a></li>
              <li><a href="#">Contact us</a></li>
            </ul>
          </div>
          <div>
            <h4>Get updates</h4>
            <form onSubmit={handleSubmit}>
              <input type="email" required placeholder="Your email" aria-label="Email address" />
              <button className="btn" type="submit">Join</button>
            </form>
          </div>
        </div>
        <p className="copy">© 2026 Furniro. All rights reserved.</p>
      </div>
    </footer>
  )
}


