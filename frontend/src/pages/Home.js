import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>🍬 Sweet Shop</h1>
        <p style={styles.subtitle}>
          Please choose how you want to continue
        </p>

        <button
          style={styles.userBtn}
          onClick={() => navigate("/login")}
        >
          User Login
        </button>

        <button
          style={styles.adminBtn}
          onClick={() => navigate("/admin-login")}
        >
          Admin Login
        </button>
      </div>
    </div>
  );
}

export default Home;

const styles = {
  page: {
    height: "100vh",
    backgroundColor: "#e8f5e9",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },

  card: {
    width: "360px",
    backgroundColor: "#ffffff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    textAlign: "center",
  },

  title: {
    color: "#2e7d32",
    marginBottom: "10px",
  },

  subtitle: {
    color: "#555",
    marginBottom: "25px",
  },

  userBtn: {
    width: "100%",
    padding: "12px",
    fontSize: "16px",
    backgroundColor: "#43a047",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginBottom: "15px",
  },

  adminBtn: {
    width: "100%",
    padding: "12px",
    fontSize: "16px",
    backgroundColor: "#1b5e20",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

