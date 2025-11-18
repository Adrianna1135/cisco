import pool from "./db.js";
import bcrypt from "bcrypt";

async function seedAdmin() {
  const username = "admin_cisco";
  const plain = "Cisco@2025!";
  const name = "Admin Cisco Mahajanga I";
  const hash = await bcrypt.hash(plain, 10);

  const [rows] = await pool.query("SELECT id FROM users WHERE username = ?", [
    username,
  ]);
  if (rows.length) {
    await pool.query(
      "UPDATE users SET password=?, name=?, role=? WHERE username=?",
      [hash, name, "admin", username]
    );
    console.log("Admin mis à jour.");
  } else {
    await pool.query(
      "INSERT INTO users (username, password, name, role) VALUES (?, ?, ?, ?)",
      [username, hash, name, "admin"]
    );
    console.log("Admin créé.");
  }
  process.exit(0);
}

seedAdmin().catch((err) => {
  console.error(err);
  process.exit(1);
});
