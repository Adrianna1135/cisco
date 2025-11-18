import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Personnels.css";

function Personnels() {
  const API_URL = "http://localhost:4000/api/personnels"; // ← backend sur le port 4000

  const [personnels, setPersonnels] = useState([]);
  const [search, setSearch] = useState("");
  const [formVisible, setFormVisible] = useState(false);
  const [currentPersonnel, setCurrentPersonnel] = useState({
    nom: "",
    prenom: "",
    adresse: "",
    fonction: "",
    //email: "",
    contact: "",
    date_embauche: "",
  });

  // Récupérer tous les personnels
  useEffect(() => {
    fetchPersonnels();
  }, []);

  const fetchPersonnels = () => {
    axios
      .get(API_URL)
      .then((res) => {
        if (res.data.success) {
          setPersonnels(res.data.results);
        }
      })
      .catch((err) => console.log(err));
  };

  const filtered = personnels.filter(
    (p) =>
      p.nom.toLowerCase().includes(search.toLowerCase()) ||
      p.prenom.toLowerCase().includes(search.toLowerCase()) ||
      p.fonction.toLowerCase().includes(search.toLowerCase())
  );

  // Supprimer
  const handleSupprimer = (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer ce personnel ?")) {
      axios
        .delete(`${API_URL}/${id}`)
        .then(() => setPersonnels(personnels.filter((p) => p.id !== id)))
        .catch((err) => console.log(err));
    }
  };

  // Ajouter / Modifier
  const handleSubmit = () => {
    //const { nom, prenom,adresse, fonction,contact, date_embauche } = currentPersonnel;
    const { nom, prenom, fonction } = currentPersonnel;
    //if (!nom || !prenom || !adresse|| !fonction || !contact || !date_embauche||) {
    if (!nom || !prenom || !fonction) {
      alert("Veuillez remplir tous les champs !");
      return;
    }

    if (currentPersonnel.id) {
      // Modifier
      axios
        .put(`${API_URL}/${currentPersonnel.id}`, currentPersonnel)
        .then(() => {
          setPersonnels(
            personnels.map((p) =>
              p.id === currentPersonnel.id ? currentPersonnel : p
            )
          );
          setFormVisible(false);
        })
        .catch((err) => console.log(err));
    } else {
      // Ajouter
      axios
        .post(API_URL, currentPersonnel)
        .then((res) => {
          if (res.data.success) {
            setPersonnels((prevPersonnels) => [
              ...prevPersonnels,
              currentPersonnel,
            ]);
          }
          setFormVisible(false);
        })
        .catch((err) => console.log(err));
    }
  };

  const formatDate = (val) => {
    if (!val) return ""; // si vide ou null → on retourne vide
    return new Date(val).toISOString().split("T")[0];
  };

  return (
    <div className="container">
      {/* En-tête */}
      <div
        className="card official"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2 style={{ margin: 0, color: "var(--blue-main)" }}>
          Gestion du Personnel
        </h2>
        <button
          className="btn btn-alt"
          onClick={() => {
            setCurrentPersonnel({
              nom: "",
              prenom: "",
              adresse: "",
              fonction: "",
              contact: "",
              date_embauche: "",
            });
            setFormVisible(true);
          }}
        >
          + Ajouter
        </button>
      </div>

      {/* Recherche */}
      <div
        className="card"
        style={{ display: "flex", justifyContent: "flex-end" }}
      >
        <input
          type="text"
          placeholder="🔍 Rechercher un personnel..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
          }}
          style={{
            padding: "10px 14px",
            borderRadius: "8px",
            border: "1px solid rgba(0,0,0,0.15)",
            width: "300px",
            fontSize: "15px",
          }}
        />
      </div>

      {/* Formulaire Ajouter / Modifier */}
      {formVisible && (
        <div
          className="card"
          style={{ margin: "16px 0", padding: "16px", background: "#f9f9f9" }}
        >
          <h3>
            {currentPersonnel.id ? "Modifier Personnel" : "Ajouter Personnel"}
          </h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <input
              type="text"
              placeholder="Nom"
              value={currentPersonnel.nom}
              onChange={(e) =>
                setCurrentPersonnel({
                  ...currentPersonnel,
                  nom: e.target.value,
                })
              }
            />
            <input
              type="text"
              placeholder="Prénom"
              value={currentPersonnel.prenom}
              onChange={(e) =>
                setCurrentPersonnel({
                  ...currentPersonnel,
                  prenom: e.target.value,
                })
              }
            />
            <input
              type="text"
              placeholder="Adresse"
              value={currentPersonnel.adresse}
              onChange={(e) =>
                setCurrentPersonnel({
                  ...currentPersonnel,
                  adresse: e.target.value,
                })
              }
            />
            <input
              type="text"
              placeholder="Fonction"
              value={currentPersonnel.fonction}
              onChange={(e) =>
                setCurrentPersonnel({
                  ...currentPersonnel,
                  fonction: e.target.value,
                })
              }
            />
            <input
              type="text"
              placeholder="Contact"
              value={currentPersonnel.contact}
              onChange={(e) =>
                setCurrentPersonnel({
                  ...currentPersonnel,
                  contact: e.target.value,
                })
              }
            />
            <input
              type="date"
              placeholder="Date d'embauche"
              value={formatDate(currentPersonnel.date_embauche)}
              onChange={(e) =>
                setCurrentPersonnel({
                  ...currentPersonnel,
                  date_embauche: e.target.value,
                })
              }
            />
          </div>
          <div style={{ marginTop: "10px" }}>
            <button className="btn btn-alt" onClick={handleSubmit}>
              {currentPersonnel.id ? "Modifier" : "Ajouter"}
            </button>
            <button
              className="btn btn-danger"
              style={{ marginLeft: "10px" }}
              onClick={() => setFormVisible(false)}
            >
              Annuler
            </button>
          </div>
        </div>
      )}

      {/* Table des personnels */}
      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Prénom</th>
              <th>Adresse</th>
              <th>Fonction</th>
              <th>Contact</th>
              <th>Date d'embauche</th>
              <th style={{ textAlign: "right" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered &&
              filtered.map((p) => {
                console.log("Nom" + p.nom);
                return (
                  <tr key={p.id}>
                    <td>{p.nom}</td>
                    <td>{p.prenom}</td>
                    <td>{p.adresse || "N/A"}</td>
                    <td>{p.fonction}</td>
                    <td>{p.contact || " N/A"}</td>
                    <td>{formatDate(p.date_embauche) || "N/A"}</td>
                    <td style={{ textAlign: "right" }}>
                      <button
                        className="btn btn-alt"
                        style={{ marginRight: "8px" }}
                        onClick={() => {
                          setCurrentPersonnel(p);
                          setFormVisible(true);
                        }}
                      >
                        Modifier
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={() => handleSupprimer(p.id)}
                      >
                        Supprimer
                      </button>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
        {personnels.length === 0 && (
          <div
            style={{ padding: "16px", color: "#6b7886", textAlign: "center" }}
          >
            Aucun personnel trouvé.
          </div>
        )}
      </div>
    </div>
  );
}

export default Personnels;
