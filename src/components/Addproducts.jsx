import axios from 'axios';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import LoadingBar from './LoadingBar';

const Addproducts = () => {
  const [product_name, setProductName] = useState('');
  const [product_description, setProductDescription] = useState('');
  const [product_cost, setProductCost] = useState('');
  const [product_photo, setProductPhoto] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('product_name', product_name);
      formData.append('product_description', product_description);
      formData.append('product_cost', product_cost);
      if (product_photo) {
        formData.append('product_photo', product_photo);
      }

      const response = await axios.post(
        'https://francishyrax.alwaysdata.net/api/add_product',
        formData
      );

      setSuccess(response.data.success || 'Product added successfully.');
      setProductName('');
      setProductDescription('');
      setProductCost('');
      setProductPhoto(null);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to add product.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-page py-5">
      <div className="auth-card shadow-sm mx-auto">
        <h2 className="mb-3">Add a New Car</h2>
        <p className="text-muted mb-4">
          Share your car details and let buyers discover your listing.
        </p>

        {loading && <LoadingBar message="Uploading product..." />}
        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Car model or title"
              value={product_name}
              onChange={(e) => setProductName(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <textarea
              className="form-control"
              rows="4"
              placeholder="Description"
              value={product_description}
              onChange={(e) => setProductDescription(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="number"
              className="form-control"
              placeholder="Price (Ksh)"
              value={product_cost}
              onChange={(e) => setProductCost(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <input
              type="file"
              className="form-control"
              accept="image/*"
              onChange={(e) => setProductPhoto(e.target.files[0])}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Add Car
          </button>
        </form>

        <div className="text-center mt-4">
          <Link to="/" className="btn btn-outline-secondary">
            Back to Listings
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Addproducts;
