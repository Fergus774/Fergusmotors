import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import LoadingBar from "./LoadingBar";
import { useCart } from "../contexts/CartContext";

const Getproducts = () => {


  // STATE MANAGEMENT
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState("");
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [visibleProducts, setVisibleProducts] = useState(9); // Show 9 products initially
  const [showScrollTop, setShowScrollTop] = useState(false);

  const img_url = "https://francishyrax.alwaysdata.net/static/images/";
  const navigate = useNavigate();
  const { addToCart, cartItems } = useCart();

  
  // FETCH PRODUCTS
  const Getproducts = async () => {
    setLoading("Loading products...");
    try {
      const response = await axios.get(
        "https://francishyrax.alwaysdata.net/api/get_product_details"
      );
      setProducts(response.data);
      setLoading("");
    } catch (err) {
      setError(err.message);
      setLoading("");
    }
  };

  useEffect(() => {
    Getproducts();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.pageYOffset > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };


  // CART HANDLERS
  const handleAddToCart = (product) => {
    addToCart(product);
    // Could add a toast notification here
  };

  const isInCart = (productId) => {
    return cartItems.some(item => item.product_id === productId);
  };

  
  // LOAD MORE HANDLER
  const handleLoadMore = () => {
    setVisibleProducts(prev => prev + 9); // Load 9 more products
  };

  // Reset visible products when search or category changes
  useEffect(() => {
    setVisibleProducts(9);
  }, [searchTerm, selectedCategory]);
  const handleOnlineSearch = () => {
    if (searchTerm.trim()) {
      const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(searchTerm.trim() + " cars")}`;
      window.open(googleSearchUrl, '_blank');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleOnlineSearch();
    }
  };

  
  // DERIVED DATA (CATEGORIES)
  const categories = useMemo(() => {
    return ["All", ...new Set(products.map(p => p.product_name.trim()))];
  }, [products]);

  
  // FILTER LOGIC (SEARCH + CATEGORY)
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {

      const matchesCategory =
        selectedCategory === "All" ||
        product.product_name.trim() === selectedCategory;

      const matchesSearch =
        product.product_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.product_description.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [products, searchTerm, selectedCategory]);

  
  // UI COMPONENTS (SEPARATION OF CONCERNS)
  


  
  
  // MAIN RENDER
  return (
    <div className="">

      {/* TITLE */}
      <h3 className="text-center mb-4">Available Cars</h3>

      {/* LOADING / ERROR */}
      {loading && <LoadingBar message={loading} />}
      {error && <p className="text-danger text-center">{error}</p>}

      {/* 1. SEARCH */}
      <div className="d-flex justify-content-center mb-4">
        <div className="online-search-container" style={{ maxWidth: "600px", width: "100%" }}>
          <div className="online-search-bar">
            <i className="fas fa-search search-icon"></i>
            <input
              type="text"
              className="online-search-input"
              placeholder="Search for cars online..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={handleKeyPress}
            />
            <button className="online-search-btn" onClick={handleOnlineSearch}>
              <i className="fas fa-search"></i>
            </button>
          </div>
        </div>
      </div>

      {/* 2. CATEGORIES */}
      <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
      {categories.map((cat, index) => (
        <button
          key={index}
          onClick={() => setSelectedCategory(cat)}
          className={`btn btn-sm ${
            selectedCategory === cat ? "btn-dark" : "btn-outline-dark"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>

      {/* 3. PRODUCTS */}
       <div className="row">
        {filteredProducts.slice(0, visibleProducts).map((product) => (
          <div className="col-md-4 mb-4" key={product.product_id}>
            <div className="card shadow h-100">

              <img
                src={img_url + product.product_photo}
                alt={product.product_name}
                className="card-img-top"
                style={{ height: "200px", objectFit: "cover" }}
              />

              <div className="card-body">
                <h5>{product.product_description}</h5>
                <p className="text-muted">{product.product_name}</p>

                <b className="text-warning">
                  Ksh. {product.product_cost}
                </b>

                <div className="d-flex gap-2 mt-3">
                  <button
                    className={`btn ${isInCart(product.product_id) ? 'btn-success' : 'btn-outline-primary'} flex-fill`}
                    onClick={() => handleAddToCart(product)}
                    disabled={isInCart(product.product_id)}
                  >
                    <i className={`fas ${isInCart(product.product_id) ? 'fa-check' : 'fa-cart-plus'} me-1`}></i>
                    {isInCart(product.product_id) ? 'In Cart' : 'Add to Cart'}
                  </button>

                  <button
                    className="btn btn-dark flex-fill"
                    onClick={() =>
                      navigate("/makepayment", { state: { product } })
                    }
                  >
                    Buy Now
                  </button>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* LOAD MORE BUTTON */}
      {filteredProducts.length > visibleProducts && (
        <div className="text-center mt-4 mb-5">
          <button
            className="btn btn-primary btn-lg load-more-btn"
            onClick={handleLoadMore}
          >
            <i className="fas fa-plus me-2"></i>
            Load More Cars
          </button>
          <p className="text-muted mt-2">
            Showing {Math.min(visibleProducts, filteredProducts.length)} of {filteredProducts.length} cars
          </p>
        </div>
      )}

      {filteredProducts.length === 0 && !loading && (
        <p className="text-center text-danger">
          No products found
        </p>
      )}

      {showScrollTop && (
        <button className="scroll-to-top" onClick={handleScrollToTop}>
          <i className="fas fa-arrow-up"></i>
        </button>
      )}

    </div>
  );
};

export default Getproducts;