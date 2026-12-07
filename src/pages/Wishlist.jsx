
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

function Wishlist() {
  const { wishlist } = useCart();

  return (
    <main className="wishlist-page">
      <div className="wishlist-header">
        <p className="section-tag">YOUR FAVOURITES</p>
        <h1>My Wishlist ❤️</h1>
        <p>All the products you love, in one place.</p>
      </div>

      {wishlist.length === 0 ? (
        <div className="empty-wishlist">
          <h2>Your wishlist is empty!</h2>
          <p>Save your favourite products by clicking the heart icon.</p>

          <Link to="/" className="add-to-cart-btn">
            Explore Products
          </Link>
        </div>
      ) : (
        <>
          <p className="wishlist-count">
            {wishlist.length} favourite products
          </p>

          <div className="product-grid">
            {wishlist.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        </>
      )}
    </main>
  );
}

export default Wishlist;
