import { useState } from "react";
import { login, register, confirmUser } from "./services/cognito";

function App() {
  const [view, setView] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");

  const handleRegister = async () => {
    try {
      await register(email, password);
      alert("Código enviado al correo 📩");
      setView("confirm");
    } catch (err) {
      alert(err.message);
    }
  };

  const handleConfirm = async () => {
    try {
      await confirmUser(email, code);
      alert("Usuario confirmado 😎");
      setView("login");
    } catch (err) {
      alert(err.message);
    }
  };

  const handleLogin = async () => {
    try {
      await login(email, password);
      alert("Login exitoso 🔥");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial"
      }}
    >
      <div
        style={{
          width: "350px",
          background: "#1e1e2f",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0px 10px 30px rgba(0,0,0,0.5)",
          color: "#fff"
        }}
      >
        {/* LOGIN */}
        {view === "login" && (
          <>
            <h2 style={{ textAlign: "center" }}>Bienvenido 👋</h2>
            <p style={{ textAlign: "center", color: "#aaa" }}>
              Inicia sesión para continuar
            </p>

            <input
              style={inputStyle}
              placeholder="Correo"
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              style={inputStyle}
              placeholder="Contraseña"
              onChange={(e) => setPassword(e.target.value)}
            />

            <button style={btnPrimary} onClick={handleLogin}>
              Iniciar sesión
            </button>

            <p style={linkText}>
              ¿No tienes cuenta?{" "}
              <span onClick={() => setView("register")} style={link}>
                Regístrate
              </span>
            </p>
          </>
        )}

        {/* REGISTER */}
        {view === "register" && (
          <>
            <h2 style={{ textAlign: "center" }}>Crear cuenta 🚀</h2>

            <input
              style={inputStyle}
              placeholder="Correo"
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              style={inputStyle}
              placeholder="Contraseña"
              onChange={(e) => setPassword(e.target.value)}
            />

            <button style={btnSuccess} onClick={handleRegister}>
              Registrarme
            </button>

            <p style={linkText}>
              <span onClick={() => setView("login")} style={link}>
                ← Volver al login
              </span>
            </p>
          </>
        )}

        {/* CONFIRM */}
        {view === "confirm" && (
          <>
            <h2 style={{ textAlign: "center" }}>Verifica tu cuenta 📩</h2>
            <p style={{ textAlign: "center", color: "#aaa" }}>
              Ingresa el código enviado a tu correo
            </p>

            <input
              style={inputStyle}
              placeholder="Código de verificación"
              onChange={(e) => setCode(e.target.value)}
            />

            <button style={btnWarning} onClick={handleConfirm}>
              Confirmar cuenta
            </button>
          </>
        )}
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "15px",
  borderRadius: "8px",
  border: "none",
  outline: "none",
  background: "#2c2c3e",
  color: "#fff"
};

const btnPrimary = {
  width: "100%",
  padding: "12px",
  marginTop: "20px",
  borderRadius: "8px",
  border: "none",
  background: "#4facfe",
  color: "#fff",
  cursor: "pointer",
  fontWeight: "bold"
};

const btnSuccess = {
  ...btnPrimary,
  background: "#00c853"
};

const btnWarning = {
  ...btnPrimary,
  background: "#ff9800"
};

const linkText = {
  marginTop: "15px",
  textAlign: "center",
  fontSize: "14px",
  color: "#aaa"
};

const link = {
  color: "#4facfe",
  cursor: "pointer",
  fontWeight: "bold"
};

export default App;
