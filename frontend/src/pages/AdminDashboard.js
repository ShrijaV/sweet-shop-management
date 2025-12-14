import { useEffect, useState } from "react";

function AdminDashboard() {
  const [sweets, setSweets] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [editId, setEditId] = useState(null);

  // 🔐 Protect route
  useEffect(() => {
    if (localStorage.getItem("role") !== "admin") {
      window.location.href = "/admin-login";
    }
    fetchSweets();
  }, []);

  const fetchSweets = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/sweets/");
    const data = await res.json();
    setSweets(data);
  };

  // ➕ Add or ✏️ Update sweet
  const handleSubmit = async () => {
    const url = editId
      ? `http://127.0.0.1:8000/api/sweets/${editId}/`
      : "http://127.0.0.1:8000/api/sweets/";

    const method = editId ? "PUT" : "POST";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, price, quantity }),
    });

    setName("");
    setPrice("");
    setQuantity("");
    setEditId(null);
    fetchSweets();
  };

  // ✏️ Edit
  const handleEdit = (sweet) => {
    setEditId(sweet.id);
    setName(sweet.name);
    setPrice(sweet.price);
    setQuantity(sweet.quantity);
  };

  // 🗑 Delete
  const handleDelete = async (id) => {
    await fetch(`http://127.0.0.1:8000/api/sweets/${id}/`, {
      method: "DELETE",
    });
    fetchSweets();
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Admin Dashboard</h2>

        <h3 style={styles.subHeading}>
          {editId ? "Update Sweet" : "Add Sweet"}
        </h3>

        <input
          style={styles.input}
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          style={styles.input}
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <input
          style={styles.input}
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />

        <button style={styles.primaryButton} onClick={handleSubmit}>
          {editId ? "Update" : "Add"}
        </button>

        <hr style={styles.divider} />

        <h3 style={styles.subHeading}>All Sweets</h3>

        <ul style={styles.list}>
          {sweets.map((s) => (
            <li key={s.id} style={styles.listItem}>
              <span>
                <b>{s.name}</b> – ₹{s.price} (Qty: {s.quantity})
              </span>
              <div>
                <button
                  style={styles.editButton}
                  onClick={() => handleEdit(s)}
                >
                  Edit
                </button>
                <button
                  style={styles.deleteButton}
                  onClick={() => handleDelete(s.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default AdminDashboard;

/* 🎨 STYLING — Brown theme (matches Admin Login) */
const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f5ebe0",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "700px",
    backgroundColor: "#fffaf3",
    padding: "25px",
    borderRadius: "10px",
    boxShadow: "0 8px 20px rgba(92, 64, 51, 0.3)",
  },
  heading: {
    textAlign: "center",
    color: "#5c4033",
    marginBottom: "20px",
  },
  subHeading: {
    color: "#8b5e3c",
    marginBottom: "10px",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "5px",
    border: "1px solid #c2a385",
    outline: "none",
  },
  primaryButton: {
    width: "100%",
    padding: "10px",
    backgroundColor: "#8b5e3c",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    fontWeight: "bold",
    cursor: "pointer",
    marginBottom: "20px",
  },
  divider: {
    border: "1px solid #e0c9a6",
    margin: "20px 0",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  listItem: {
    backgroundColor: "#efe1d1",
    padding: "10px",
    borderRadius: "6px",
    marginBottom: "10px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  editButton: {
    marginRight: "8px",
    backgroundColor: "#a47148",
    color: "#fff",
    border: "none",
    padding: "6px 10px",
    borderRadius: "4px",
    cursor: "pointer",
  },
  deleteButton: {
    backgroundColor: "#5c4033",
    color: "#fff",
    border: "none",
    padding: "6px 10px",
    borderRadius: "4px",
    cursor: "pointer",
  },
};
