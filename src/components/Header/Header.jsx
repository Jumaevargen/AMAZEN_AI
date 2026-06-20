import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { navLinks } from "../../data/catalogData";
import { useCart } from "../../context/CartContext";
import {
  SearchIcon,
  HeartIcon,
  CartIcon,
  UserIcon,
  MenuIcon,
  CloseIcon,
} from "../icons";
import "./Header.scss";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { itemCount } = useCart();
  const navigate = useNavigate();

  function handleSearchSubmit(e) {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/new-in?q=${encodeURIComponent(query.trim())}`);
      setSearchOpen(false);
      setQuery("");
    }
  }

  return (
    <header className="header">
      <div className="header__bar">
        <button
          className="header__menu-btn"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>

        <Link to="/" className="header__logo" aria-label="AMAZEN home">
          <span className="header__logo-mark">A</span>
          <span className="header__logo-text">AMAZEN</span>
        </Link>

        <nav className={`header__nav ${menuOpen ? "is-open" : ""}`}>
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                "header__nav-link" +
                (link.highlight ? " header__nav-link--sale" : "") +
                (isActive ? " is-active" : "")
              }
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="header__actions">
          <button
            className="header__icon-btn"
            aria-label="Search"
            onClick={() => setSearchOpen((v) => !v)}
          >
            <SearchIcon />
          </button>
          <Link to="/wishlist" className="header__icon-btn" aria-label="Wishlist">
            <HeartIcon />
          </Link>
          <Link to="/cart" className="header__icon-btn header__cart" aria-label="Cart">
            <CartIcon />
            {itemCount > 0 && (
              <span className="header__cart-badge">{itemCount}</span>
            )}
          </Link>
          <Link to="/about" className="header__icon-btn" aria-label="Account">
            <UserIcon />
          </Link>
        </div>
      </div>

      {searchOpen && (
        <form className="header__search" onSubmit={handleSearchSubmit}>
          <SearchIcon />
          <input
            type="search"
            autoFocus
            placeholder="Search for products…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" className="header__search-close" onClick={() => setSearchOpen(false)}>
            <CloseIcon />
          </button>
        </form>
      )}
    </header>
  );
}
