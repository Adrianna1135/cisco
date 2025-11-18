import db from "../db.js";

// GET tous les personnels
const getAllTypeConges = async (req, res) => {
  try {
    const sql = "SELECT * FROM type_conges";

    const [rows] = await db.execute(sql);

    res
      .status(200)
      .json({ success: true, nbItems: rows.length, results: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export { getAllTypeConges };
