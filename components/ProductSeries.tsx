
import React from 'react';
import { ShoppingCart, Zap, Award, Star } from 'lucide-react';

const ProductSeries: React.FC = () => {
  const products = [
    {
      title: "UrbanGlide S1 - Lite",
      price: "$9,900",
      image: "https://images.unsplash.com/photo-1597019558926-3eef445cdaeb?q=80&w=800&auto=format&fit=crop",
      tags: ["超輕量", "初學者推薦"],
      desc: "專為短程通勤設計，極致輕盈 10.2kg。適合搭配大眾運輸的「最後兩公里」神器。"
    },
    {
      title: "UrbanGlide Pro - X2",
      price: "$14,800",
      image: "https://images.unsplash.com/photo-1595152230535-00095c47aa59?q=80&w=800&auto=format&fit=crop",
      tags: ["旗艦款", "超長續航"],
      desc: "全能旗艦款。具備最強大的雙重避震與 45km 續航，是專業通勤族的首選解方。"
    },
    {
      title: "UrbanGlide Mini - Kids",
      price: "$6,500",
      image: "https://images.unsplash.com/photo-1541625602330-2277a1cd43a7?q=80&w=800&auto=format&fit=crop",
      tags: ["安全第一", "兒童專屬"],
      desc: "針對青少年設計的智慧速限系統，加寬防滑踏板，給孩子最安全的滑行樂趣。"
    }
  ];

  return (
    <section id="series" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <span className="text-urban-blue font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Product Series</span>
          <h2 className="text-4xl md:text-5xl font-black text-urban-dark mb-6">尋找最適合您的<br/><span className="text-urban-blue">城市伴侶</span></h2>
          <p className="text-gray-500 font-light text-lg italic">從極致輕量到強悍動力，我們提供全方位的移動方案。</p>
        </div>

        <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {products.map((product, index) => (
            <div key={index} className="group flex flex-col rounded-[2.5rem] bg-urban-silver/30 border border-gray-100 overflow-hidden hover:bg-white hover:shadow-2xl transition-all duration-700">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-4 py-1 rounded-full text-urban-blue font-black shadow-sm">
                  {product.price}
                </div>
              </div>

              <div className="p-8 flex-grow flex flex-col">
                <h3 className="text-2xl font-bold mb-3 text-urban-dark">{product.title}</h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {product.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-[10px] px-2 py-1 bg-urban-blue/10 text-urban-blue rounded-md font-bold uppercase">
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-gray-500 leading-relaxed font-light text-sm mb-8">
                  {product.desc}
                </p>
                <button className="mt-auto w-full py-4 bg-urban-dark text-white font-bold rounded-2xl group-hover:bg-urban-blue transition-colors flex items-center justify-center gap-2">
                  <ShoppingCart className="w-5 h-5" /> 立即預訂
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSeries;
