import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-primary-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold">
            WildaPost
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center space-x-6">
            <Link to="/" className="hover:text-primary-200 transition">
              Strona główna
            </Link>
            <Link to="/create-shipment" className="hover:text-primary-200 transition">
              Nadaj przesyłkę
            </Link>
            <Link to="/tracking" className="hover:text-primary-200 transition">
              Śledź przesyłkę
            </Link>

            {isAuthenticated ? (
              <>
                <Link to="/my-shipments" className="hover:text-primary-200 transition">
                  Moje przesyłki
                </Link>
                <div className="flex items-center space-x-4">
                  <span className="text-sm">
                    Witaj, {user?.firstName}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="bg-white text-primary-600 px-4 py-2 rounded-md hover:bg-primary-50 transition"
                  >
                    Wyloguj
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="hover:text-primary-200 transition"
                >
                  Zaloguj
                </Link>
                <Link
                  to="/register"
                  className="bg-white text-primary-600 px-4 py-2 rounded-md hover:bg-primary-50 transition"
                >
                  Zarejestruj
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
