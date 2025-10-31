import express from "express";
import db from "../db.js";

const router = express.Router();

// Obtener todos
router.get("/", (req, res) => {
  db.query("SELECT * FROM products", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// Crear
router.post("/", (req, res) => {
  const { name, description, price, stock, supplier_id } = req.body;
  db.query(
    "INSERT INTO products (name, description, price, stock, supplier_id) VALUES (?,?,?,?,?)",
    [name, description, price, stock, supplier_id],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json({ id: result.insertId, message: "Producto creado" });
    }
  );
});

// Actualizar
router.put("/:id", (req, res) => {
  const { name, description, price, stock, supplier_id } = req.body;
  db.query(
    "UPDATE products SET name=?, description=?, price=?, stock=?, supplier_id=? WHERE id=?",
    [name, description, price, stock, supplier_id, req.params.id],
    err => {
      if (err) return res.status(500).send(err);
      res.json({ message: "Producto actualizado" });
    }
  );
});

// Eliminar
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM products WHERE id=?", [req.params.id], err => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Producto eliminado" });
  });
});

export default router;
