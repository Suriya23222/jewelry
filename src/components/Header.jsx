import { useState } from 'react';
import { ShoppingCart, Menu, X, Search, Heart, User, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Header = ({ onCartClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { getCartCount } = useCart();
  const cartCount = getCartCount();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-amber-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-3">
            <Sparkles className="w-8 h-8 text-amber-600" strokeWidth={2} />
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 bg-clip-text text-transparent">
                Covering Jewellery
              </h1>
              <p className="text-xs text-gray-500 tracking-wider">Timeless Elegance</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
              Home
            </a>
            <a href="#trending" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
              Trending
            </a>
            <a href="#collections" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
              Collections
            </a>
            <a href="#offers" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
              Offers
            </a>
            <a href="#guidance" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
              Guide
            </a>
          </nav>

          <div className="flex items-center space-x-4">
            <button className="hidden md:block p-2 hover:bg-amber-50 rounded-full transition-colors">
              <Search className="w-5 h-5 text-gray-600" />
            </button>
            <button className="hidden md:block p-2 hover:bg-amber-50 rounded-full transition-colors">
              <Heart className="w-5 h-5 text-gray-600" />
            </button>
            <button className="hidden md:block p-2 hover:bg-amber-50 rounded-full transition-colors">
              <User className="w-5 h-5 text-gray-600" />
            </button>

            <button
              onClick={onCartClick}
              className="relative p-2 hover:bg-amber-50 rounded-full transition-all duration-300 group"
            >
              <ShoppingCart className="w-5 h-5 text-gray-600 group-hover:text-amber-600 transition-colors" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-amber-500 to-yellow-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-amber-100 animate-fadeIn">
            <nav className="flex flex-col space-y-4">
              <a href="#home" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                Home
              </a>
              <a href="#trending" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                Trending
              </a>
              <a href="#collections" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                Collections
              </a>
              <a href="#offers" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                Offers
              </a>
              <a href="#guidance" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                Guide
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
