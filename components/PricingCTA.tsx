
import React from 'react';
import { ShoppingCart, Timer } from 'lucide-react';

const PricingCTA: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-urban-dark overflow-hidden">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="relative bg-gradient-to-br from-urban-blue to-blue-800 rounded-[3rem] p-12 text-center text-white shadow-2xl">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
             <div className="absolute top-[-50%] left-[-20%] w-[100%] h-[200%] bg-[radial-gradient(circle,white_0%,transparent_70%)]"></div>
          </div>
          
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1 rounded-full mb-8 text-sm font-bold animate-pulse">
              <Timer className="w-4 h-4" /> 限時 24 小時早鳥優惠
            </div>
            
            <h2 className="text-4xl md:text-6xl font-black mb-6 italic">UrbanGlide S1 Lite</h2>
            <div className="flex items-baseline justify-center gap-4 mb-10">
              <span className="text-xl opacity-60 line-through">原價 $15,800</span>
              <span className="text-6xl md:text-8xl font-black text-white">$9,900</span>
            </div>
            
            <p className="text-xl font-light mb-12 opacity-90">
              限量 50 台，目前僅剩 <span className="font-bold underline text-white">12</span> 台。<br/>
              含全台免運費、免費組裝與 2 年旗艦保固。
            </p>
            
            <button className="group relative bg-white text-urban-blue font-black text-2xl py-6 px-16 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-95">
              立即搶購，擺脫塞車
            </button>
            
            <div className="mt-12 flex justify-center gap-6 opacity-60 text-xs tracking-widest font-bold">
              <span>SUPPORT: LINE PAY</span>
              <span>•</span>
              <span>SUPPORT: VISA/MASTER</span>
              <span>•</span>
              <span>SUPPORT: 24期分期</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingCTA;
