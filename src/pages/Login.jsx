import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";
import { toast } from "react-toastify";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(username, password);
    if (success) {
      toast.success(`¡Bienvenido, entrenador ${username}!`);
      navigate("/");
    } else {
      toast.error("Contraseña incorrecta");
    }
  };

  return (
    <div className="container d-flex flex-column align-items-center justify-content-center mt-5">
      
      {/* TÍTULO CON TIPOGRAFÍA POKÉMON */}
      <h1 className="mb-4 pokemon-font text-center">
        Conviértete en Entrenador Pokémon
      </h1>

      <form
        onSubmit={handleSubmit}
        className="w-100"
        style={{ maxWidth: "400px" }}
      >
        <input
          type="text"
          placeholder="Nombre del entrenador"
          className="form-control mb-3"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Contraseña (pikachu)"
          className="form-control mb-3"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="btn btn-success w-100">
          Entrar al Centro de Captura
        </button>
      </form>
    </div>
  );
}

export default Login;
