const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;

let stores = [
  { id: 1, name: "Trader One", description: "أفضل متجر لبيع الحلويات.", image: "/images/store1.jpg" },
  { id: 2, name: "Trader Two", description: "متجر متخصص في القهوة والمشروبات.", image: "/images/store2.jpg" }
];

let products = [
  { id: 1, storeId: 1, name: "Chocolate Cake", price: 15, image: "/images/product1.jpg" },
  { id: 2, storeId: 1, name: "Cupcake", price: 5, image: "/images/product2.jpg" },
  { id: 3, storeId: 2, name: "Latte", price: 8, image: "/images/product3.jpg" },
  { id: 4, storeId: 2, name: "Espresso", price: 6, image: "/images/product4.jpg" }
];

app.get('/stores', (req, res) => res.json(stores));
app.get('/stores/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const store = stores.find(s => s.id === id);
  if (!store) return res.status(404).json({ message: "Store not found" });
  res.json(store);
});
app.get('/stores/:id/products', (req, res) => {
  const id = parseInt(req.params.id);
  res.json(products.filter(p => p.storeId === id));
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
