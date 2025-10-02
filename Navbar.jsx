 import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { setCart } from "./RTK/Slices/cartSlice";
import { loadCart } from "./RTK/Slices/cartSlice";

// ضع هنا رابط صورة اللوجو الخاص بك
const LOGO_URL = "https://cdn-icons-png.flaticon.com/512/2331/2331966.png";

export default function Navbar() { 
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart) || [];
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // إضافة اللوجو ك favicon
  useEffect(() => {
    let favicon = document.querySelector("link[rel='icon']");
    if (!favicon) {
      favicon = document.createElement("link");
      favicon.rel = "icon";
      document.head.appendChild(favicon);
    }
    favicon.href = LOGO_URL;
  }, []);

  useEffect(() => {
    const loadUserCart = () => {
      const storedUser = JSON.parse(localStorage.getItem("user"));
      setUser(storedUser);

      if (storedUser) {
        const savedCart = loadCart(storedUser.email);
        dispatch(setCart(savedCart));
      } else {
        const guestCart = loadCart('guest');
        dispatch(setCart(guestCart));
      }
    };

    const savedDarkMode = localStorage.getItem("darkMode") === "true";
    setDarkMode(savedDarkMode);

    // تطبيق الوضع المظلم على body
    if (savedDarkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }

    loadUserCart();
    window.addEventListener("storage", loadUserCart);
    return () => window.removeEventListener("storage", loadUserCart);
  }, [dispatch]);

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem("darkMode", newDarkMode);

    if (newDarkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = () => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      localStorage.setItem("cart_guest", JSON.stringify([]));
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      dispatch(setCart([]));
    }
    setUser(null);
    navigate("/log");
    setIsMenuOpen(false);
  };

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar navbar-expand-lg sticky-top shadow-sm" 
         style={{ 
           background: darkMode ? "#222" : "#fff",
           color: darkMode ? "#fafafa" : "#222",
           borderRadius: "0 0 15px 15px",
           fontFamily: "Cairo, Arial, sans-serif",
           zIndex: 1000
         }}>
      <div className="container-fluid">
        {/* Brand Logo */}
        <div className="d-flex align-items-center">
          <Link to="/" className="navbar-brand d-flex align-items-center text-decoration-none" 
                style={{ color: darkMode ? "#ffe082" : "#222" }}>
            <img src={LOGO_URL} alt="MarketOne Logo" 
                 className="me-2 rounded shadow" 
                 style={{ 
                   height: "40px", 
                   width: "40px", 
                   objectFit: "cover" 
                 }} />
            <span className="fw-bold fs-5 ms-1">OneProdEx</span>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="navbar-toggler border-0"
          type="button"
          onClick={toggleMenu}
          aria-controls="navbarNav"
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation"
          style={{
            background: darkMode ? "#333" : "#f8f9fa",
            padding: "8px 12px",
            borderRadius: "8px"
          }}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Content */}
        <div className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`} id="navbarNav">
          <div className="navbar-nav align-items-lg-center ms-lg-auto me-lg-3">
            {/* Navigation Links */}
            <div className="d-flex flex-column flex-lg-row gap-2 gap-lg-3 my-2 my-lg-0">
              <Link to="/" className="nav-link text-decoration-none px-3 py-2 rounded" 
                    style={{ 
                      color: darkMode ? "#fafafa" : "#222",
                      fontWeight: "500",
                      background: 'transparent',
                      transition: "background 0.2s"
                    }}
                    onMouseEnter={(e) => e.target.style.background = darkMode ? "#333" : "#f5f5f5"}
                    onMouseLeave={(e) => e.target.style.background = 'transparent'}
                    onClick={handleNavClick}>
                Home
              </Link>
              <Link to="/shop" className="nav-link text-decoration-none px-3 py-2 rounded"
                    style={{ 
                      color: darkMode ? "#fafafa" : "#222",
                      fontWeight: "500",
                      background: 'transparent',
                      transition: "background 0.2s"
                    }}
                    onMouseEnter={(e) => e.target.style.background = darkMode ? "#333" : "#f5f5f5"}
                    onMouseLeave={(e) => e.target.style.background = 'transparent'}
                    onClick={handleNavClick}>
                Shop
              </Link>
              <Link to="/cart" className="nav-link text-decoration-none px-3 py-2 rounded position-relative"
                    style={{ 
                      color: darkMode ? "#fafafa" : "#222",
                      fontWeight: "500",
                      background: 'transparent',
                      transition: "background 0.2s"
                    }}
                    onMouseEnter={(e) => e.target.style.background = darkMode ? "#333" : "#f5f5f5"}
                    onMouseLeave={(e) => e.target.style.background = 'transparent'}
                    onClick={handleNavClick}>
                Cart 
                {cart.length > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                        style={{ fontSize: "0.7rem" }}>
                    {cart.length}
                  </span>
                )}
              </Link>
              <Link to="/about" className="nav-link text-decoration-none px-3 py-2 rounded"
                    style={{ 
                      color: darkMode ? "#fafafa" : "#222",
                      fontWeight: "500",
                      background: 'transparent',
                      transition: "background 0.2s"
                    }}
                    onMouseEnter={(e) => e.target.style.background = darkMode ? "#333" : "#f5f5f5"}
                    onMouseLeave={(e) => e.target.style.background = 'transparent'}
                    onClick={handleNavClick}>
                About
              </Link>
            </div>

            {/* Controls Section */}
            <div className="d-flex flex-column flex-lg-row align-items-start align-items-lg-center gap-2 gap-lg-3 mt-2 mt-lg-0 pt-2 pt-lg-0 border-top border-lg-0">
              {/* Dark Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                className="btn d-flex align-items-center gap-2 border-0"
                title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                style={{
                  background: darkMode ? "#333" : "#f8f9fa",
                  color: darkMode ? "#ffe082" : "#333",
                  fontWeight: "600",
                  padding: "8px 16px",
                  borderRadius: "8px",
                  transition: "all 0.3s"
                }}
              >
                <span>{darkMode ? "☀️" : "🌙"}</span>
                <span className="d-none d-sm-inline">{darkMode ? "Light" : "Dark"}</span>
              </button>

              {/* User Section */}
              {!user ? (
                <div className="d-flex flex-column flex-sm-row gap-2">
                  <Link to="/log" className="btn text-decoration-none"
                        style={{ 
                          background: darkMode ? "#444" : "#f8f9fa",
                          color: darkMode ? "#fafafa" : "#222",
                          fontWeight: "600",
                          padding: "8px 16px",
                          borderRadius: "8px",
                          border: "1px solid transparent",
                          transition: "all 0.3s"
                        }}
                        onClick={handleNavClick}>
                    Login
                  </Link>
                  <Link to="/reg" className="btn text-decoration-none"
                        style={{ 
                          background: darkMode ? "#444" : "#f8f9fa",
                          color: darkMode ? "#fafafa" : "#222",
                          fontWeight: "600",
                          padding: "8px 16px",
                          borderRadius: "8px",
                          border: "1px solid transparent",
                          transition: "all 0.3s"
                        }}
                        onClick={handleNavClick}>
                    Register
                  </Link>
                </div>
              ) : (
                <div className="d-flex flex-column flex-sm-row align-items-start align-items-lg-center gap-2">
                  <span className="text-nowrap px-2"
                        style={{ 
                          color: darkMode ? "#fafafa" : "#222",
                          fontSize: "0.9rem"
                        }}>
                    Welcome, <span style={{ color: "#009688", fontWeight: "700" }}>{user.name || user.email}</span>
                  </span>
                  <button
                    onClick={handleLogout}
                    className="btn text-nowrap"
                    style={{
                      background: "#e91e63",
                      color: "#fff",
                      fontWeight: "600",
                      padding: "8px 16px",
                      borderRadius: "8px",
                      border: "none",
                      transition: "all 0.3s"
                    }}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Custom Styles for Mobile */}
      <style>
        {`
          @media (max-width: 991.98px) {
            .navbar-collapse {
              background: ${darkMode ? '#222' : '#fff'};
              border-radius: 0 0 15px 15px;
              padding: 1rem;
              margin-top: 1rem;
              box-shadow: 0 4px 12px rgba(0,0,0,0.1);
            }
            .navbar-nav {
              gap: 0.5rem;
            }
          }
          
          .nav-link:hover {
            background: ${darkMode ? '#333' : '#f5f5f5'} !important;
          }
          
          .btn:hover {
            transform: translateY(-1px);
            box-shadow: 0 2px 8px rgba(0,0,0,0.15);
          }
        `}
      </style>
    </nav>
  );
}