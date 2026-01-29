
import React from 'react';
import { Zap, ShieldCheck } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <header className="relative h-screen flex items-center justify-center overflow-hidden bg-urban-dark">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1558981403-c5f91cbba527?q=80&w=2070&auto=format&fit=crop" 
          alt="Electric Scooter Urban Ride" 
          className="w-full h-full object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-urban-dark via-transparent to-urban-dark/60"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center max-w-6xl animate-fade-in">
        <div className="flex flex-col items-center">
          <div className="inline-flex items-center gap-3 mb-6 bg-urban-blue/20 backdrop-blur-xl px-6 py-2 rounded-full border border-urban-blue/30 text-urban-accent font-bold tracking-widest uppercase text-xs md:text-sm shadow-lg">
            <Zap className="w-4 h-4" />
            <span>2025 全新旗艦 UrbanGlide S1 系列</span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-black mb-8 text-white leading-[1.1] tracking-tight">
            自由行進<br />
            <span className="text-urban-blue italic">不被交通綑綁</span>
          </h1>
          
          <p className="text-lg md:text-2xl mb-12 text-gray-300 font-light leading-relaxed max-w-3xl mx-auto">
            引進德國頂尖電機系統，3 秒折疊、45km 超強續航。<br />
            在這個塞車的城市裡，您值得更優雅的通勤方案。
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6">
            <a 
              href="#pricing"
              className="inline-flex items-center justify-center bg-urban-blue hover:bg-blue-600 text-white font-bold text-xl py-5 px-12 rounded-full shadow-2xl transition duration-300 transform hover:scale-105"
            >
              限時早鳥 $9,900 起
            </a>
            <a 
              href="#series"
              className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20 font-bold text-xl py-5 px-12 rounded-full transition duration-300"
            >
              查看全系列產品
            </a>
          </div>
          
          <div className="mt-16 flex items-center gap-8 text-white/50 text-sm font-medium">
            <div className="flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-urban-blue" /> 全機 2 年保固</div>
            <div className="flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-urban-blue" /> 全台免運到府</div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
