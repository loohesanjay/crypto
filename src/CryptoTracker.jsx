import { useEffect, useState } from "react";

function CryptoTracker({ darkMode }) {
  const [price, setPrice] = useState(null);

  // Fetch Bitcoin price every 5 seconds
  useEffect(() => {
    const fetchPrice = async () => {
      try {
        const res = await fetch(
          "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd"
        );
        const data = await res.json();
        setPrice(data.bitcoin.usd);
      } catch (e) {
        console.error("Error fetching price:", e);
      }
    };

    fetchPrice();
    const interval = setInterval(fetchPrice, 5000);
    return () => clearInterval(interval);
  }, []);

  const cardStyle = {
    backgroundColor: darkMode ? "#1f1f1f" : "#ffffff",
    padding: "30px",
    borderRadius: "15px",
    boxShadow: darkMode
      ? "0 4px 20px rgba(0,0,0,0.7)"
      : "0 4px 20px rgba(0,0,0,0.1)",
    maxWidth: "400px",
    margin: "0 auto",
    textAlign: "center",
    transition: "all 0.3s",
  };

  const priceStyle = {
    fontSize: "3rem",
    fontWeight: "bold",
    marginTop: "20px",
  };

  return (
    <div style={cardStyle}>
      <h2 style={{ fontSize: "1.5rem" }}>Bitcoin Price</h2>
      {price !== null ? (
        <p style={priceStyle}>${price}</p>
      ) : (
        <p style={{ fontSize: "1.2rem" }}>Loading...</p>
      )}
    </div>
  );
}

export default CryptoTracker;
