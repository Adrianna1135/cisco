import mysql from "mysql2/promise";

// Connexion MySQL
const db = await mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "cisco_mg1",
});

export default db;
