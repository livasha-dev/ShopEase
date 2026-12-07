
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function ProductCard({ product }) {
  const {
    addToCart,
    toggleWishlist,
    isWishlisted,
  } = useCart();

  const saved = isWishlisted(product.id);

  return (
    <div className="product-card">
      <div className="product-image-container">

        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.title}
            className="product-image"
          />
        </Link>

        <button
          className={`wishlist-button ${saved ? 'active' : ''}`}
          onClick={() => toggleWishlist(product)}
          aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
          title={saved ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {saved ? '♥' : '♡'}
        </button>

      </div>

      <div className="product-info">
        <p className="product-category">{product.category}</p>

        <Link
          to={`/product/${product.id}`}
          className="product-title-link"
        >
          <h3>{product.title}</h3>
        </Link>

        <div className="product-rating">
          ⭐ {product.rating?.rate || 'N/A'}
        </div>

        <p className="product-price">
          ${product.price.toFixed(2)}
        </p>

        <button
          className="add-to-cart-btn"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
