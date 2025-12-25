import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Stores = () => {
  const [stores, setStores] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/stores')
      .then(res => setStores(res.data))
      .catch(err => console.error("Error fetching stores:", err));
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      // أزلنا الـ p-8 من هنا لكي لا تترك بياضاً حول السكشن
      className="w-full min-h-screen"
    >
      <section className="bg-cream w-full min-h-screen m-0 p-8 md:p-12">
        {/* الحاوية الداخلية لتحديد أقصى عرض للمحتوى مع بقاء الخلفية ممتدة */}
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-10">
            All Stores
          </h1>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {stores.map(store => (
              <motion.div
                key={store.id}
                whileHover={{ scale: 1.03, boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
                className="rounded-2xl overflow-hidden cursor-pointer shadow-sm"
              >
                <Link to={`/store/${store.id}`}>
                  <div className="aspect-square overflow-hidden">
                    <img 
                      src={store.image || '/placeholder.png'} 
                      alt={store.name} 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" 
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-xl font-bold mb-2 text-[var(--color-text-primary)]">
                      {store.name}
                    </h3>
                    <p className="text-[var(--color-text-secondary)] text-sm line-clamp-2">
                      {store.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Stores;