import mysql from "mysql2";

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "inventario_db"
});

connection.connect(err => {
  if (err) throw err;
  console.log("Conectado a MySQL");
});

export default connection;
