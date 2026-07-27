"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import AuthModal from "./AuthModal";
import ProfileDropdown from "./ProfileDropdown";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string } | null>(
    null,
  );
  const [hasToken, setHasToken] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);

    // Restore user session from sessionStorage
    const syncUserFromStorage = () => {
      const stored = sessionStorage.getItem("fixon_user");
      if (stored) {
        try {
          setUser(JSON.parse(stored));
        } catch {
          sessionStorage.removeItem("fixon_user");
        }
      } else {
        setUser(null);
      }
    };
    syncUserFromStorage();

    // React to profile updates in this tab (custom event) and to changes
    // made in other tabs (native storage event) so the header name/email
    // stay in sync without needing a logout/login.
    const handleUserUpdated = () => syncUserFromStorage();
    const handleStorage = (e: StorageEvent) => {
      if (e.key === "fixon_user" || e.key === null) syncUserFromStorage();
    };
    window.addEventListener("fixon-user-updated", handleUserUpdated);
    window.addEventListener("storage", handleStorage);

    // Check token in sessionStorage for "My Booking" visibility
    try {
      setHasToken(!!sessionStorage.getItem("fixon_token"));
    } catch {}

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("fixon-user-updated", handleUserUpdated);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const handleLoginSuccess = (userData: { name: string; email: string }) => {
    setUser(userData);
    sessionStorage.setItem("fixon_user", JSON.stringify(userData));
    try {
      setHasToken(!!sessionStorage.getItem("fixon_token"));
    } catch {}
  };

  const handleLogout = () => {
    setUser(null);
    setHasToken(false);
    sessionStorage.removeItem("fixon_user");
    try {
      sessionStorage.removeItem("fixon_token");
    } catch {}
  };

  const handleNavClick = (href: string, e: React.MouseEvent) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        const offset = 80; // Height of navbar
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    }
    setMobileMenuOpen(false);
  };

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/#services" },
    // { name: "Book Service", href: "/#services" },
    ...(hasToken ? [{ name: "My Booking", href: "/dashboard" }] : []),
    { name: "About Us", href: "/#about" },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white shadow-lg" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-12 h-12 rounded-lg overflow-hidden flex items-center justify-center shadow-fixon-glow">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/fixon.jpeg"
                  alt="Fixon"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h1 className="text-2xl font-bold gradient-text">Fixon</h1>
                <p className="text-xs text-gray-600">High Quality Service</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(item.href, e)}
                  className="relative group text-gray-700 hover:text-fixon-red transition-colors font-medium cursor-pointer"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-fixon-gradient group-hover:w-full transition-all duration-300"></span>
                </a>
              ))}

              {user ? (
                <ProfileDropdown user={user} onLogout={handleLogout} />
              ) : (
                <button
                  onClick={() => setAuthModalOpen(true)}
                  className="px-6 py-2.5 bg-fixon-gradient text-white rounded-full font-medium hover:shadow-fixon-glow transition-all duration-300 hover:scale-105"
                >
                  Login / Signup
                </button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="md:hidden bg-white border-t"
          >
            <div className="px-4 py-4 space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(item.href, e)}
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg cursor-pointer"
                >
                  {item.name}
                </a>
              ))}

              {user ? (
                <div className="pt-2 border-t">
                  <div className="px-4 py-2">
                    <p className="font-semibold text-gray-800">{user.name}</p>
                    <p className="text-sm text-gray-500">{user.email}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setAuthModalOpen(true);
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full px-4 py-2 bg-fixon-gradient text-white rounded-lg text-center font-medium"
                >
                  Login / Signup
                </button>
              )}
            </div>
          </motion.div>
        )}
      </motion.nav>

      {/* Auth Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </>
  );
}
