
const express = require("express");
const path = require("path");
const {
  createProxyMiddleware
} = require("http-proxy-middleware");

const app = express();

// Menampilkan halaman website
app.use(express.static(path.join(__dirname, "public")));

// Product Service
app.use(
  "/products",
  createProxyMiddleware({
    target: "http://localhost:3001",
    changeOrigin: true,
    pathRewrite: {
      "^/": "/products/"
    }
  })
);

// User Service
app.use(
  "/users",
  createProxyMiddleware({
    target: "http://localhost:3002",
    changeOrigin: true,
    pathRewrite: {
      "^/": "/users/"
    }
  })
);

// Order Service
app.use(
  "/orders",
  createProxyMiddleware({
    target: "http://localhost:3003",
    changeOrigin: true,
    pathRewrite: {
      "^/": "/orders/"
    }
  })
);

// Halaman informasi API
app.get("/api", (req, res) => {
  res.json({
    message: "StepUp Shoes API Gateway",
    services: [
      "/products",
      "/users",
      "/orders"
    ]
  });
});

app.listen(3000, () => {
  console.log("API Gateway berjalan di port 3000");
});
