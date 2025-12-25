import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';

const Store = () => {
  const { id } = useParams();
  const [store, setStore] = useState(null);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/stores')
      .then(res => setStore(res.data.find(s => s.id === parseInt(id))));

    axios.get(`http://localhost:5000/stores/${id}/products`)
      .then(res => setProducts(res.data));
  }, [id]);

  if (!store) return <div className="p-8">Loading...</div>;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }} className="p-8">
      <h1 className="text-3xl font-bold mb-4 text-[var(--color-text-primary)]">{store.name}</h1>
      <p className="text-[var(--color-text-secondary)] mb-6">{store.description}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map(product => (
          <motion.div
            key={product.id}
            whileHover={{ scale: 1.05, boxShadow: '0 10px 20px rgba(0,0,0,0.15)' }}
            className="bg-[var(--color-card-bg)] rounded-xl overflow-hidden cursor-pointer transition-transform duration-300"
          >
            <img src={product.image || '/placeholder.png'} alt={product.name} className="w-full h-44 object-cover" />
            <div className="p-4">
              <h4 className="text-lg font-semibold mb-1">{product.name}</h4>
              <p className="text-[var(--color-text-primary)] font-bold">${product.price}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Store;
