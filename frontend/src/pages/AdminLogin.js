import { useState } from "react";

function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (username === "admin" && password === "admin123") {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", "admin");
      window.location.href = "/admin";
    } else {
      setError("Invalid admin credentials");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Admin Login</h2>

        <div style={styles.demoBox}>
          <p style={styles.demoText}><b>Demo Credentials</b></p>
          <p style={styles.demoText}>admin / admin123</p>
        </div>

        <form onSubmit={handleLogin}>
          <input
            style={styles.input}
            placeholder="Admin Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <input
            style={styles.input}
            type="password"
            placeholder="Admin Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p style={styles.error}>{error}</p>}

          <button style={styles.button} type="submit">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;

/* 🎨 STYLING (Brown Tone) */
const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5ebe0", // light brown background
  },
  card: {
    width: "360px",
    padding: "25px",
    borderRadius: "10px",
    backgroundColor: "#fffaf3",
    boxShadow: "0 8px 20px rgba(92, 64, 51, 0.3)",
  },
  heading: {
    textAlign: "center",
    color: "#5c4033",
    marginBottom: "15px",
  },
  demoBox: {
    backgroundColor: "#efe1d1",
    padding: "10px",
    borderRadius: "6px",
    marginBottom: "15px",
    textAlign: "center",
  },
  demoText: {
    margin: "2px",
    color: "#5c4033",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "12px",
    borderRadius: "5px",
    border: "1px solid #c2a385",
    outline: "none",
  },
  button: {
    width: "100%",
    padding: "10px",
    backgroundColor: "#8b5e3c",
    color: "#ffffff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  error: {
    color: "red",
    textAlign: "center",
    marginBottom: "10px",
  },
};
