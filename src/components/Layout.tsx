import {
  CarFront,
  GitCompareArrows,
  Heart,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { useAppStore } from "../store/useAppStore";
import { vehicles } from "../data/vehicles";

const nav = [
  ["Vehicles", "/vehicles"],
  ["Brands", "/brands"],
  ["Electric", "/electric"],
  ["Finance", "/finance"],
  ["About", "/about"],
];
export function Layout() {
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState("");
  const { theme, toggleTheme, favourites, compare } = useAppStore();
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  useEffect(() => {
    setMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);
  const matches = query.trim()
    ? vehicles
        .filter((v) =>
          `${v.brand} ${v.model} ${v.category} ${v.fuel}`
            .toLowerCase()
            .includes(query.toLowerCase()),
        )
        .slice(0, 6)
    : [];
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main" onClick={(event) => {
        event.preventDefault();
        document.getElementById("main")?.focus();
      }}>
        Skip to content
      </a>
      <header className="site-header">
        <Link className="logo" to="/">
          <span>A</span>AUTOLUX
        </Link>
        <nav className="desktop-nav">
          {nav.map(([label, path]) => (
            <NavLink key={path} to={path}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="icon-btn"
            aria-label="Search"
            onClick={() => setSearch(true)}
          >
            <Search size={19} />
          </button>
          <Link
            className="icon-btn count-btn"
            to="/compare"
            aria-label="Compare vehicles"
          >
            <GitCompareArrows size={19} />
            {compare.length > 0 && <b>{compare.length}</b>}
          </Link>
          <Link
            className="icon-btn count-btn mobile-fav"
            to="/favourites"
            aria-label="Favourites"
          >
            <Heart size={19} />
            {favourites.length > 0 && <b>{favourites.length}</b>}
          </Link>
          <button
            className="icon-btn theme-btn"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <Link className="btn btn--small desktop-cta" to="/vehicles">
            Explore vehicles
          </Link>
          <button
            className="icon-btn menu-btn"
            onClick={() => setMenu(!menu)}
            aria-label="Toggle menu"
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      {menu && (
        <div className="mobile-menu">
          {nav.map(([label, path]) => (
            <NavLink key={path} to={path}>
              {label}
            </NavLink>
          ))}
          <NavLink to="/compare">Compare ({compare.length})</NavLink>
          <NavLink to="/saved-configurations">Saved configurations</NavLink>
          <NavLink to="/ownership-cost">Ownership costs</NavLink>
          <NavLink to="/test-drive">Test drive</NavLink>
        </div>
      )}
      {search && (
        <div className="modal-backdrop" onMouseDown={() => setSearch(false)}>
          <div
            className="search-modal"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="search-input">
              <Search />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search brand, model, category…"
              />
              <button className="icon-btn" onClick={() => setSearch(false)}>
                <X />
              </button>
            </div>
            {query && (
              <div className="search-results">
                {matches.length ? (
                  matches.map((v) => (
                    <button
                      key={v.id}
                      onClick={() => {
                        setSearch(false);
                        navigate(`/vehicles/${v.slug}`);
                      }}
                    >
                      <CarFront />
                      <span>
                        <b>
                          {v.brand} {v.model}
                        </b>
                        <small>
                          {v.category} · {v.fuel}
                        </small>
                      </span>
                    </button>
                  ))
                ) : (
                  <p>No vehicles match “{query}”.</p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Link className="logo" to="/">
            <span>A</span>AUTOLUX
          </Link>
          <p>
            A premium digital showroom experience.
            <br />
            Discover. Configure. Drive your dream.
          </p>
        </div>
        <div>
          <h4>Explore</h4>
          <Link to="/vehicles">All vehicles</Link>
          <Link to="/electric">Electric</Link>
          <Link to="/brands">Brands</Link>
          <Link to="/compare">Compare</Link>
        </div>
        <div>
          <h4>Tools</h4>
          <Link to="/finance">Finance calculator</Link>
          <Link to="/ownership-cost">Ownership cost</Link>
          <Link to="/saved-configurations">Configurations</Link>
          <Link to="/test-drive">Test drive</Link>
        </div>
        <div>
          <h4>AutoLux</h4>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/about">Photo credits</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 AutoLux</span>
        <span>
          Portfolio demonstration — not affiliated with listed manufacturers.
          Prices and specifications are illustrative.
        </span>
      </div>
    </footer>
  );
}
