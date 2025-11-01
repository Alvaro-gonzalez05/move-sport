import { ShoppingBag, User, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  cartItemsCount?: number;
}

export function Header({ currentPage, onNavigate, cartItemsCount = 0 }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <button 
            onClick={() => onNavigate('home')}
            className="text-2xl sm:text-3xl tracking-tighter cursor-pointer transition-opacity hover:opacity-70"
            style={{ fontWeight: 800 }}
          >
            MOVE
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => onNavigate('catalog')}
              className={`transition-all hover:text-[#C8FF4D] ${
                currentPage === 'catalog' ? 'text-[#C8FF4D]' : 'text-[#222222]'
              }`}
              style={{ fontWeight: 600 }}
            >
              Shop
            </button>
            <button
              onClick={() => onNavigate('home')}
              className={`transition-all hover:text-[#C8FF4D] ${
                currentPage === 'home' ? 'text-[#C8FF4D]' : 'text-[#222222]'
              }`}
              style={{ fontWeight: 600 }}
            >
              Collections
            </button>
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => onNavigate('profile')}
              className="p-2 hover:bg-[#F6F6F6] rounded-full transition-colors"
            >
              <User size={20} />
            </button>
            <button
              onClick={() => onNavigate('cart')}
              className="relative p-2 hover:bg-[#F6F6F6] rounded-full transition-colors"
            >
              <ShoppingBag size={20} />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#C8FF4D] text-[#222222] text-xs w-5 h-5 rounded-full flex items-center justify-center" style={{ fontWeight: 700 }}>
                  {cartItemsCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-[#F6F6F6] rounded-full transition-colors"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-black/5">
          <nav className="flex flex-col p-4 gap-4">
            <button
              onClick={() => {
                onNavigate('catalog');
                setMobileMenuOpen(false);
              }}
              className="text-left py-2 hover:text-[#C8FF4D] transition-colors"
              style={{ fontWeight: 600 }}
            >
              Shop
            </button>
            <button
              onClick={() => {
                onNavigate('home');
                setMobileMenuOpen(false);
              }}
              className="text-left py-2 hover:text-[#C8FF4D] transition-colors"
              style={{ fontWeight: 600 }}
            >
              Collections
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
