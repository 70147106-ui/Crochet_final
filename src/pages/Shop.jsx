import React, { useState } from 'react'
import ProductCard from '../components/ProductCard.jsx'
import PRODUCTS from '../data/products.js'

function Shop({ onAddToCart }) {
  const [filter, setFilter] = useState('all')

  const categories = ['all', 'hats', 'bags', 'sweaters']
  const visible = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter)

  return (
    <div className="shop-page">
      <div className="container">

        <div className="shop-header">
          <h1 className="section-title">Our Handcrafted Goodies</h1>
          <p className="section-sub">Each piece made with patience, love & yarn 🧶</p>

          <div className="filter-bar">
            {categories.map(c => (
              <button
                key={c}
                className={`filter-btn${filter === c ? ' active' : ''}`}
                onClick={() => setFilter(c)}
              >
                {c.charAt(0).toUpperCase() + c.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="empty-state">
            <span className="icon">🔍</span>
            <h3>No products found</h3>
            <p>Try a different category</p>
          </div>
        ) : (
          <div className="products-grid">
            {visible.map(p => <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />)}
          </div>
        )}

      </div>
    </div>
  )
}

export default Shop
