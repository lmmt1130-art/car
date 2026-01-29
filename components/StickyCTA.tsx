
import React from 'react';
import { ShoppingCart } from 'lucide-react';

const StickyCTA: React.FC = () => {
  return (
    <>
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-100 p-4 z-50 shadow-2xl md:hidden">
        <button className="w-full bg-urban-blue text-white font-black text-lg py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg">
          <ShoppingCart className="w-6 h-6" /> 早鳥 $9,900 立即預訂
        </button>
      </div>
      
      <button className="hidden md:flex fixed bottom-10 right-10 z-50 bg-urban-blue hover:bg-urban-accent hover:text-urban-dark text-white font-black py-5 px-10 rounded-full shadow-2xl items-center transition-all duration-500 transform hover:scale-105 group">
        <div className="relative">
          <div className="absolute inset-0 bg-white/20 rounded-full scale-150 animate-ping group-hover:animate-none"></div>
          <ShoppingCart className="w-6 h-6 mr-3 relative z-10" />
        </div>
        <span className="text-xl tracking-tighter">早鳥特惠 $9,900</span>
      </button>
    </>
  );
};

export default StickyCTA;
