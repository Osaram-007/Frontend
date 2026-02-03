import { useState, useEffect } from "react";
import "./css/NavbarStyle.css";
import { Link, useNavigate } from "react-router";
import { ShoppingCart, Menu as MenuIcon, Search as SearchIcon, Close, ExpandMore } from "@mui/icons-material";

function MyNavbar() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Handle scroll for glass effect intensity
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const categories = [
    { id: 1, name: "Mens" },
    { id: 2, name: "Womens" },
    { id: 3, name: "Boys" },
    { id: 4, name: "Girls" },
    { id: 5, name: "Kids" },
  ];

  const cart = () => {
    navigate("/cart");
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar-container">

        {/* Left Section: Brand & Categories */}
        <div className="left">
          <Link to="/" className="navbar-brand">
            <h3>SHOPINFI</h3>
          </Link>

          <div className="dropdown">
            <button className="dropdown-btn">
              Categories <ExpandMore fontSize="small" />
            </button>

            <div className="dropdown-content">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  to={`/category/${category.id}/${category.name}`}
                  className="dropdown-item"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Center Section: Search */}
        <div className="search-wrapper">
          <SearchIcon sx={{ color: 'var(--text-secondary)' }} />
          <input
            className="search-input"
            type="search"
            placeholder="Search for products..."
            aria-label="Search"
          />
          <button className="search-btn">Search</button>
        </div>

        {/* Right Section: Icons */}
        <div className="right-icons">
          <button className="icon-btn" onClick={cart} aria-label="Cart">
            <ShoppingCart />
          </button>

          <button
            className="icon-btn"
            onClick={() => setDrawerOpen(true)}
            aria-label="Menu"
          >
            <MenuIcon />
          </button>

          {/* Drawer */}
          <div className={`drawer-right ${drawerOpen ? "open" : ""}`}>
            <div className="drawer-header">
              <h3>Menu</h3>
              <button
                className="drawer-close"
                onClick={() => setDrawerOpen(false)}
              >
                <Close />
              </button>
            </div>

            <div className="drawer-links">
              <Link to="/" onClick={() => setDrawerOpen(false)}>Home</Link>
              <Link to="/aboutus">About Us</Link>
              <Link to="/orders">Orders</Link>
              <Link to="/profile">Profile</Link>
              <Link to="/help">Help</Link>
              <Link to="/logout">Logout</Link>
            </div>
          </div>

          {drawerOpen && (
            <div
              className="drawer-overlay"
              onClick={() => setDrawerOpen(false)}
            ></div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default MyNavbar;
