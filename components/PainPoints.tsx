
import React from 'react';
import { TrafficCone, ParkingCircle, Footprints } from 'lucide-react';

const PainPoints: React.FC = () => {
  const points = [
    {
      icon: <TrafficCone className="w-8 h-8 text-red-500" />,
      title: "無止盡的塞車噩夢",
      desc: "每天在上班路上的黃金時段被堵在車陣中？UrbanGlide 讓您輕巧穿梭巷弄，通勤時間減少 50%。"
    },
    {
      icon: <ParkingCircle className="w-8 h-8 text-red-500" />,
      title: "找車位找到懷疑人生",
      desc: "在都會區找停車位平均浪費 15 分鐘？UrbanGlide 3秒摺疊帶進辦公室，根本不需要找停車位。"
    },
    {
      icon: <Footprints className="w-8 h-8 text-red-500" />,
      title: "最後一哩路的疲憊",
      desc: "捷運出站到公司還要走 20 分鐘？在烈日下滿頭大汗？UrbanGlide 讓您優雅、涼爽地抵達目的地。"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2">
            <div className="relative group">
              <img 
                src="https://images.unsplash.com/photo-1597019558926-3eef445cdaeb?q=80&w=2000&auto=format&fit=crop" 
                alt="Traffic Jam vs Scooter" 
                className="rounded-3xl shadow-2xl transition-all duration-700 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-urban-dark/60 to-transparent"></div>
              <div className="absolute bottom-8 left-8 text-white">
                <p className="text-4xl font-black mb-2">別讓通勤</p>
                <p className="text-2xl font-light opacity-80">成為生活負擔</p>
              </div>
            </div>
          </div>
          
          <div className="w-full lg:w-1/2">
            <span className="text-urban-blue font-bold tracking-[0.2em] uppercase text-sm mb-6 block">Why You Need It</span>
            <h2 className="text-4xl md:text-5xl font-black text-urban-dark mb-10 leading-tight">重新掌控您的<br/><span className="text-urban-blue italic">時間主導權</span></h2>
            
            <div className="space-y-8">
              {points.map((point, index) => (
                <div key={index} className="flex gap-6 p-6 rounded-2xl bg-urban-silver/50 hover:bg-urban-silver transition-colors duration-300">
                  <div className="mt-1">{point.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-urban-dark">{point.title}</h3>
                    <p className="text-gray-500 leading-relaxed text-sm">
                      {point.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PainPoints;
