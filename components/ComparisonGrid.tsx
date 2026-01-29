
import React from 'react';
import { Check, X, Zap, Shield, Battery, Wind, Smartphone, Gauge, Award } from 'lucide-react';

const ComparisonGrid: React.FC = () => {
  const items = [
    {
      icon: <Battery />,
      title: "電芯品質",
      urban: "特斯拉級 21700 動力電芯",
      others: "回收二手或不知名電芯",
    },
    {
      icon: <Shield />,
      title: "車架安全性",
      urban: "航太級一體成型鋁合金",
      others: "一般鐵管焊接，結構易斷裂",
    },
    {
      icon: <Wind />,
      title: "避震系統",
      urban: "前後雙重主動懸吊",
      others: "完全無避震或簡易彈簧",
    },
    {
      icon: <Gauge />,
      title: "續航準確度",
      urban: "實測續航，標示準確度 95%",
      others: "標示 30km 實跑不到 15km",
    },
    {
      icon: <Smartphone />,
      title: "智慧聯網",
      urban: "專屬 APP 監控、電子鎖",
      others: "無聯網功能，純手動開關",
    },
    {
      icon: <Award />,
      title: "保固維修",
      urban: "全台 24hr 到府收送維修",
      others: "孤兒產品，壞了找不到人修",
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-urban-dark mb-6">為什麼選擇 UrbanGlide？</h2>
          <p className="text-gray-500 italic">我們堅持細節，因為您的安全不容妥協。</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, idx) => (
            <div key={idx} className="p-8 rounded-3xl bg-urban-silver/30 border border-gray-100 hover:shadow-xl transition-all duration-500">
              <div className="w-12 h-12 rounded-2xl bg-urban-blue text-white flex items-center justify-center mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-6">{item.title}</h3>
              <div className="space-y-4">
                <div className="flex gap-2">
                  <Check className="w-5 h-5 text-green-500 shrink-0" />
                  <span className="text-sm font-bold text-urban-dark">{item.urban}</span>
                </div>
                <div className="flex gap-2 opacity-40">
                  <X className="w-5 h-5 text-red-500 shrink-0" />
                  <span className="text-sm text-gray-500">{item.others}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ComparisonGrid;
