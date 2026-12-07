
import { Link, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import useFetch from '../hooks/useFetch';

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const {
    data: product,
    loading,
    error
  } = useFetch(`https://fakestoreapi.com/products/${id}`);

  if (loading) {
    return <div className="message">Loading product...</div>;
  }

  if (error || !product) {
    return (
      <div className="message">
        <h2>Product not found!</h2>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  return (
    <main className="product-details-page">
      <div className="product-details">
        <img src={product.image} alt={product.title} />

        <div className="product-info">
          <p className="product-category">{product.category}</p>

          <h1>{product.title}</h1>

          <p className="product-rating">
            ⭐ {product.rating?.rate || 'N/A'} / 5
          </p>

          <h2>${product.price.toFixed(2)}</h2>

          <p>{product.description}</p>

          <button
            className="add-to-cart-btn"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>

          <Link to="/" className="shop-button">
            Continue Shopping
          </Link>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
