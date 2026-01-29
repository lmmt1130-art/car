
import React from 'react';
import { Ruler, Activity, Timer, Settings } from 'lucide-react';

const TechSpecs: React.FC = () => {
  const specs = [
    { name: "Max Speed", value: "25 km/h", detail: "安全限速模式", icon: <Timer className="w-5 h-5" /> },
    { name: "Range", value: "45 km", detail: "高效節能表現", icon: <Activity className="w-5 h-5" /> },
    { name: "Weight", value: "11.5 kg", detail: "超輕量化設計", icon: <Ruler className="w-5 h-5" /> },
    { name: "Payload", value: "100 kg", detail: "強悍承重結構", icon: <Settings className="w-5 h-5" /> }
  ];

  return (
    <section className="py-24 bg-urban-silver">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-urban-blue font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Technical Details</span>
            <h2 className="text-4xl md:text-5xl font-black text-urban-dark leading-tight">不只好看<br/><span className="text-urban-blue italic">數據說明一切</span></h2>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {specs.map((s, idx) => (
            <div key={idx} className="group relative rounded-3xl p-8 bg-white shadow-xl shadow-gray-200/50 hover:-translate-y-2 transition-all duration-500">
              <div className="w-12 h-12 rounded-2xl bg-urban-blue/10 flex items-center justify-center text-urban-blue mb-6 group-hover:bg-urban-blue group-hover:text-white transition-colors">
                {s.icon}
              </div>
              <div className="text-sm text-gray-400 font-medium mb-1 uppercase tracking-wider">{s.name}</div>
              <div className="text-3xl font-black text-urban-dark mb-2">{s.value}</div>
              <div className="text-xs text-urban-blue font-bold">{s.detail}</div>
            </div>
          ))}
        </div>
        
        <div className="mt-20 relative rounded-3xl overflow-hidden h-[400px]">
          <img 
            src="https://images.unsplash.com/photo-1595152230535-00095c47aa59?q=80&w=2000&auto=format&fit=crop" 
            className="w-full h-full object-cover" 
            alt="Internal view" 
          />
          <div className="absolute inset-0 bg-urban-dark/40 backdrop-blur-[2px] flex items-center justify-center p-12">
            <div className="text-center max-w-2xl">
              <h3 className="text-3xl font-bold text-white mb-6">智慧 APP 聯網系統</h3>
              <p className="text-white/80 leading-relaxed">
                藍牙連結手機，一鍵鎖車、巡航定速設定、韌體更新與即時電量監控。您的滑板車，由您完全掌控。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechSpecs;
