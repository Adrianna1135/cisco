import db from "../db.js";

// GET tous les personnels
const getAllPersonnels = async (req, res) => {
  try {
    const sql = "SELECT * FROM personnels";

    const [rows] = await db.execute(sql);

    res
      .status(200)
      .json({ success: true, nbItems: rows.length, results: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET a personnel by id
const getPersonnel = async (req, res) => {
  try {
    const id = req.params.id;
    const sql = "SELECT * FROM personnels WHERE id=?";

    const [rows] = await db.execute(sql, [id]);

    res
      .status(200)
      .json({ success: true, nbItems: rows.length, results: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST ajouter un personnel
const createPersonnel = async (req, res) => {
  try {
    const { nom, prenom, adresse, fonction, contact, date_embauche } = req.body;
    const sql =
      "INSERT INTO personnels (nom, prenom, adresse, fonction, contact, date_embauche) VALUES (?, ?, ?, ?, ?, ?)";

    const [rows] = await db.execute(sql, [
      nom,
      prenom,
      adresse || "",
      fonction,
      //email || "",
      contact || "",
      date_embauche || null,
    ]);

    const resultId = rows.insertId;

    const [createdPerson] = await db.execute(
      "SELECT * FROM personnels WHERE id = ?",
      [resultId]
    );

    res.status(201).json({
      success: true,
      nbItems: createdPerson.length,
      results: createdPerson[0],
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// PUT modifier un personnel
const updatePersonnel = async (req, res) => {
  try {
    const id = req.params.id;
    const { nom, prenom, fonction, adresse, contact, date_embauche } = req.body;
    const sql =
      "UPDATE personnels SET nom=?, prenom=?, adresse=?, fonction=?, contact=?, date_embauche=? WHERE id=?";

    const [rows] = await db.execute(sql, [
      nom,
      prenom,
      adresse,
      fonction,
      contact,
      date_embauche,
      id,
    ]);

    res
      .status(200)
      .json({ success: true, nbItems: rows.length, results: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE un personnel
const deletePersonnel = async (req, res) => {
  try {
    const id = req.params.id;
    const sql = "DELETE FROM personnels WHERE id=?";

    const [rows] = await db.execute(sql, [id]);
    res
      .status(200)
      .json({ success: true, nbItems: rows.length, results: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export {
  getAllPersonnels,
  createPersonnel,
  updatePersonnel,
  deletePersonnel,
  getPersonnel,
};
