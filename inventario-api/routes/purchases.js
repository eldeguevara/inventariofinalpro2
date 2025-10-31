import express from "express";
import db from "../db.js";

const router = express.Router();

router.get("/", (_, res) => {
  db.query(
    "SELECT p.id, pr.name AS product, s.name AS supplier, p.quantity, p.total, p.purchase_date FROM purchases p JOIN products pr ON p.product_id = pr.id LEFT JOIN suppliers s ON p.supplier_id = s.id ORDER BY p.id DESC",
    (err, results) => {
      if (err) return res.status(500).send(err);
      res.json(results);
    }
  );
});

router.post("/", (req, res) => {
  const { product_id, supplier_id, quantity } = req.body;

  // Obtener precio del producto
  db.query("SELECT price FROM products WHERE id = ?", [product_id], (err, result) => {
    if (err) return res.status(500).send(err);
    if (result.length === 0) return res.status(404).json({ message: "Producto no encontrado" });

    const price = result[0].price;
    const total = price * quantity;

    db.query(
      "INSERT INTO purchases (product_id, supplier_id, quantity, total) VALUES (?,?,?,?)",
      [product_id, supplier_id, quantity, total],
      err2 => {
        if (err2) return res.status(500).send(err2);

        // Actualizar stock
        db.query(
          "UPDATE products SET stock = stock + ? WHERE id = ?",
          [quantity, product_id],
          err3 => {
            if (err3) return res.status(500).send(err3);
            res.json({ message: "Compra registrada y stock actualizado" });
          }
        );
      }
    );
  });
});

export default router;
