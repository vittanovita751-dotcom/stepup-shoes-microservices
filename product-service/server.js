
const express = require("express");
const app = express();

app.use(express.json());

// Data sepatu
const products = [
  {
    id: 1,
    name: "Nike Air Max",
    category: "Running",
    price: 1200000,
    size: 42,
    stock: 10
  },
  {
    id: 2,
    name: "Adidas Samba",
    category: "Lifestyle",
    price: 1500000,
    size: 40,
    stock: 8
  },
  {
    id: 3,
    name: "Converse Chuck Taylor",
    category: "Casual",
    price: 750000,
    size: 41,
    stock: 15
  }
];

// Menampilkan semua sepatu
app.get("/products", (req, res) => {
  res.json(products);
});

// Menampilkan detail sepatu
app.get("/products/:id", (req, res) => {
  const product = products.find(
    p => p.id === Number(req.params.id)
  );

  if (!product) {
    return res.status(404).json({
      message: "Sepatu tidak ditemukan"
    });
  }

  res.json(product);
});

// Menambahkan sepatu
app.post("/products", (req, res) => {
  const { name, category, price, size, stock } = req.body;

  if (
    !name ||
    !category ||
    price == null ||
    size == null ||
    stock == null
  ) {
    return res.status(400).json({
      message: "Data sepatu belum lengkap"
    });
  }

  const product = {
    id: products.length
      ? Math.max(...products.map(p => p.id)) + 1
      : 1,
    name,
    category,
    price,
    size,
    stock
  };

  products.push(product);

  res.status(201).json({
    message: "Sepatu berhasil ditambahkan",
    data: product
  });
});

app.listen(3001, () => {
  console.log("Product Service berjalan di port 3001");
});
