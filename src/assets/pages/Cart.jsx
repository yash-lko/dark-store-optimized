import Layout from '../../components/Layout';
import { useCart } from '../../components/context/CartContext';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cartItems, removeFromCart, increaseQty, decreaseQty, totalPrice } = useCart();

  if (cartItems.length === 0) {
    return (
      <Layout>
        <div className="cart-container">
          <div className="cart-empty">
            <span style={{ fontSize: '4rem' }}>🛒</span>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added anything yet.</p>
            <Link to="/" className="continue-shopping-btn">Browse Products</Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="cart-container">
        <h2>Your Cart <span className="cart-count">({cartItems.length} {cartItems.length === 1 ? 'item' : 'items'})</span></h2>

        <div className="cart-layout">
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item glass">
                <Link to={`/detail/${item.id}`}>
                  <img src={item.thumbnail} alt={item.title} />
                </Link>
                <div className="item-details">
                  <h4>{item.title}</h4>
                  <p className="item-category">{item.category}</p>
                  <p className="item-price">${item.price.toFixed(2)}</p>
                </div>
                <div className="item-actions">
                  <div className="quantity-controls">
                    <button className="quantity-btn" onClick={() => decreaseQty(item.id)}>−</button>
                    <span className="quantity">{item.quantity}</span>
                    <button className="quantity-btn" onClick={() => increaseQty(item.id)}>+</button>
                  </div>
                  <p className="item-subtotal">${(item.price * item.quantity).toFixed(2)}</p>
                  <button className="remove-btn" onClick={() => removeFromCart(item.id)} title="Remove">🗑️</button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary glass">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span style={{ color: '#4ade80' }}>Free</span>
            </div>
            <div className="summary-row summary-total">
              <span>Total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <button className="checkout-btn">Proceed to Checkout</button>
            <Link to="/" className="continue-shopping">← Continue Shopping</Link>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Cart;
