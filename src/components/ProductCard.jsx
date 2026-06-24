import React from 'react'

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card card card-hover">
      <div className="product-img" style={{ background: product.bg }}>
        <span className="emoji-placeholder">{product.emoji}</span>
      </div>

      <div className="product-body">
        <p className="product-name">{product.name}</p>
        <p className="product-desc">{product.description}</p>

        <div className="product-footer">
          <span className="product-price">RS: {product.price.toLocaleString()}</span>
          <button
            className="add-to-cart"
            onClick={() => onAddToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
