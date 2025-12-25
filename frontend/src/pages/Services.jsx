import React from 'react';
import { motion } from 'framer-motion';

const Services = () => {
  const services = [
    { titleEn: "Digital Store", titleAr: "المتجر الرقمي", desc: "بناء منصات بيع متكاملة تعكس هوية علامتك التجارية." },
    { titleEn: "Secure Payments", titleAr: "دفع آمن", desc: "حلول دفع مشفرة وسلسة تضمن ثقة عملائك." },
    { titleEn: "Data Analytics", titleAr: "تحليل البيانات", desc: "قراءة أداء مشروعك بدقة لاتخاذ قرارات نمو ذكية." }
  ];

  return (
    <motion.section 
      id="services" 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      className="pt-24 pb-32 px-6 lg:px-24 bg-[var(--bg-cream)] flex justify-center relative overflow-hidden"
    >
      <div className="max-w-5xl w-full relative z-10">
        
        {/* رأس القسم باللون الأخضر الزيتي */}
        <div className="mb-16">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-[var(--terra-dark-olive)] uppercase tracking-[0.4em] text-[10px] font-bold opacity-60"
          >
            Capabilities | قدراتنا
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-black text-[var(--terra-dark-olive)] tracking-tighter uppercase mt-2">
            Our <span className="text-[var(--terra-burnt-orange)]">Services</span>
          </h2>
        </div>

        {/* شبكة الخدمات - الخطوط زيتية */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="flex flex-col items-center md:items-start text-center md:text-left group cursor-default"
            >
              <span className="text-[10px] tracking-[0.3em] font-bold text-[var(--terra-dark-olive)] opacity-40 mb-3 uppercase">
                Expertise 0{index + 1}
              </span>

              <h3 className="text-2xl font-black text-[var(--terra-dark-olive)] tracking-tighter uppercase transition-colors duration-300 group-hover:text-[var(--terra-burnt-orange)]">
                {service.titleEn}
              </h3>
              <h4 className="text-lg font-[var(--font-arabic)] text-[var(--terra-dark-olive)] font-bold mb-4 opacity-80 transition-colors duration-300 group-hover:opacity-100">
                {service.titleAr}
              </h4>

              <p className="text-[var(--sienne-taupe)] text-sm leading-relaxed font-light opacity-80 max-w-[220px]">
                {service.desc}
              </p>
              
              {/* الخط السفلي التفاعلي باللون البرتقالي */}
              <div 
                className="mt-6 w-8 h-[2px] bg-[var(--terra-dark-olive)] opacity-20 transition-all duration-300 group-hover:w-16 group-hover:bg-[var(--terra-burnt-orange)] group-hover:opacity-100"
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* الموجة (Wave) الفاصلة باللون البرتقالي المحروق */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] transform rotate-180">
        <svg 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none" 
          className="relative block w-[calc(100%+1.3px)] h-[80px]"
          fill="var(--terra-burnt-orange)"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>

    </motion.section>
  );
};

export default Services;