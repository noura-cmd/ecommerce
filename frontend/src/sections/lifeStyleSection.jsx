import React from 'react';
import { motion } from 'framer-motion';

const LifestyleSection = () => {
  const categories = [
    {
      id: 1,
      titleEn: "Apparel",
      titleAr: "ملابس وموضة",
      img: "clo3.png", 
      tag: "Pure Cotton",
      desc: "تصاميم مريحة تجمع بين الأناقة والجودة العالية."
    },
    {
      id: 2,
      titleEn: "Home Essentials",
      titleAr: "أدوات منزلية",
      img: "clo1.png", 
      tag: "Minimalist",
      desc: "لمسات فنية لمنزلك تضفي شعوراً بالهدوء والترتيب."
    }
  ];

  return (
    <section className="py-20 px-6 lg:px-24 bg-[var(--terra-dark-olive)] relative overflow-hidden">
      
      {/* لمسات خلفية برتقالية هادئة */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--terra-burnt-orange)] opacity-[0.05] rounded-full blur-3xl -mr-20" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[var(--terra-burnt-orange)] opacity-[0.03] rounded-full blur-3xl -ml-20" />

      {/* الرأس - Header */}
      <div className="relative z-10 mb-16 text-center md:text-left flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <span className="text-[var(--bg-cream)] opacity-60 uppercase tracking-[0.4em] text-[10px] font-bold">Curated Lifestyle</span>
          <h2 className="text-5xl md:text-7xl font-black text-[var(--bg-cream)] tracking-tighter mt-2">
            Living <span className="text-[var(--terra-burnt-orange)] italic">&</span> Wear<span className="text-[var(--terra-burnt-orange)]">.</span>
          </h2>
        </div>
        <p className="text-[var(--bg-cream)] font-[var(--font-arabic)] text-lg max-w-xs opacity-80 leading-relaxed border-r-2 border-[var(--terra-burnt-orange)]/30 pr-4 hidden md:block">
          مختاراتنا من الملابس القطنية والأدوات المنزلية التي تحاكي الطبيعة والبساطة.
        </p>
      </div>

      {/* شبكة المنتجات */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10">
        {categories.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className="group cursor-pointer"
          >
            {/* إطار الصورة */}
            <div className="relative aspect-[16/10] rounded-[2.5rem] overflow-hidden bg-[var(--bg-cream)]/5 border border-[var(--bg-cream)]/10 shadow-2xl">
              <img
                src={item.img}
                alt={item.titleEn}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--terra-dark-olive)]/60 via-transparent to-transparent opacity-80" />
              
              {/* التاج - برتقالي في الهوفر */}
              <div className="absolute top-6 left-6 bg-[var(--bg-cream)] text-[var(--terra-dark-olive)] font-bold text-[9px] px-4 py-1.5 rounded-full tracking-widest uppercase shadow-lg group-hover:bg-[var(--terra-burnt-orange)] group-hover:text-white transition-colors duration-300">
                {item.tag}
              </div>
            </div>

            {/* تفاصيل القسم */}
            <div className="mt-8 flex justify-between items-start px-2">
              <div className="text-left">
                <h3 className="text-[var(--bg-cream)] text-3xl font-black uppercase tracking-tighter leading-none">
                  {item.titleEn}
                </h3>
                <h4 className="text-[var(--terra-burnt-orange)] font-[var(--font-arabic)] text-xl font-bold mt-2">
                  {item.titleAr}
                </h4>
              </div>
              
              {/* سهم حركي يتحول للبرتقالي */}
              <div className="w-12 h-12 rounded-full border border-[var(--bg-cream)]/20 flex items-center justify-center text-[var(--bg-cream)] group-hover:bg-[var(--terra-burnt-orange)] group-hover:border-[var(--terra-burnt-orange)] transition-all duration-300">
                <span className="text-xl">↗</span>
              </div>
            </div>
            
            <p className="px-2 mt-4 text-[var(--bg-cream)]/60 text-sm font-light leading-relaxed max-w-sm">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>

      {/* زر تصفح شامل */}
      <div className="mt-20 flex justify-center">
        <button className="px-10 py-4 bg-[var(--bg-cream)] text-[var(--terra-dark-olive)] rounded-full font-bold text-xs tracking-[0.2em] uppercase hover:bg-[var(--terra-burnt-orange)] hover:text-white transition-all shadow-xl">
          Explore Lifestyle | استعرض المزيد
        </button>
      </div>

    </section>
  );
};

export default LifestyleSection;