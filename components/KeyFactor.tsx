
import React from 'react';
import { Battery, Weight, Layers } from 'lucide-react';

const KeyFactor: React.FC = () => {
  return (
    <section className="py-24 bg-urban-dark text-white overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-20">
          <span className="text-urban-accent font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Core Technology</span>
          <h2 className="text-3xl md:text-5xl font-black">極致工藝的<span className="text-urban-blue">三個維度</span></h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <Battery className="w-12 h-12" />,
              title: "特斯拉級電芯",
              desc: "採用 21700 高性能鋰電芯，智慧能量回收系統（KERS），單次充電最高續航 45km，完美覆蓋 3 天通勤量。"
            },
            {
              icon: <Weight className="w-12 h-12" />,
              title: "11.5kg 航太鋁",
              desc: "航空級鋁合金一體成型框架，兼具高強度與極度輕量化。單手即可輕鬆提起，女性也能優雅攜帶。"
            },
            {
              icon: <Layers className="w-12 h-12" />,
              title: "雙重避震系統",
              desc: "前叉液壓避震 + 後輪氣墊懸吊。無論是石板路還是人行道，給您如履平地的極致平穩感。"
            }
          ].map((item, idx) => (
            <div key={idx} className="group p-10 rounded-3xl bg-urban-slate/50 border border-white/5 hover:border-urban-blue/50 transition-all duration-500">
              <div className="text-urban-blue group-hover:text-urban-accent mb-6 transition-colors duration-500">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KeyFactor;
