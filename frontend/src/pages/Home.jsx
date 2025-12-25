import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <section className="bg-[var(--bg-cream)] w-screen min-h-screen flex flex-col md:flex-row items-center justify-between pt-24 p-8 lg:px-20 overflow-hidden relative">
      
      {/* قسم النصوص - دمج لغتين بشكل عصري */}
      <div className="relative z-20 flex-1 flex flex-col items-start md:items-start order-2 md:order-1 mt-10 md:mt-0">
        
        {/* عنوان مزدوج اللغة */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <h1 className="text-[var(--terra-dark-olive)] font-serif text-6xl md:text-8xl font-black mb-2 tracking-tighter">
            Nest<span className="text-[var(--terra-burnt-orange)]">.</span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-[var(--font-arabic)] text-[var(--terra-dark-olive)] font-bold opacity-80">
            نيست | حيث تلتقي الفخامة بالفكر
          </h2>
        </motion.div>

        {/* وصف مزدوج (عربي وإنجليزي) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="space-y-4 border-l-2 border-[var(--terra-burnt-orange)] pl-6"
        >
          <p className="text-[var(--terra-dark-olive)] text-lg md:text-xl max-w-lg leading-relaxed italic font-light">
            "Big Dreams, Small Labels. A curated world of premium <b>Cufflinks</b>, fresh <b>Flowers</b>, and inspiring <b>Books</b>."
          </p>
          <p className="text-[var(--terra-dark-olive)] text-lg md:text-xl max-w-lg leading-relaxed font-[var(--font-arabic)]">
            نجمع لك تفاصيل الأناقة؛ من فخامة <b>الكبكات</b>، وجمال <b>الورد</b>، وصولاً إلى عمق <b>الكتب</b>.
          </p>
        </motion.div>

        {/* أزرار الحركة */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-10 flex gap-6 items-center"
        >
          <Link to="/shop" className="relative group overflow-hidden bg-[var(--terra-dark-olive)] text-white px-10 py-4 rounded-full transition-all shadow-xl hover:shadow-[var(--terra-burnt-orange)]/20">
            <span className="relative z-10 font-bold">Shop Collection | تسوق الآن</span>
            <div className="absolute inset-0 bg-[var(--terra-burnt-orange)] translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </Link>
        </motion.div>
      </div>

      {/* قسم الصورة - ترتيب فني للمنتجات */}
      <div className="relative z-10 flex-1 flex justify-center md:justify-end order-1 md:order-2">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          {/* خلفية دائرية تدور ببطء */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-10 border border-dashed border-[var(--terra-burnt-orange)] opacity-20 rounded-full"
          />
          
          <img
            src="girl.png"
            alt="Hero"
            className="w-80 h-80 md:w-[450px] md:h-[450px] object-contain relative z-10 drop-shadow-[0_20px_50px_rgba(0,0,0,0.1)]"
          />

          {/* كلمات دلالية طافية حول الصورة */}
          <div className="absolute top-0 -left-10 md:-left-20 z-20 space-y-2">
            {['Cufflinks', 'Flowers', 'Books'].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.2 }}
                className="bg-white/40 backdrop-blur-md px-4 py-1 rounded-md border border-white/50 text-[10px] font-bold tracking-[3px] text-[var(--terra-dark-olive)] uppercase shadow-sm"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* الموجة السفلية الأصلية مع تحسين الشفافية */}
      <div className="absolute bottom-0 left-0 w-full h-[120px] pointer-events-none opacity-40">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-full">
          <path
            d="M0,80 C400,140 800,0 1200,60 L1200,120 L0,120 Z"
            className="fill-[var(--terra-burnt-orange)]"
          />
        </svg>
      </div>
    </section>
  );
};

export default Home;