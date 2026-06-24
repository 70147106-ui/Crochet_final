import React from 'react'

function Footer({ setPage }) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <h3>MichiCrochet</h3>
          <p>Every piece is handcrafted with patience, love and warmth. Turning yarn into memories, one stitch at a time.</p>
        </div>

        <div className="footer-col">
          <h4>Shop</h4>
          <button onClick={() => setPage('shop')}>All Products</button>
          <button onClick={() => setPage('custom-order')}>Custom Orders</button>
        </div>

        <div className="footer-col">
          <h4>Info</h4>
          <button onClick={() => setPage('about')}>About Us</button>
        </div>

        <div className="footer-col">
          <h4>Connect</h4>
          <a href="mailto:hello@michicrochet.com">Email Us</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
        </div>
      </div>

      <p className="footer-bottom">© 2025 MichiCrochet • Handmade with 💗 in Pakistan</p>
    </footer>
  )
}

export default Footer
