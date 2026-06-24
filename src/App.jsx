import React, { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Shop from './pages/Shop.jsx'
import About from './pages/About.jsx'
import CustomOrder from './pages/CustomOrder.jsx'
import Login from './pages/Login.jsx'

function App() {
  const [page, setPage]         = useState('home')
  const [cart, setCart]         = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast]       = useState({ msg: '', show: false })
  const [user, setUser]         = useState(null)
  const [showLogin, setShowLogin] = useState(true)

  function showToast(msg) {
    setToast({ msg, show: true })
    setTimeout(() => setToast(t => ({ ...t, show: false })), 2600)
  }

  // Guard: if guest tries to add to cart or open custom-order, prompt login
  function onAddToCart(product) {
    if (!user) {
      showToast('Please login to add items to cart 🔒')
      setShowLogin(true)
      return
    }
    setCart(prev => [...prev, product])
    showToast(`${product.name} added to cart! 🛒`)
  }

  function onCartOpen() {
    if (!user) {
      showToast('Please login to view your cart 🔒')
      setShowLogin(true)
      return
    }
    setCartOpen(true)
  }

  function handleSetPage(p) {
    if (p === 'custom-order' && !user) {
      showToast('Please login to place a custom order 🔒')
      setShowLogin(true)
      return
    }
    setPage(p)
  }

  function handleLogin(userData) {
    setUser(userData)
    setShowLogin(false)
    showToast(`Welcome, ${userData.name}! 🎉`)
  }

  function handleLogout() {
    setUser(null)
    setCart([])
    setPage('home')
    showToast('Logged out. See you soon! 👋')
  }

  if (showLogin) {
    return <Login onLogin={handleLogin} />
  }

  return (
    <>
      <Navbar
        page={page}
        setPage={handleSetPage}
        cartCount={cart.length}
        onCartOpen={onCartOpen}
        user={user}
        onLoginClick={() => setShowLogin(true)}
        onLogout={handleLogout}
      />

      {/* Cart Modal */}
      {cartOpen && (
        <div
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
            zIndex: 10000, display: 'flex', justifyContent: 'flex-end',
          }}
          onClick={() => setCartOpen(false)}
        >
          <div
            style={{
              width: 340, background: '#fff', height: '100%',
              padding: '24px', overflowY: 'auto', display: 'flex',
              flexDirection: 'column', gap: 16,
            }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ margin: 0, fontSize: 22 }}>🛒 Your Cart</h2>
              <button
                onClick={() => setCartOpen(false)}
                style={{ background: 'none', border: 'none', fontSize: 22, cursor: 'pointer' }}
              >✕</button>
            </div>

            {cart.length === 0 ? (
              <p style={{ color: '#888', textAlign: 'center', marginTop: 40 }}>Your cart is empty!</p>
            ) : (
              <>
                {cart.map((item, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    borderBottom: '1px solid #eee', paddingBottom: 12,
                  }}>
                    <span style={{ fontSize: 32 }}>{item.emoji}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600 }}>{item.name}</div>
                      <div style={{ color: '#c77dbe', fontWeight: 700 }}>Rs. {item.price}</div>
                    </div>
                    <button
                      onClick={() => setCart(prev => prev.filter((_, idx) => idx !== i))}
                      style={{ background: 'none', border: 'none', color: '#e55', cursor: 'pointer', fontSize: 18 }}
                    >🗑</button>
                  </div>
                ))}

                <div style={{ marginTop: 'auto', borderTop: '2px solid #eee', paddingTop: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 18 }}>
                    <span>Total</span>
                    <span style={{ color: '#c77dbe' }}>Rs. {cart.reduce((s, i) => s + i.price, 0)}</span>
                  </div>
                  <button
                    style={{
                      width: '100%', marginTop: 16, padding: '12px 0',
                      background: '#c77dbe', color: '#fff', border: 'none',
                      borderRadius: 24, fontWeight: 700, fontSize: 16, cursor: 'pointer',
                    }}
                    onClick={() => { alert('Order placed! Thank you 🎉'); setCart([]); setCartOpen(false); }}
                  >
                    Place Order
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <main>
        {page === 'home'         && <Home setPage={handleSetPage} onAddToCart={onAddToCart} showToast={showToast} />}
        {page === 'shop'         && <Shop onAddToCart={onAddToCart} />}
        {page === 'about'        && <About setPage={handleSetPage} />}
        {page === 'custom-order' && <CustomOrder showToast={showToast} />}
      </main>

      <Footer setPage={handleSetPage} />

      {/* Toast */}
      <div style={{
        position: 'fixed', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
        background: '#1A1A1A', color: '#fff', padding: '12px 24px', borderRadius: 40,
        fontSize: 14, fontWeight: 600, zIndex: 9999,
        opacity: toast.show ? 1 : 0, transition: 'opacity 0.3s', pointerEvents: 'none',
      }}>
        {toast.msg}
      </div>
    </>
  )
}

export default App
