
import { useEffect, useState } from 'react';
import ProductCard from './ProductCard';

function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchFeaturedProducts() {
      try {
        const response = await fetch(
          'https://fakestoreapi.com/products?limit=5&sort=desc'
        );

        if (!response.ok) {
          throw new Error('Unable to fetch featured products');
        }

        const data = await response.json();
        setProducts(data);
      } catch (err) {
        console.error(err);
        setError('Unable to load featured products.');
      } finally {
        setLoading(false);
      }
    }

    fetchFeaturedProducts();
  }, []);

  return (
    <section className="featured-section">
      <div className="section-heading">
        <div>
          <p className="section-tag">HANDPICKED FOR YOU</p>
          <h2>Featured Products</h2>
        </div>
        <p>Discover our latest picks.</p>
      </div>

      {loading && <p className="message">Loading featured products...</p>}

      {error && <p className="message error-message">{error}</p>}

      {!loading && !error && (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

export default FeaturedProducts;
