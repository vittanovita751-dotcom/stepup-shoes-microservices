const express = require("express");
const mysql = require("mysql2/promise");

const app = express();
app.use(express.json());

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "order_db",
  waitForConnections: true,
  connectionLimit: 10
});

const PRODUCT_SERVICE = "http://localhost:3001";
const USER_SERVICE = "http://localhost:3002";

// Membuat pesanan baru
app.post("/orders", async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    if (
      !Number.isInteger(userId) ||
      !Number.isInteger(productId) ||
      !Number.isInteger(quantity) ||
      quantity < 1
    ) {
      return res.status(400).json({ message: "Data pesanan tidak valid" });
    }

    // Mengambil data pelanggan dari User Service
    const userResponse = await fetch(`${USER_SERVICE}/users/${userId}`);
    if (!userResponse.ok) {
      return res.status(404).json({ message: "Pelanggan tidak ditemukan" });
    }
    const user = await userResponse.json();

    // Mengambil data sepatu dari Product Service
    const productResponse = await fetch(`${PRODUCT_SERVICE}/products/${productId}`);
    if (!productResponse.ok) {
      return res.status(404).json({ message: "Sepatu tidak ditemukan" });
    }
    const product = await productResponse.json();

    // Memeriksa stok
    if (product.stock < quantity) {
      return res.status(400).json({ message: "Stok sepatu tidak mencukupi" });
    }

    const totalPrice = Number(product.price) * quantity;
    const status = "Menunggu pembayaran";

    const [result] = await pool.query(
      `INSERT INTO orders
       (userId, customerName, productId, productName, quantity, totalPrice, status)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [user.id, user.name, product.id, product.name, quantity, totalPrice, status]
    );

    const [rows] = await pool.query("SELECT * FROM orders WHERE id = ?", [
      result.insertId
    ]);

    res.status(201).json({
      message: "Pesanan berhasil dibuat",
      data: rows[0]
    });
  } catch (error) {
    res.status(500).json({
      message: "Gagal membuat pesanan",
      error: error.message
    });
  }
});

// Menampilkan semua pesanan
app.get("/orders", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM orders");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Gagal mengambil data pesanan", error: err.message });
  }
});

// Menampilkan detail pesanan
app.get("/orders/:id", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM orders WHERE id = ?", [
      Number(req.params.id)
    ]);
    if (rows.length === 0) {
      return res.status(404).json({ message: "Pesanan tidak ditemukan" });
    }
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Gagal mengambil detail pesanan", error: err.message });
  }
});

app.listen(3003, () => {
  console.log("Order Service berjalan di port 3003 (MySQL: order_db)");
});