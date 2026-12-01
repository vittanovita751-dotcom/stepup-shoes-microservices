
const express = require("express");
const app = express();

app.use(express.json());

const users = [
  {
    id: 1,
    name: "Andi",
    email: "andi@gmail.com"
  },
  {
    id: 2,
    name: "Budi",
    email: "budi@gmail.com"
  }
];

// Menampilkan semua pelanggan
app.get("/users", (req, res) => {
  res.json(users);
});

// Menampilkan detail pelanggan
app.get("/users/:id", (req, res) => {
  const user = users.find(
    u => u.id === Number(req.params.id)
  );

  if (!user) {
    return res.status(404).json({
      message: "Pelanggan tidak ditemukan"
    });
  }

  res.json(user);
});

// Menambahkan pelanggan
app.post("/users", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      message: "Nama dan email wajib diisi"
    });
  }

  const user = {
    id: users.length
      ? Math.max(...users.map(u => u.id)) + 1
      : 1,
    name,
    email
  };

  users.push(user);

  res.status(201).json({
    message: "Pelanggan berhasil ditambahkan",
    data: user
  });
});

app.listen(3002, () => {
  console.log("User Service berjalan di port 3002");
});
