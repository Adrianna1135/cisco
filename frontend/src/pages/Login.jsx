// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";
import logo from "../assets/logo-cisco.png";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // supprime les espaces avant/après
    //const u = username.trim();
    //const p = password.trim();

    //console.log("test login:", u, p); // pour vérifier en console

    // Vérification admin
    if (username === "admin" && password === "@cisco1234") {
      localStorage.setItem("token", "fake-jwt-token");
      //window.location.reload();
      navigate("/dashboard"); // redirection vers dashboard
    } else {
      //alert("Nom d'utilisateur ou mot de passe incorrect");
      const el = document.getElementById("login-error");

      if (el) {
        el.textContent = "Nom d'utilisateur ou mot de passe incorrect";

        el.style.opacity = 1;

        setTimeout(() => (el.style.opacity = 0), 3500);
      } else {
        alert("Nom d'utilisateur ou mot de passe incorrect");
      }
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card card">
        <div className="login-top">
          <img src={logo} alt="logo" />
          <div className="texts">
            <div className="t1">Circonscription Scolaire de Mahajanga I</div>
            <div className="t2">Portail de gestion du personnel</div>
          </div>
        </div>

        <h2
          style={{ color: "var(--blue-main)", marginBottom: 12, fontSize: 20 }}
        >
          Connexion
        </h2>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <input
              type="text"
              placeholder="Nom d'utilisateur"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div
            id="login-error"
            className="small"
            style={{ color: "#C62828", opacity: 0, transition: "opacity .25s" }}
          />

          <div className="form-actions">
            <button className="btn" type="submit">
              Se connecter
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
