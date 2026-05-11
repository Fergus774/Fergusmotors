import React, { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../contexts/CartContext';

const Mpesapayment = () => {
  const location = useLocation();
  const product = location.state?.product;
  const cartItems = location.state?.cartItems;
  const totalAmount = location.state?.totalAmount;
  const isCartCheckout = location.state?.isCartCheckout;

  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const { clearCart } = useCart();

  const img_url = 'https://francishyrax.alwaysdata.net/static/images/';

  // Determine payment details based on single product or cart
  const paymentAmount = totalAmount || (product ? product.product_cost : 0);
  const paymentItems = cartItems || (product ? [product] : []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('Processing your payment...');

    if (paymentItems.length === 0) {
      setError('No items selected for payment.');
      setMessage('');
      return;
    }

    try {
      const formData = new FormData();
      formData.append('phone', phone);
      formData.append('amount', paymentAmount);

      // Add cart items info if it's a cart checkout
      if (isCartCheckout) {
        formData.append('cart_items', JSON.stringify(cartItems));
        formData.append('is_cart_checkout', 'true');
      }

      const response = await axios.post(
        'https://francishyrax.alwaysdata.net/api/mpesa_payment',
        formData
      );

      setMessage(response.data.message || 'Payment request sent. Please complete the MPESA prompt.');

      // Clear cart on successful payment initiation
      if (isCartCheckout) {
        clearCart();
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Payment request failed.');
      setMessage('');
    }
  };

  if (paymentItems.length === 0) {
    return (
      <section className="auth-page py-5">
        <div className="auth-card shadow-sm mx-auto text-center">
          <h2 className="mb-3">Payment Details Missing</h2>
          <p className="text-muted mb-4">
            Please return to the product listing and select a car before making a payment.
          </p>
          <Link to="/" className="btn btn-primary">
            Back to Listings
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="payment-page py-5">
      <div className="auth-card shadow-sm mx-auto p-4">
        <h2 className="mb-3">Lipa na MPESA</h2>

        {isCartCheckout ? (
          // Cart Checkout Display
          <div className="row g-4">
            <div className="col-md-5">
              <div className="cart-items-preview">
                <h5 className="mb-3">Cart Items ({paymentItems.length})</h5>
                <div className="cart-items-list" style={{ maxHeight: '300px', overflowY: 'auto' }}>
                  {paymentItems.map((item, index) => (
                    <div key={item.product_id} className="d-flex align-items-center mb-2 pb-2 border-bottom">
                      <img
                        src={img_url + item.product_photo}
                        alt={item.product_name}
                        className="img-thumbnail me-2"
                        style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                      />
                      <div className="flex-grow-1">
                        <small className="d-block fw-bold">{item.product_name}</small>
                        <small className="text-muted">Qty: {item.quantity}</small>
                      </div>
                      <small className="text-warning fw-bold">
                        Ksh. {(item.product_cost * item.quantity).toLocaleString()}
                      </small>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="col-md-7">
              <h4>Order Summary</h4>
              <div className="mb-3">
                <div className="d-flex justify-content-between">
                  <span>Total Items:</span>
                  <span>{paymentItems.reduce((sum, item) => sum + item.quantity, 0)}</span>
                </div>
                <div className="d-flex justify-content-between">
                  <span>Shipping:</span>
                  <span className="text-success">Free</span>
                </div>
                <hr />
                <div className="d-flex justify-content-between">
                  <strong>Total Amount:</strong>
                  <strong className="text-warning h5">Ksh. {paymentAmount.toLocaleString()}</strong>
                </div>
              </div>

              {message && <div className="alert alert-success">{message}</div>}
              {error && <div className="alert alert-danger">{error}</div>}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Phone Number</label>
                  <input
                    type="tel"
                    className="form-control"
                    placeholder="Enter phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-dark w-100">
                  Pay Ksh. {paymentAmount.toLocaleString()}
                </button>
              </form>
            </div>
          </div>
        ) : (
          // Single Product Display
          <div className="row g-4">
            <div className="col-md-5">
              <img
                src={img_url + product.product_photo}
                alt={product.product_name}
                className="img-fluid rounded"
              />
            </div>
            <div className="col-md-7">
              <h3>{product.product_name}</h3>
              <p>{product.product_description}</p>
              <p className="h5 text-warning">Ksh. {product.product_cost}</p>

              {message && <div className="alert alert-success">{message}</div>}
              {error && <div className="alert alert-danger">{error}</div>}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Phone Number</label>
                  <input
                    type="tel"
                    className="form-control"
                    placeholder="Enter phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-dark w-100">
                  Make Payment
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Mpesapayment;
