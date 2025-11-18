import db from "../db.js";

// GET tous les personnels
const getAllConges = async (req, res) => {
  try {
    const sql = "SELECT * FROM conges";

    const [rows] = await db.execute(sql);

    res
      .status(200)
      .json({ success: true, nbItems: rows.length, results: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET a conge by id
const getConge = async (req, res) => {
  try {
    const id = req.params.id;
    const sql = "SELECT * FROM conges WHERE id=?";

    const [rows] = await db.execute(sql, [id]);

    res
      .status(200)
      .json({ success: true, nbItems: rows.length, results: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST ajouter un conge
const createConge = async (req, res) => {
  try {
    const {
      type: id_type_conge,
      nom: id_personnel,
      start_date,
      end_date,
      duration,
      statut,
    } = req.body;
    const sql =
      "INSERT INTO conges (id_type_conge, id_personnel, start_date, end_date, duration, status) VALUES (?, ?, ?, ?, ?, ?)";

    const [rows] = await db.execute(sql, [
      id_type_conge,
      id_personnel,
      start_date,
      end_date,
      //email || "",
      duration,
      statut,
    ]);

    const resultId = rows.insertId;

    const [createdPerson] = await db.execute(
      "SELECT * FROM conges WHERE id = ?",
      [resultId]
    );

    /* Map createdPerson into */

    /* JSON return object
        {
            type: 1,
            nom: 13,
            start_date: "",
            end_date: "",
            duration: 2,
            statut: "a"
        }
    */

    res.status(201).json({
      success: true,
      nbItems: createdPerson.length,
      results: createdPerson[0],
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// PUT modifier un conge
const updateConge = async (req, res) => {
  try {
    const id = req.params.id;
    const {
      id_type_conge,
      id_personnel,
      start_date,
      end_date,
      duration,
      status,
    } = req.body;
    const sql =
      "UPDATE conges SET id_type_conge=?, id_personnel=?, start_date=?, end_date=?, duration=?, status=? WHERE id=?";

    const [rows] = await db.execute(sql, [
      id_type_conge,
      id_personnel,
      start_date,
      end_date,
      //email || "",
      duration,
      status,
      id,
    ]);

    res
      .status(200)
      .json({ success: true, nbItems: rows.length, results: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE un conge
const deleteConge = async (req, res) => {
  try {
    const id = req.params.id;
    const sql = "DELETE FROM conges WHERE id=?";

    const [rows] = await db.execute(sql, [id]);
    res
      .status(200)
      .json({ success: true, nbItems: rows.length, results: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export { getAllConges, createConge, updateConge, deleteConge, getConge };
