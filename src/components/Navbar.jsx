import React from 'react'

function Navbar({ page, setPage, cartCount, onCartOpen, user, onLoginClick, onLogout }) {
  const links  = ['home', 'shop', 'about', 'custom-order']
  const labels = { home: 'Home', shop: 'Shop', about: 'About', 'custom-order': 'Custom Order' }

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <button className="nav-logo" onClick={() => setPage('home')}>MichiCrochet</button>

        <div className="nav-links">
          {links.map(l => (
            <button
              key={l}
              className={`nav-link${page === l ? ' active' : ''}`}
              onClick={() => setPage(l)}
            >
              {labels[l]}
              {(l === 'custom-order' || l === 'cart') && !user && (
                <span style={{ fontSize: 10, marginLeft: 4, color: '#D95F7A' }}>🔒</span>
              )}
            </button>
          ))}
        </div>

        <div className="nav-actions">
          <button className="nav-cart" onClick={onCartOpen}>
            🛒 Cart {cartCount > 0 && `(${cartCount})`}
          </button>

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: '#555' }}>
                👋 {user.name}
              </span>
              <button
                onClick={onLogout}
                style={{
                  background: '#f5f5f5', border: '1.5px solid #ddd',
                  borderRadius: 30, padding: '7px 16px',
                  fontSize: 13, fontWeight: 600, color: '#555', cursor: 'pointer',
                }}
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={onLoginClick}
              style={{
                background: '#D95F7A', color: '#fff',
                border: 'none', borderRadius: 30,
                padding: '9px 20px', fontSize: 14,
                fontWeight: 700, cursor: 'pointer',
              }}
            >
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
