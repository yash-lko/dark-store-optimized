import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import { useCart } from '../../components/context/CartContext';

const Detail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [added, setAdded] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        if (!res.ok) throw new Error('Product not found');
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  if (loading) {
    return (
      <Layout>
        <section className="product-detail-section">
          <div className="product-detail-container">
            <div className="skeleton-image" style={{ width: '100%', maxWidth: 400, height: 320, borderRadius: 8 }} />
            <div className="product-info">
              <div className="skeleton-title" style={{ height: 30, width: '70%', marginBottom: 12 }} />
              <div className="skeleton-price" style={{ height: 24, width: '30%', marginBottom: 12 }} />
              <div className="skeleton-button" style={{ height: 18, width: '100%', marginBottom: 8 }} />
              <div className="skeleton-button" style={{ height: 18, width: '80%' }} />
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  if (error || !product) {
    return (
      <Layout>
        <section className="product-detail-section">
          <div style={{ textAlign: 'center' }}>
            <p style={{ color: '#f87171', fontSize: '1.2rem' }}>⚠️ {error || 'Product not found.'}</p>
            <button className="add-to-cart-btn" onClick={() => navigate('/')} style={{ marginTop: 20 }}>
              ← Go Back
            </button>
          </div>
        </section>
      </Layout>
    );
  }

  const images = product.images?.length > 0 ? product.images : [product.thumbnail];

  return (
    <Layout>
      <section className="product-detail-section">
        <div className="product-detail-container">
          {/* Back */}
          <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>

          {/* Images */}
          <div className="product-image">
            <img src={images[selectedImage]} alt={product.title} />
            {images.length > 1 && (
              <div className="image-thumbs">
                {images.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`thumb-${i}`}
                    className={`thumb ${selectedImage === i ? 'thumb-active' : ''}`}
                    onClick={() => setSelectedImage(i)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="product-info">
            <span className="detail-badge">{product.category}</span>
            <h1>{product.title}</h1>
            <div className="detail-rating">
              {'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}
              <span> ({product.rating} / 5)</span>
            </div>
            <p className="price">${product.price}
              {product.discountPercentage > 0 && (
                <span className="discount-badge"> -{product.discountPercentage.toFixed(0)}%</span>
              )}
            </p>
            <p className="description">{product.description}</p>
            <p className="stock-info">
              {product.stock > 0
                ? <span style={{ color: '#4ade80' }}>✓ In Stock ({product.stock} left)</span>
                : <span style={{ color: '#f87171' }}>✗ Out of Stock</span>
              }
            </p>
            <button
              className={`add-to-cart-btn ${added ? 'added' : ''}`}
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              {added ? '✓ Added to Cart!' : 'Add to Cart 🛒'}
            </button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Detail;
