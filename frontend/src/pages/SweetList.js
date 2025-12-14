import { useEffect, useState } from "react";

function SweetList() {
  const [sweets, setSweets] = useState([]);
  const [query, setQuery] = useState("");
  const [quantities, setQuantities] = useState({});

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/sweets/")
      .then(res => res.json())
      .then(data => setSweets(data));
  }, []);

  const searchSweets = async () => {
    let url = "http://127.0.0.1:8000/api/sweets/";

    if (query.trim()) {
      url += `?q=${query}`;
    }

    const response = await fetch(url);
    const data = await response.json();
    setSweets(data);
    setQuantities({});
  };

  const handleQtyChange = (id, value) => {
    setQuantities({
      ...quantities,
      [id]: Number(value),
    });
  };

  const calculateTotal = () => {
    let total = 0;
    sweets.forEach((s) => {
      const qty = quantities[s.id] || 0;
      total += qty * s.price;
    });
    return total;
  };

  const handlePurchase = () => {
    const total = calculateTotal();
    if (total === 0) {
      alert("Please select quantity for at least one sweet");
      return;
    }
    alert(`Purchase successful!\nTotal Amount: ₹${total}`);
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.heading}>🍬 Sweet Shop</h2>

        <div style={styles.searchBox}>
          <input
            placeholder="Search by name or price"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={styles.input}
          />
          <button onClick={searchSweets} style={styles.button}>
            Search
          </button>
        </div>

        <ul style={{ listStyle: "none", padding: 0 }}>
          {sweets.map((s) => (
            <li key={s.id} style={styles.card}>
              <b>{s.name}</b> – ₹{s.price}

              <div style={{ marginTop: "10px" }}>
                Quantity:
                <input
                  type="number"
                  min="0"
                  value={quantities[s.id] || ""}
                  onChange={(e) => handleQtyChange(s.id, e.target.value)}
                  style={styles.qtyInput}
                />
              </div>

              {quantities[s.id] > 0 && (
                <div style={styles.itemTotal}>
                  Item Total: ₹{quantities[s.id] * s.price}
                </div>
              )}
            </li>
          ))}
        </ul>

        <hr />

        <h3 style={styles.total}>Total Price: ₹{calculateTotal()}</h3>

        <button style={styles.purchaseBtn} onClick={handlePurchase}>
          Purchase
        </button>
      </div>
    </div>
  );
}

export default SweetList;

/* =======================
   🌿 GREEN THEME STYLES
======================= */

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#e8f5e9",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    width: "420px",
    backgroundColor: "#ffffff",
    padding: "25px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  heading: {
    textAlign: "center",
    color: "#2e7d32",
    marginBottom: "20px",
  },
  searchBox: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    flex: 1,
    padding: "8px",
    borderRadius: "5px",
    border: "1px solid #a5d6a7",
  },
  button: {
    backgroundColor: "#2e7d32",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "5px",
    cursor: "pointer",
  },
  card: {
    border: "1px solid #c8e6c9",
    borderRadius: "8px",
    padding: "12px",
    marginBottom: "12px",
    backgroundColor: "#f1f8e9",
  },
  qtyInput: {
    marginLeft: "10px",
    width: "70px",
    padding: "5px",
    borderRadius: "4px",
    border: "1px solid #81c784",
  },
  itemTotal: {
    marginTop: "6px",
    color: "#1b5e20",
    fontWeight: "bold",
  },
  total: {
    textAlign: "center",
    color: "#2e7d32",
  },
  purchaseBtn: {
    width: "100%",
    padding: "10px",
    fontSize: "16px",
    fontWeight: "bold",
    backgroundColor: "#388e3c",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};
