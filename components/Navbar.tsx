
import React from 'react';
import Logo from './Logo';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  onPosClick: () => void;
  onMenuClick: () => void;
  onHomeClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onCartClick, onPosClick, onMenuClick, onHomeClick }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-black/90 backdrop-blur-md border-b border-white/10 z-50 px-4 md:px-8 py-4 flex justify-between items-center">
      <div className="cursor-pointer" onClick={onHomeClick}>
        <Logo />
      </div>
      
      <div className="flex items-center gap-4 md:gap-8">
        <button onClick={onHomeClick} className="hidden md:block racing-font text-xl hover:text-red-600 transition-colors">HOME</button>
        <button onClick={onMenuClick} className="racing-font text-xl hover:text-red-600 transition-colors">MENU</button>
        <button onClick={onPosClick} className="racing-font text-xl hover:text-red-600 transition-colors">POS</button>
        
        <button 
          onClick={onCartClick}
          className="relative p-2 bg-red-600 hover:bg-red-700 transition-colors rounded-full"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-white text-black text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-red-600">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
