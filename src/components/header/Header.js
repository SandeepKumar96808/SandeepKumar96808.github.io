import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { greeting } from "../../portfolio.js";
import SeoHeader from "../seoHeader/SeoHeader";

const LINKS = [
  ["/", "About"],
  ["/publications", "Publications"],
  ["/projects", "Projects"],
  ["/experience", "Experience"],
  ["/education", "Education"],
  ["/resume", "CV"],
  ["/contact", "Contact"],
];

// The saved or system theme is applied before first paint in public/index.html.
function ThemeToggle() {
  const root = document.documentElement;
  const [dark, setDark] = useState(root.dataset.theme === "dark");
  const toggle = () => {
    const next = dark ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch (e) {
      // Storage unavailable: the choice lasts until the page is reloaded.
    }
    setDark(!dark);
  };
  return (
    <button
      type="button"
      className="icon-btn"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <i className={dark ? "fas fa-sun" : "fas fa-moon"} aria-hidden="true"></i>
    </button>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="masthead site">
      <SeoHeader />
      <nav className="wrap" aria-label="Main">
        <Link to="/" className="masthead-name">
          {greeting.logo_name}
        </Link>
        <ul id="site-menu" className={`masthead-links${open ? " open" : ""}`}>
          {LINKS.map(([to, label]) => (
            <li key={to}>
              <NavLink
                to={to}
                onClick={() => setOpen(false)}
                isActive={(match, { pathname }) =>
                  to === "/"
                    ? pathname === "/" || pathname.startsWith("/home")
                    : Boolean(match)
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
        <ThemeToggle />
        <button
          type="button"
          className="icon-btn menu-toggle"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label="Menu"
        >
          <i className={open ? "fas fa-times" : "fas fa-bars"} aria-hidden="true"></i>
        </button>
      </nav>
    </header>
  );
}
