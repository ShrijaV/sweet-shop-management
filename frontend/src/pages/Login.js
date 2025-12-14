import { useState } from "react";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const validUser = users.find(
      (u) => u.username === username && u.password === password
    );

    if (validUser) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("username", username);
      alert("Login successful");
      window.location.href = "/sweets";
    } else {
      setError("Invalid username or password");
    }
  };
  const redirect=(e)=>{
    window.location.href = "/register";
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.heading}>User Login</h2>

        <form onSubmit={handleLogin}>
          <div>
            <label style={styles.label}>Username</label>
            <input
              style={styles.input}
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div>
            <label style={styles.label}>Password</label>
            <input
              style={styles.input}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <p style={styles.error}>{error}</p>}

          <button style={styles.button} type="submit">
            Login
          </button>
          <p onClick={redirect} style={styles.linkText}>Do not have account? Register here</p>
        </form>
      </div>
    </div>
  );
}

export default Login;

/* 🎨 STYLING — Green Theme */
const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#e8f5e9", // light green
  },
  card: {
    width: "360px",
    padding: "25px",
    borderRadius: "10px",
    backgroundColor: "#ffffff",
    boxShadow: "0 8px 20px rgba(56, 142, 60, 0.3)",
  },
  heading: {
    textAlign: "center",
    color: "#2e7d32",
    marginBottom: "20px",
  },
  label: {
    color: "#2e7d32",
    fontWeight: "bold",
    display: "block",
    marginBottom: "5px",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "5px",
    border: "1px solid #81c784",
    outline: "none",
  },
  button: {
    width: "100%",
    padding: "10px",
    backgroundColor: "#43a047",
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
  linkText: {
    marginTop: "20px",
    textAlign: "center",
    color: "#2e7d32",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    userSelect: "none",
    },
};
