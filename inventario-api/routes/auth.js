import express from "express";
import db from "../db.js";
import crypto from "crypto";

const router = express.Router();

router.post("/login", (req, res) => {
  const { username, password } = req.body;
  const hashed = crypto.createHash("md5").update(password).digest("hex");

  db.query(
    "SELECT * FROM users WHERE username = ? AND password = ?",
    [username, hashed],
    (err, results) => {
      if (err) return res.status(500).send(err);
      if (results.length === 0)
        return res.status(401).json({ message: "Credenciales inválidas" });

      res.json({ message: "Login exitoso", user: results[0] });
    }
  );
});

export default router;
