// import { useState, useEffect } from 'react'
// import axios from 'axios'
// import './App.css'
// import ProductList from './components/ProductList';
// import CircularLoader from './components/CircularLoader';

// function App() {
//   const [products, setProducts] = useState([]);
//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("All");
//   const [sort, setSort] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const fetchProducts = async() => {
//     try{
//       setLoading(true);
//       const response = await axios.get("https://fakestoreapi.com/products");
//       setProducts(response.data);
//       setError("");
//     }catch(err){
//       setError("Something went wrong while fetching products...")
//     }finally{
//       setLoading(false);
//     }
//   }

//   useEffect(()=>{
//     fetchProducts();
//   },[]);

//   console.log(products);

//   return (
//     <>
//     {
//       loading ? <CircularLoader/> : <ProductList products={products}/>
//     }
//     </>
//   )
// }

// export default App

// ------------------------------------------------------------------------------------------------

import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

// Components
import ProductList from "./components/ProductList";
import CircularLoader from "./components/CircularLoader";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Cart from "./components/Cart";

// Context
import { useCart } from "./context/CartContext";

// Toast Notifications
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  // Product states
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search, sort and category states
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [category, setCategory] = useState("All");

  // Cart page visibility
  const [showCart, setShowCart] = useState(false);

  // Fetch products from Context API
  const { cartItems } = useCart();

  // Fetch products from Fake Store API
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get("https://fakestoreapi.com/products");
      setProducts(response.data);
      setError("");
    } catch (err) {
      setError("Something went wrong while fetching products...");
    } finally {
      setLoading(false);
    }
  };

  // Fetch API when component loads
  useEffect(() => {
    fetchProducts();
  }, []);

  // Search and category filtering
  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory = category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  // Sort products by price
  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <>
      {/* Navbar */}
      <Navbar onCartClick={() => setShowCart((prev) => !prev)} />

      <div style={{ width: "96%", margin: "auto" }}>
        {showCart ? (
          // Cart Page
          <Cart onContinueShopping={() => setShowCart(false)} />
        ) : (
          // Product Listing Page
          <>
            {/* Search and Sort */}
            <section className="filters">
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="">Sort By</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
              </select>
            </section>

            {/* Category Filters */}
            <section className="category-filters">
              <button onClick={() => setCategory("All")} className={category === "All" ? "active" : ""}>All</button>
              <button onClick={() => setCategory("men's clothing")} className={category === "men's clothing" ? "active" : ""}>Men</button>
              <button onClick={() => setCategory("women's clothing")} className={category === "women's clothing" ? "active" : ""}>Women</button>
              <button onClick={() => setCategory("electronics")} className={category === "electronics" ? "active" : ""}>Electronics</button>
              <button onClick={() => setCategory("jewelery")} className={category === "jewelery" ? "active" : ""}>Jewellery</button>
            </section>

            {/* Products */}
            {loading ? (<CircularLoader />) : error ? (<h2 className="message">{error}</h2>) : (<ProductList products={filteredProducts} />)}
          </>
        )}
      </div>

      {/* Footer */}
      <Footer />

      {/* Toast Container */}
      <ToastContainer position="top-right" autoClose={2000} theme="colored" />
    </>
  );
}

export default App;
