import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingCart, User, LogOut, Package, BookOpen } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const Navbar: React.FC = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-slate-900 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link
            to="/"
            className="flex items-center gap-2 text-white font-bold text-xl hover:opacity-80 transition-opacity"
          >
            <BookOpen className="h-6 w-6" />
            <span className="hidden sm:inline">BookStore</span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-4">
            <Link to="/">
              <Button variant="ghost" className="text-slate-300 hover:text-white hover:bg-slate-800">
                <BookOpen className="h-4 w-4 mr-1" />
                <span className="hidden sm:inline">Books</span>
              </Button>
            </Link>

            {isAuthenticated ? (
              <>
                <Link to="/cart" className="relative">
                  <Button variant="ghost" className="text-slate-300 hover:text-white hover:bg-slate-800">
                    <ShoppingCart className="h-4 w-4 mr-1" />
                    <span className="hidden sm:inline">Cart</span>
                  </Button>
                  {cart.itemCount > 0 && (
                    <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
                      {cart.itemCount}
                    </Badge>
                  )}
                </Link>

                <Link to="/orders">
                  <Button variant="ghost" className="text-slate-300 hover:text-white hover:bg-slate-800">
                    <Package className="h-4 w-4 mr-1" />
                    <span className="hidden sm:inline">Orders</span>
                  </Button>
                </Link>

                <div className="flex items-center gap-3 ml-2 pl-4 border-l border-slate-700">
                  <div className="flex items-center gap-2 text-slate-300">
                    <div className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center">
                      <User className="h-4 w-4" />
                    </div>
                    <span className="hidden md:inline text-sm">{user?.name}</span>
                  </div>
                  <Button
                    variant="ghost"
                    onClick={handleLogout}
                    className="text-slate-300 hover:text-white hover:bg-slate-800"
                  >
                    <LogOut className="h-4 w-4 mr-1" />
                    <span className="hidden sm:inline">Logout</span>
                  </Button>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login">
                  <Button variant="ghost" className="text-slate-300 hover:text-white hover:bg-slate-800">
                    <User className="h-4 w-4 mr-1" />
                    Login
                  </Button>
                </Link>
                <Link to="/register">
                  <Button variant="secondary">
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
