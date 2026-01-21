import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/logo1.jpg";

const Navbar = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const dropdownRef = useRef(null);
  const sidebarRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Ambil data pengguna dan role dari localStorage
  const currentUser = {
    name: localStorage.getItem("name") || "Tamu",
    email: localStorage.getItem("email") || "",
    role: localStorage.getItem("role") || "",
  };

  const toggleDropdown = () => setShowDropdown(!showDropdown);
  const toggleSidebar = () => setShowSidebar(!showSidebar);

  const handleLogout = () => {
    localStorage.removeItem("name");
    localStorage.removeItem("email");
    localStorage.removeItem("role");
    navigate("/");
  };

  const handleClickOutside = (e) => {
    if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
      setShowDropdown(false);
    }
    if (
      sidebarRef.current &&
      !sidebarRef.current.contains(e.target) &&
      !e.target.closest(".menu-btn")
    ) {
      setShowSidebar(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isAllowedPath = () => {
    const staticPaths = [
      "/dashboard",
      "/deepanalyst",
      "/faq",
      "/about",
      "/deep-analysist2",
      "/validation/bpma",
      "/validation/kkks",
    ];

    const dynamicPathRegex =
      /^\/(deep-analysist|deep-analysist2|engagement-priority)\/[a-zA-Z0-9]+$/;

    return (
      staticPaths.includes(location.pathname) ||
      dynamicPathRegex.test(location.pathname)
    );
  };

  const getPageTitle = () => {
    const titles = {
      "/dashboard": "Stakeholder Analysis System",
      "/faq": "Frequently Asked Questions",
      "/about": "About Us",
      "/deepanalyst": "Deep Analyst",
      "/deep-analysist2": "Deep Analysist",
      "/validation/bpma": "Validation BPMA",
      "/validation/kkks": "My Validation",
    };

    if (/^\/deep-analysist\/[a-zA-Z0-9]+$/.test(location.pathname)) {
      return "Deep Analysist";
    }

    if (/^\/engagement-priority\/[a-zA-Z0-9]+$/.test(location.pathname)) {
      return "Engagement Priority";
    }

    if (/^\/deep-analysist2\/[a-zA-Z0-9]+$/.test(location.pathname)) {
      return "Deep Analysist 2";
    }

    return titles[location.pathname] || "Halaman";
  };

  const showBackButton =
    [
      "/deepanalyst",
      "/faq",
      "/about",
      "/deep-analysist",
      "/deep-analysist2",
      "/validation/bpma",
      "/validation/kkks",
    ].includes(location.pathname) ||
    /^\/(deep-analysist|deep-analysist2|engagement-priority)\/[a-zA-Z0-9]+$/.test(
      location.pathname
    );
  const handleBack = () => navigate(-1);

  return (
    <>
      {isAllowedPath() && (
        <header className="navbar">
          <div className="navbar-left">
            <div className="menu-back-container">
              <button className="menu-btn" onClick={toggleSidebar}>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/56/56763.png"
                  alt="menu"
                  className="menu-icon"
                />
              </button>
              {showBackButton && (
                <button className="back-btn" onClick={handleBack}>
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/93/93634.png"
                    alt="Back"
                    className="back-icon"
                  />
                </button>
              )}
            </div>

            <img src={logo} alt="Logo" className="logo" />
            <h1
              style={{
                fontWeight: "bold",
                fontSize: "24px",
                color: "#204D93",
                marginLeft: "12px",
              }}
            >
              {getPageTitle()}
            </h1>
          </div>

          <div className="navbar-right">
            <button className="icon-circle" onClick={() => navigate("/faq")}>
              <img
                src="https://cdn-icons-png.flaticon.com/512/3156/3156280.png"
                alt="Help"
              />
            </button>

            <div className="profile-dropdown" ref={dropdownRef}>
              <button className="icon-circle" onClick={toggleDropdown}>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/1077/1077063.png"
                  alt="Profile"
                />
              </button>
              {showDropdown && (
                <div className="dropdown-menu">
                  <div className="user-info">
                    <strong>{currentUser.name}</strong>
                    <small>{currentUser.email}</small>
                  </div>
                  <hr />
                  <button className="logout-btn" onClick={handleLogout}>
                    Keluar
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>
      )}

      {showSidebar && (
        <div className="sidebar-overlay" onClick={toggleSidebar}></div>
      )}

      <div
        className={`modern-sidebar ${showSidebar ? "open" : ""}`}
        ref={sidebarRef}
      >
        <div className="sidebar-header">
          <h2 className="sidebar-title">Stakeholder System</h2>
          <button className="sidebar-close-btn1" onClick={toggleSidebar}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                d="M6 6l12 12M6 18L18 6"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <nav className="sidebar-nav">
          <Link
            to="/dashboard"
            className={`sidebar-item ${
              location.pathname === "/dashboard" ? "active" : ""
            }`}
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/1946/1946436.png"
              alt="Dashboard"
            />
            <span>Main Dashboard</span>
          </Link>
          <Link
            to="/faq"
            className={`sidebar-item ${
              location.pathname === "/faq" ? "active" : ""
            }`}
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/564/564619.png"
              alt="FAQ"
            />
            <span>FAQ</span>
          </Link>

          {currentUser.role === "bpma" && (
            <Link
              to="/validation/bpma"
              className={`sidebar-item ${
                location.pathname.startsWith("/validation/bpma") ? "active" : ""
              }`}
            >
              <img
                src="https://cdn-icons-png.flaticon.com/512/1000/1000966.png"
                alt="Validation"
              />
              <span>Validation</span>
            </Link>
          )}

          {currentUser.role === "kkks" && (
            <Link
              to="/validation/kkks"
              className={`sidebar-item ${
                location.pathname.startsWith("/validation/kkks") ? "active" : ""
              }`}
            >
              <img
                src="https://cdn-icons-png.flaticon.com/512/1000/1000966.png"
                alt="Validation"
              />
              <span>Validation</span>
            </Link>
          )}

          <Link
            to="/about"
            className={`sidebar-item ${
              location.pathname === "/about" ? "active" : ""
            }`}
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/1946/1946429.png"
              alt="About"
            />
            <span>About Us</span>
          </Link>
        </nav>
      </div>
    </>
  );
};

export default Navbar;