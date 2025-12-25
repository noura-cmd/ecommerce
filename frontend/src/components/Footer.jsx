import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[var(--terra-dark-olive)] text-[var(--bg-cream)] py-16 px-6 lg:px-24 relative overflow-hidden">
      
      {/* لمسة جمالية: شعار Nest ضخم وشفاف في الخلفية */}
      <div className="absolute top-10 left-[-5%] pointer-events-none select-none opacity-[0.02]">
        <h2 className="text-[20rem] font-black leading-none">NEST</h2>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
        
        {/* العمود الأول: الهوية */}
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="text-4xl font-black tracking-tighter mb-6 block">
            Nest<span className="text-[var(--terra-burnt-orange)]">.</span>
          </Link>
          <p className="text-sm opacity-70 leading-relaxed font-light font-[var(--font-arabic)]">
            حيث تجتمع الفخامة، الفكر، والجمال في مكان واحد. نختار لك أجود الكبكات، الورود، الكتب، والمخبوزات.
          </p>
          
          {/* أيقونات التواصل الاجتماعي */}
          <div className="flex gap-4 mt-8">
            {['Instagram', 'Twitter', 'TikTok'].map((platform) => (
              <a 
                key={platform} 
                href={`#${platform}`} 
                className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-[10px] hover:bg-[var(--sienne-pink)] hover:border-[var(--sienne-pink)] transition-all duration-300"
              >
                {platform[0]}
              </a>
            ))}
          </div>
        </div>

        {/* العمود الثاني: روابط سريعة */}
        <div className="md:pl-10">
          <h4 className="text-[var(--terra-burnt-orange)] text-xs font-bold uppercase tracking-[0.2em] mb-6">Explore</h4>
          <ul className="space-y-4 text-sm font-light">
            <li><Link to="/" className="hover:text-[var(--sienne-pink)] transition-colors">Home | الرئيسية</Link></li>
            <li><a href="#about" className="hover:text-[var(--sienne-pink)] transition-colors">About | قصتنا</a></li>
            <li><a href="#services" className="hover:text-[var(--sienne-pink)] transition-colors">Services | خدماتنا</a></li>
            <li><Link to="/merchants" className="hover:text-[var(--sienne-pink)] transition-colors">Merchants | التجار</Link></li>
          </ul>
        </div>

        {/* العمود الثالث: التصنيفات */}
        <div>
          <h4 className="text-[var(--terra-burnt-orange)] text-xs font-bold uppercase tracking-[0.2em] mb-6">Shop</h4>
          <ul className="space-y-4 text-sm font-light">
            <li><a href="#bakery" className="hover:text-[var(--sienne-pink)] transition-colors">Bakery | المخبوزات</a></li>
            <li><a href="#lifestyle" className="hover:text-[var(--sienne-pink)] transition-colors">Apparel | الملابس</a></li>
            <li><a href="#lifestyle" className="hover:text-[var(--sienne-pink)] transition-colors">Home | المنزل</a></li>
          </ul>
        </div>

        {/* العمود الرابع: النشرة البريدية */}
        <div className="bg-white/5 p-8 rounded-[2rem] border border-white/10">
          <h4 className="text-white text-xs font-bold uppercase tracking-[0.2em] mb-4">Join our world</h4>
          <p className="text-xs opacity-60 mb-6 leading-relaxed">
            اشترك في نشرتنا البريدية لتصلك آخر المجموعات المختارة والعروض الحصرية.
          </p>
          <div className="relative">
            <input 
              type="email" 
              placeholder="Email | البريد" 
              className="w-full bg-transparent border-b border-white/30 py-2 text-sm focus:border-[var(--sienne-pink)] transition-all outline-none"
            />
            <button className="absolute right-0 top-1/2 -translate-y-1/2 text-[var(--sienne-pink)] font-bold text-xs uppercase tracking-widest">
              Join
            </button>
          </div>
        </div>

      </div>

      {/* الحقوق السفلى */}
      <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] tracking-widest uppercase opacity-40">
        <p>© 2025 Nest Collective. All Rights Reserved.</p>
        <div className="flex gap-8 italic">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
        </div>
      </div>
      
    </footer>
  );
};

export default Footer;