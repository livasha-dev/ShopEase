
import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import FeaturedProducts from '../components/FeaturedProducts';
import useFetch from '../hooks/useFetch';

const API_URL = 'https://fakestoreapi.com';
const PRODUCTS_PER_PAGE = 6;

function Home() {
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('default');
  const [currentPage, setCurrentPage] = useState(1);

  const {
    data: categories,
    loading: categoriesLoading
  } = useFetch(`${API_URL}/products/categories`);

  const productUrl =
    category === 'all'
      ? `${API_URL}/products`
      : `${API_URL}/products/category/${encodeURIComponent(category)}`;

  const {
    data: products,
    loading,
    error
  } = useFetch(productUrl);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [category, search, sort]);

  // Search products
  const filteredProducts = (products || []).filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sort === 'low') return a.price - b.price;
    if (sort === 'high') return b.price - a.price;
    return 0;
  });

  // Pagination calculations
  const totalPages = Math.ceil(
    sortedProducts.length / PRODUCTS_PER_PAGE
  );

  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;

  const currentProducts = sortedProducts.slice(
    startIndex,
    startIndex + PRODUCTS_PER_PAGE
  );

  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">WELCOME TO SHOPEASE</p>

          <h1>
            Find Your
            <br />
            Perfect Style
          </h1>

          <p className="hero-description">
            Discover amazing products at great prices.
            Explore our collection and find something you love.
          </p>

          <a href="#products" className="hero-button">
            Shop Now
          </a>
        </div>
      </section>

      {/* Featured Products */}
      <FeaturedProducts />

      {/* Explore Products */}
      <section className="products-section" id="products">

        <div className="collection-header">
          <div>
            <span className="collection-label">
              OUR COLLECTION
            </span>

            <h2>Explore Products</h2>

            <p>
              Find your favourites from our exclusive collection.
            </p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="product-toolbar">

          <div className="search-box">
            <span>⌕</span>

            <input
              type="text"
              placeholder="Search for products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="filter-controls">

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="all">All Categories</option>

              {(categories || []).map((item) => (
                <option key={item} value={item}>
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </option>
              ))}
            </select>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="default">Sort: Default</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>

          </div>
        </div>

        {/* Product Count */}
        {!loading && !error && (
          <div className="collection-info">
            <span>Products</span>
            <span>{sortedProducts.length} items found</span>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <p className="message">Loading products...</p>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="message error-message">
            <p>
              {error.message || 'Unable to load products. Please try again.'}
            </p>

            <button onClick={() => window.location.reload()}>
              Try Again
            </button>
          </div>
        )}

        {/* Products Grid */}
        {!loading && !error && (
          sortedProducts.length > 0 ? (
            <>
              <div className="product-grid">
                {currentProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                  />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="pagination">

                  <button
                    onClick={() =>
                      setCurrentPage((page) => page - 1)
                    }
                    disabled={currentPage === 1}
                  >
                    Previous
                  </button>

                  {Array.from(
                    { length: totalPages },
                    (_, index) => index + 1
                  ).map((page) => (
                    <button
                      key={page}
                      className={
                        currentPage === page ? 'active-page' : ''
                      }
                      onClick={() => setCurrentPage(page)}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    onClick={() =>
                      setCurrentPage((page) => page + 1)
                    }
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </button>

                </div>
              )}

              <p className="pagination-info">
                Page {currentPage} of {totalPages}
              </p>
            </>
          ) : (
            <p className="message">
              No products found. Try another search.
            </p>
          )
        )}

      </section>
    </main>
  );
}

export default Home;
