import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 px-6 lg:px-24 bg-[var(--bg-cream)] relative overflow-hidden">
      
      {/* زخرفة خلفية بسيطة */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] pointer-events-none">
        <h2 className="text-[25rem] font-black text-[var(--terra-dark-olive)] absolute -top-20 -left-20">NEST</h2>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 relative z-10">
        
        {/* الجانب الأيسر: معرض صور */}
        <div className="flex-1 grid grid-cols-2 gap-4 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-4"
          >
            <img src="bak.png" 
                 className="rounded-3xl h-64 w-full object-cover shadow-lg" alt="Bakery" />
            <img src="ec.png" 
                 className="rounded-[3rem] h-40 w-full object-cover shadow-lg" alt="Lifestyle" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="space-y-4 mt-8"
          >
            <img src="abaya.jpg" 
                 className="rounded-3xl h-64 w-full object-cover shadow-lg" alt="apparel" />
            <img src="sweet.png" 
                 className="rounded-[3rem] h-40 w-full object-cover shadow-lg border-[var(--sienne-pink)]" alt="sweets" />
          </motion.div>
        </div>

        {/* الجانب الأيمن: المحتوى النصي */}
        <div className="flex-1 space-y-8 text-right">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-[var(--sienne-pink)] uppercase tracking-[0.4em] text-[10px] font-bold block mb-4">
              Our Concept | مفهومنا
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-[var(--terra-dark-olive)] tracking-tighter leading-tight mb-6">
              More than a Store<span className="text-[var(--sienne-pink)]">.</span><br />
              <span className="font-[var(--font-arabic)] text-3xl md:text-5xl">أكثر من مجرد متجر</span>
            </h2>
            
            <div className="space-y-6 font-[var(--font-arabic)] text-[var(--sienne-taupe)] leading-relaxed text-lg">
              <p>
                في <span className="text-[var(--terra-dark-olive)] font-bold italic">Nest</span>، نجمع لك تفاصيل الحياة الجميلة في مكان واحد. من رائحة <span className="text-[var(--sienne-pink)] font-bold">المخبوزات الطازجة</span> وجمال الحلويات، إلى أناقة <span className="text-[var(--sienne-green)] font-bold">الملابس القطنية</span> وقطع المنزل الفريدة.
              </p>
              <p className="font-light text-base opacity-80">
                We curate every detail of a beautiful life. From the aroma of freshly baked bread and fine sweets to the elegance of premium apparel and unique home essentials.
              </p>
            </div>
          </motion.div>

          {/* الأيقونات */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-4 gap-4 py-6 border-y border-[var(--terra-dark-olive)]/10 text-[var(--terra-dark-olive)]"
          >
            {[
              { n: "Bakery", a: "مخبوزات" },
              { n: "Sweets", a: "حلويات" },
              { n: "Apparel", a: "ملابس" },
              { n: "Home", a: "منزل" }
            ].map((item, i) => (
              <div key={i} className="text-center">
                <p className="text-[10px] font-bold uppercase tracking-tighter">{item.n}</p>
                <p className="text-[10px] font-[var(--font-arabic)] opacity-60">{item.a}</p>
              </div>
            ))}
          </motion.div>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-[var(--terra-dark-olive)] text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[var(--sienne-pink)] transition-all duration-500 shadow-lg shadow-[var(--terra-dark-olive)]/20"
          >
            Explore our world | استكشف عالمنا
          </motion.button>
        </div>

      </div>
    </section>
  );
};

export default About;