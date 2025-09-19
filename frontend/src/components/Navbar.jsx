
import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { User } from "lucide-react";

export default function Navbar({ user, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur shadow-sm border-b border-gray-200">
      <div className="container flex items-center justify-between h-16 mx-auto px-4">
        {/* Logo */}
        <Link to="/" className="font-bold text-2xl tracking-tight text-primary flex items-center gap-2">
          <span className="text-3xl">📚</span>
          <span className="hidden sm:inline">Library</span>
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <Link to="/" className="hover:text-primary transition">Home</Link>
          <Link to="/books" className="hover:text-primary transition">Books</Link>
          {user?.role === "admin" && (
            <>
              <Link to="/admin/books" className="hover:text-primary transition">Admin Books</Link>
              <Link to="/admin/users" className="hover:text-primary transition">Users</Link>
            </>
          )}
          {user && (
            <Link to="/loans" className="hover:text-primary transition">My Loans</Link>
          )}
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2 text-gray-700">
          {user ? (
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen((prev) => !prev)}
                className="flex items-center gap-2 px-2 py-1 rounded-full hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center font-semibold text-lg">
                  {user.name?.charAt(0).toUpperCase() || <User className="w-5 h-5" />}
                </div>
                <span className="hidden sm:inline font-semibold text-base">{user.name}</span>
              </button>
              {menuOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-xl shadow-lg py-2 animate-fade-in">
                  <Link
                    to="/profile"
                    className="block px-4 py-2 hover:bg-gray-50 rounded"
                    onClick={() => setMenuOpen(false)}
                  >
                    Profile
                  </Link>
                  <button
                    onClick={onLogout}
                    className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-50 rounded"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex gap-2">
              <Link 
                to="/login" 
                className="px-4 py-2 border border-primary rounded-full hover:bg-primary hover:text-white transition font-semibold"
              >
                Login
              </Link>
              <Link 
                to="/register" 
                className="px-4 py-2 bg-primary text-white rounded-full hover:bg-primary-dark transition font-semibold shadow"
              >
                Register
              </Link>
            </div>
          )}
        </div>
        {/* Mobile menu button */}
        <div className="md:hidden">
          {/* Add a hamburger menu here if you want mobile nav */}
        </div>
      </div>
    </nav>
  );
}
