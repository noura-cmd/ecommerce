import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 lg:px-24 bg-[var(--bg-cream)] relative overflow-hidden">
      
      {/* لمسة فنية خلفية - نص شفاف */}
      <div className="absolute bottom-0 right-0 pointer-events-none select-none opacity-[0.03]">
        <h2 className="text-[12rem] font-black text-[var(--terra-dark-olive)] leading-none -mb-10">HELLO</h2>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 relative z-10">
        
        {/* الجانب الأيسر: معلومات التواصل */}
        <div className="flex-1 space-y-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[var(--sienne-pink)] uppercase tracking-[0.4em] text-[10px] font-bold block mb-4">Get in touch</span>
            <h2 className="text-5xl md:text-7xl font-black text-[var(--terra-dark-olive)] tracking-tighter leading-none mb-6">
              Let's <br /> Connect<span className="text-[var(--sienne-pink)]">.</span>
            </h2>
            <p className="text-[var(--sienne-taupe)] font-[var(--font-arabic)] text-lg max-w-sm leading-relaxed">
              سواء كنت ترغب في طلب خاص، أو لديك استفسار عن منتجاتنا، نحن هنا لسماعك.
            </p>
          </motion.div>

          {/* روابط سريعة */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-[var(--terra-dark-olive)]/10">
            <div>
              <h4 className="text-[var(--terra-dark-olive)] font-bold text-xs uppercase tracking-widest mb-3">Email Us</h4>
              <p className="text-[var(--sienne-taupe)] font-light">hello@nest.com</p>
            </div>
          </div>
        </div>

        {/* الجانب الأيمن: نموذج التواصل (Form) */}
        <motion.div 
          className="flex-1 bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl shadow-[var(--sienne-pink)]/10 border border-[var(--sienne-pink)]/10"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--terra-dark-olive)] ml-2">Name | الاسم</label>
                <input type="text" className="w-full bg-[var(--bg-cream)]/50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-[var(--sienne-pink)] transition-all outline-none text-sm" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--terra-dark-olive)] ml-2">Email | الإيميل</label>
                <input type="email" className="w-full bg-[var(--bg-cream)]/50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-[var(--sienne-pink)] transition-all outline-none text-sm" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--terra-dark-olive)] ml-2">Message | الرسالة</label>
              <textarea rows="4" className="w-full bg-[var(--bg-cream)]/50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-[var(--sienne-pink)] transition-all outline-none text-sm resize-none"></textarea>
            </div>

            <button className="w-full bg-[var(--terra-dark-olive)] text-white font-bold py-4 rounded-2xl hover:bg-[var(--terra-burnt-orange)] transition-all duration-500 shadow-xl flex items-center justify-center gap-3 group">
              Send Message | إرسال
              <span className="group-hover:translate-x-2 transition-transform">→</span>
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;