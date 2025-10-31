import express from "express";
import db from "../db.js";

const router = express.Router();

router.get("/", (_, res) => {
  db.query("SELECT * FROM suppliers", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

router.post("/", (req, res) => {
  const { name, contact, phone, email } = req.body;
  db.query(
    "INSERT INTO suppliers (name, contact, phone, email) VALUES (?,?,?,?)",
    [name, contact, phone, email],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json({ id: result.insertId, message: "Proveedor agregado" });
    }
  );
});

router.put("/:id", (req, res) => {
  const { name, contact, phone, email } = req.body;
  db.query(
    "UPDATE suppliers SET name=?, contact=?, phone=?, email=? WHERE id=?",
    [name, contact, phone, email, req.params.id],
    err => {
      if (err) return res.status(500).send(err);
      res.json({ message: "Proveedor actualizado" });
    }
  );
});

router.delete("/:id", (req, res) => {
  db.query("DELETE FROM suppliers WHERE id=?", [req.params.id], err => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Proveedor eliminado" });
  });
});

export default router;
