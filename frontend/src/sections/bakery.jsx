import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Bakery = () => {
  const items = [
    { id: 1, nameAr: "كيكات فاخرة", nameEn: "Signature Cakes", img: "4.jpg" },
    { id: 2, nameAr: "كوكيز طازج", nameEn: "Artisan Cookies", img: "1.jpg" },
    { id: 3, nameAr: "مخبوزات", nameEn: "French Pastries", img: "3.jpg" },
    { id: 4, nameAr: "تارت الفواكه", nameEn: "Fruit Tarts", img: "2.jpg" }
  ];

  return (
    <section className="py-20 px-6 lg:px-24 bg-[var(--sienne-pink)] relative overflow-hidden">
      
      {/* رأس القسم */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div className="text-left">
          <span className="text-[var(--bg-cream)] uppercase tracking-[0.3em] text-[10px] font-bold">Handcrafted Sweets</span>
          <h2 className="text-4xl md:text-5xl font-black text-[var(--terra-dark-olive)] tracking-tighter mt-2">
            Bakery <span className="text-[var(--bg-cream)]">&</span> Co.
          </h2>
        </div>
        
        {/* زر الانتقال لصفحة التجار */}
        <Link to="/merchants">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3 bg-[var(--bg-cream)] border border-[var(--sienne-pink)] text-[var(--terra-dark-olive)] px-6 py-3 rounded-full font-bold text-xs tracking-widest uppercase hover:bg-[var(--terra-dark-olive)] hover:text-[var(--bg-cream)] transition-all duration-300 shadow-sm"
          >
            Browse Merchants | تصفح التجار
            <span className="text-lg">→</span>
          </motion.button>
        </Link>
      </div>

      {/* شبكة الكروت المصغرة */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group relative cursor-pointer"
          >
            {/* الكرت المصغر */}
            <div className="relative aspect-square rounded-[2rem] overflow-hidden bg-[var(--sienne-pink)] shadow-sm transition-all duration-500 group-hover:shadow-[0_20px_40px_rgba(214,164,164,0.4)] group-hover:ring-4 group-hover:ring-[var(--sienne-pink)]/20">
              <img
                src={item.img}
                alt={item.nameEn}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay وردي يظهر عند الـ Hover */}
              <div className="absolute inset-0 bg-[var(--sienne-pink)] opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
            </div>

            {/* نصوص مصغرة */}
            <div className="mt-4 text-center">
              <h3 className="text-[var(--terra-dark-olive)] font-bold text-sm uppercase tracking-tight group-hover:text-[var(--sienne-pink)] transition-colors">
                {item.nameEn}
              </h3>
              <p className="text-[var(--sienne-taupe)] font-[var(--font-arabic)] text-xs mt-1">
                {item.nameAr}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  );
};

export default Bakery;