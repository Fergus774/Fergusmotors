import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, getTotalPrice, getTotalItems } = useCart();
  const navigate = useNavigate();
  const img_url = "https://francishyrax.alwaysdata.net/static/images/";

  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    // Navigate to payment with cart items
    navigate('/makepayment', {
      state: {
        cartItems: cartItems,
        totalAmount: getTotalPrice(),
        isCartCheckout: true
      }
    });
  };

  const handleQuantityChange = (productId, newQuantity) => {
    const quantity = parseInt(newQuantity);
    if (isNaN(quantity) || quantity < 0) return;
    updateQuantity(productId, quantity);
  };

  if (cartItems.length === 0) {
    return (
      <section className="auth-page py-5">
        <div className="auth-card shadow-sm mx-auto text-center" style={{ maxWidth: '600px' }}>
          <i className="fas fa-shopping-cart fa-3x text-muted mb-3"></i>
          <h2 className="mb-3">Your Cart is Empty</h2>
          <p className="text-muted mb-4">
            Add some cars to your cart to get started with your purchase.
          </p>
          <Link to="/" className="btn btn-primary">
            Browse Cars
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="py-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-8">
            <div className="card shadow">
              <div className="card-header bg-dark text-white">
                <h4 className="mb-0">
                  <i className="fas fa-shopping-cart me-2"></i>
                  Shopping Cart ({getTotalItems()} items)
                </h4>
              </div>
              <div className="card-body">
                {cartItems.map((item) => (
                  <div key={item.product_id} className="row mb-4 pb-3 border-bottom">
                    <div className="col-md-3">
                      <img
                        src={img_url + item.product_photo}
                        alt={item.product_name}
                        className="img-fluid rounded"
                        style={{ height: '120px', objectFit: 'cover', width: '100%' }}
                      />
                    </div>
                    <div className="col-md-6">
                      <h5 className="mb-1">{item.product_description}</h5>
                      <p className="text-muted mb-2">{item.product_name}</p>
                      <div className="d-flex align-items-center">
                        <span className="text-warning fw-bold me-3">
                          Ksh. {item.product_cost.toLocaleString()}
                        </span>
                        <small className="text-muted">per unit</small>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="d-flex flex-column align-items-end">
                        <div className="input-group mb-2" style={{ width: '120px' }}>
                          <button
                            className="btn btn-outline-secondary btn-sm"
                            type="button"
                            onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
                          >
                            -
                          </button>
                          <input
                            type="number"
                            className="form-control text-center"
                            value={item.quantity}
                            onChange={(e) => handleQuantityChange(item.product_id, e.target.value)}
                            min="1"
                          />
                          <button
                            className="btn btn-outline-secondary btn-sm"
                            type="button"
                            onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                          >
                            +
                          </button>
                        </div>
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => removeFromCart(item.product_id)}
                        >
                          <i className="fas fa-trash me-1"></i>
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="d-flex justify-content-between align-items-center">
                  <button
                    className="btn btn-outline-secondary"
                    onClick={clearCart}
                  >
                    <i className="fas fa-trash me-1"></i>
                    Clear Cart
                  </button>
                  <Link to="/" className="btn btn-outline-primary">
                    <i className="fas fa-arrow-left me-1"></i>
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card shadow">
              <div className="card-header bg-dark text-white">
                <h5 className="mb-0">Order Summary</h5>
              </div>
              <div className="card-body">
                <div className="d-flex justify-content-between mb-2">
                  <span>Items ({getTotalItems()}):</span>
                  <span>Ksh. {getTotalPrice().toLocaleString()}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Shipping:</span>
                  <span className="text-success">Free</span>
                </div>
                <hr />
                <div className="d-flex justify-content-between mb-3">
                  <strong>Total:</strong>
                  <strong className="text-warning">Ksh. {getTotalPrice().toLocaleString()}</strong>
                </div>

                <button
                  className="btn btn-success w-100 mb-2"
                  onClick={handleCheckout}
                >
                  <i className="fas fa-credit-card me-1"></i>
                  Proceed to Checkout
                </button>

                <small className="text-muted d-block text-center">
                  Secure payment powered by MPESA
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cart;