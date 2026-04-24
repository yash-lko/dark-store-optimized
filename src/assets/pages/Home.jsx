import { useContext, useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import { SearchContext } from '../../components/context/SearchContext';
import { useCart } from '../../components/context/CartContext';
import { Link } from 'react-router-dom';

const CATEGORIES = ['All', 'smartphones', 'laptops', 'fragrances', 'skincare', 'groceries', 'home-decoration', 'furniture', 'tops', 'womens-dresses', 'mens-shirts', 'sunglasses', 'automotive', 'motorcycle', 'lighting'];

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [priceFilter, setPriceFilter] = useState('all');
  const [addedIds, setAddedIds] = useState({});

  const { searchTerm } = useContext(SearchContext);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('https://dummyjson.com/products?limit=60');
        if (!res.ok) throw new Error('Failed to fetch products');
        const data = await res.json();
        setProducts(data.products);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Unique categories from fetched products
  const uniqueCategories = ['All', ...new Set(products.map(p => p.category))];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesPrice =
      priceFilter === 'all' ? true :
      priceFilter === '0-50' ? product.price <= 50 :
      priceFilter === '50-100' ? product.price > 50 && product.price <= 100 :
      priceFilter === '100-200' ? product.price > 100 && product.price <= 200 :
      product.price > 200;

    return matchesSearch && matchesCategory && matchesPrice;
  });

  const handleAddToCart = (product) => {
    addToCart(product);
    setAddedIds(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => setAddedIds(prev => ({ ...prev, [product.id]: false })), 1500);
  };

  const skeletonArray = Array(12).fill(null);

  return (
    <Layout>
      <div className="container">
        {/* Sidebar */}
        <aside className="sidebar glass">
          <h3>Category</h3>
          <ul>
            {uniqueCategories.slice(0, 10).map(cat => (
              <li key={cat}>
                <label className="radio-label">
                  <input
                    type="radio"
                    name="category"
                    checked={activeCategory === cat}
                    onChange={() => setActiveCategory(cat)}
                  />
                  {cat.charAt(0).toUpperCase() + cat.slice(1).replace('-', ' ')}
                </label>
              </li>
            ))}
          </ul>

          <h3>Price Range</h3>
          <ul>
            {[
              { value: 'all', label: 'All' },
              { value: '0-50', label: '$0 – $50' },
              { value: '50-100', label: '$50 – $100' },
              { value: '100-200', label: '$100 – $200' },
              { value: '200+', label: 'Over $200' },
            ].map(opt => (
              <li key={opt.value}>
                <label className="radio-label">
                  <input
                    type="radio"
                    name="price"
                    checked={priceFilter === opt.value}
                    onChange={() => setPriceFilter(opt.value)}
                  />
                  {opt.label}
                </label>
              </li>
            ))}
          </ul>
        </aside>

        {/* Main content */}
        <main className="main-content">
          <div className="filters">
            {uniqueCategories.slice(0, 6).map(cat => (
              <button
                key={cat}
                className={activeCategory === cat ? 'filter-active' : ''}
                onClick={() => setActiveCategory(cat)}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1).replace('-', ' ')}
              </button>
            ))}
          </div>

          {error && <p style={{ color: '#f87171', textAlign: 'center' }}>{error}</p>}

          <div className="product-grid">
            {loading ? (
              skeletonArray.map((_, i) => (
                <div className="product-card skeleton-card glass" key={i}>
                  <div className="skeleton-image" />
                  <div className="skeleton-title" />
                  <div className="skeleton-price" />
                  <div className="skeleton-button" />
                </div>
              ))
            ) : filteredProducts.length === 0 ? (
              <div className="no-results">
                <p>😕 No products found{searchTerm ? ` for "${searchTerm}"` : ''}.</p>
              </div>
            ) : (
              filteredProducts.map((item) => (
                <div className="product-card glass" key={item.id}>
                  <Link to={`/detail/${item.id}`}>
                    <img src={item.thumbnail} alt={item.title} />
                  </Link>
                  <h4>{item.title}</h4>
                  <p className="card-price">${item.price}</p>
                  <button
                    className={`add-to-cart ${addedIds[item.id] ? 'added' : ''}`}
                    onClick={() => handleAddToCart(item)}
                  >
                    {addedIds[item.id] ? '✓ Added!' : 'Add to Cart 🛒'}
                  </button>
                </div>
              ))
            )}
          </div>
        </main>
      </div>
    </Layout>
  );
};

export default Home;
