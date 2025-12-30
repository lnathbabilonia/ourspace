import { useState } from "react";
import "./Navbar.css";

function Navbar({ activeTab, setActiveTab }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const tabs = ["home", "music", "gallery", "letter"];

  const handleClick = (tab) => {
    setActiveTab(tab);
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      {/* Left with heart */}
      <div className="navbar-left">
        <span className="heart">❤️</span> Our 2025 Space
      </div>

      {/* Right Menu */}
      <div className={`navbar-right ${menuOpen ? "open" : ""}`}>
        {tabs.map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? "active" : ""}
            onClick={() => handleClick(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Burger */}
      <div
        className={`burger ${menuOpen ? "toggle" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
}

export default Navbar;
