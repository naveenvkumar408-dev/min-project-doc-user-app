import React, { useContext, useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  LuCalendarCheck,
  LuChevronDown,
  LuHeartPulse,
  LuHouse,
  LuInfo,
  LuLogOut,
  LuMenu,
  LuPhone,
  LuStethoscope,
  LuUser,
  LuUserPlus,
  LuX,
} from "react-icons/lu";
import { AppContext } from "../Context/AppContext";

const navItems = [
  { label: "HOME", path: "/", icon: LuHouse },
  { label: "ALL DOCTORS", path: "/doctors", icon: LuStethoscope },
  { label: "ABOUT", path: "/about", icon: LuInfo },
  { label: "CONTACT", path: "/contact", icon: LuPhone },
];

const Navbar = () => {
  const navigate = useNavigate();
  const { token, setToken, userData } = useContext(AppContext);

  const [showMenu, setShowMenu] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  const logOut = () => {
    setToken(false);
    localStorage.removeItem("token");
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-white/95 backdrop-blur-md">
      <div className="max-w-[1520px] mx-auto px-3 sm:px-4 lg:px-5 h-18 flex items-center justify-between gap-4">
        <Link
          to="/"
          onClick={() => scrollTo(0, 0)}
          className="flex items-center gap-2.5 shrink-0 group"
          aria-label="Docora Home"
        >
          <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-primary-dark to-primary text-white flex items-center justify-center shadow-xs transition-transform duration-200 group-hover:scale-105">
            <LuHeartPulse className="w-5 h-5" />
          </span>
          <span className="font-heading text-xl sm:text-2xl font-extrabold tracking-tight text-ink">
            Docora
          </span>
        </Link>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `relative py-2 inline-flex items-center gap-1.5 text-xs tracking-wider font-semibold transition-colors ${
                    isActive ? "text-primary-dark" : "text-ink/80 hover:text-primary-dark"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={`w-3.5 h-3.5 ${
                        isActive ? "text-primary" : "text-muted"
                      }`}
                    />
                    <span>{item.label}</span>
                    <span
                      className={`absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-primary transition-transform duration-200 origin-center ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          {token && userData ? (
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setShowDropdown((prev) => !prev)}
                className="flex items-center gap-2.5 rounded-full border border-border bg-surface/80 pl-1.5 pr-3 py-1.5 hover:border-secondary transition-colors"
                aria-expanded={showDropdown}
                aria-haspopup="menu"
              >
                <img
                  className="w-8 h-8 rounded-full object-cover ring-2 ring-accent-light"
                  src={userData.image}
                  alt={userData.name || "User profile"}
                />
                <span className="hidden sm:inline text-xs font-semibold text-ink max-w-28 truncate">
                  {userData.name}
                </span>
                <LuChevronDown
                  className={`w-4 h-4 text-muted transition-transform duration-200 ${
                    showDropdown ? "rotate-180" : ""
                  }`}
                />
              </button>

              {showDropdown && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2.5 w-52 rounded-2xl border border-border bg-white shadow-lg py-2 z-40"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      navigate("/my-profile");
                      setShowDropdown(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-ink/90 hover:bg-accent-light/40 hover:text-primary transition-colors text-left"
                  >
                    <LuUser className="w-4 h-4 text-primary" />
                    <span>My Profile</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      navigate("/my-appointments");
                      setShowDropdown(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-ink/90 hover:bg-accent-light/40 hover:text-primary transition-colors text-left"
                  >
                    <LuCalendarCheck className="w-4 h-4 text-primary" />
                    <span>My Appointments</span>
                  </button>
                  <div className="my-1.5 border-t border-border" />
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      logOut();
                      setShowDropdown(false);
                      navigate("/login");
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors text-left"
                  >
                    <LuLogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="btn-primary hidden md:inline-flex px-5 py-2.5"
            >
              <LuUserPlus className="w-4 h-4" />
              <span>Create Account</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowMenu(true)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-border bg-white text-ink hover:bg-accent-light/40 transition-colors"
            aria-label="Open menu"
          >
            <LuMenu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`md:hidden fixed inset-0 z-50 transition-opacity duration-200 ${
          showMenu ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!showMenu}
      >
        <div
          className="absolute inset-0 bg-ink/30 backdrop-blur-xs"
          onClick={() => setShowMenu(false)}
        />
        <aside
          className={`absolute right-0 top-0 bottom-0 w-72 max-w-[85vw] bg-white shadow-2xl border-l border-border flex flex-col transition-transform duration-250 ${
            showMenu ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-dark to-primary text-white flex items-center justify-center">
                <LuHeartPulse className="w-4 h-4" />
              </span>
              <span className="font-heading text-lg font-extrabold tracking-tight text-ink">
                Docora
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowMenu(false)}
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-border text-ink hover:bg-surface transition-colors"
              aria-label="Close menu"
            >
              <LuX className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 py-6 flex flex-col gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setShowMenu(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-primary text-white shadow-xs"
                        : "text-ink/85 hover:bg-accent-light/40 hover:text-primary-dark"
                    }`
                  }
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}

            <div className="my-3 border-t border-border" />

            {token && userData ? (
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    navigate("/my-profile");
                    setShowMenu(false);
                  }}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-ink hover:bg-accent-light/40 text-left"
                >
                  <LuUser className="w-4 h-4 text-primary" />
                  <span>My Profile</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    navigate("/my-appointments");
                    setShowMenu(false);
                  }}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-ink hover:bg-accent-light/40 text-left"
                >
                  <LuCalendarCheck className="w-4 h-4 text-primary" />
                  <span>My Appointments</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    logOut();
                    setShowMenu(false);
                    navigate("/login");
                  }}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 text-left"
                >
                  <LuLogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setShowMenu(false);
                  navigate("/login");
                }}
                className="btn-primary w-full justify-center"
              >
                <LuUserPlus className="w-4 h-4" />
                <span>Create Account</span>
              </button>
            )}
          </nav>
        </aside>
      </div>
    </header>
  );
};

export default Navbar;
