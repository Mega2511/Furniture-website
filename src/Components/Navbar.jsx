import { useState } from 'react'

export default function Navbar({ cartCount }) {
  const [open, setOpen] = useState(false)
  const links = [
    ['Home', '#home'], ['Shop', '#categories'], ['Products', '#products'],
    ['Inspiration', '#inspiration'], ['Contact', '#contact'],
  ]

  return (
    <header>
      <nav className="wrap" aria-label="Main">
        <a href="#home" className="logo">Furniro</a>
        <ul id="menu" className={open ? 'open' : ''}>
          {links.map(([label, href]) => (
            <li key={label}><a href={href} onClick={() => setOpen(false)}>{label}</a></li>
          ))}
        </ul>
        <a href="#products" className="cart">Cart ({cartCount})</a>
        <button className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(o => !o)}>
          Menu
        </button>
      </nav>
    </header>
  )
}
