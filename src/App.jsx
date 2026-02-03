import { useState } from "react";
import CryptoTracker from "./CryptoTracker";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const appStyle = {
    backgroundColor: darkMode ? "#121212" : "#f4f4f9",
    color: darkMode ? "#f4f4f9" : "#121212",
    minHeight: "100vh",
    padding: "30px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    transition: "all 0.3s",
  };

  const headerStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "40px",
  };

  const buttonStyle = {
    padding: "10px 20px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    backgroundColor: darkMode ? "#1f1f1f" : "#e0e0e0",
    color: darkMode ? "#f4f4f9" : "#121212",
    fontWeight: "bold",
    transition: "all 0.3s",
  };

  return (
    <div style={appStyle}>
      <header style={headerStyle}>
        <h1 style={{ fontSize: "2.5rem" }}>Crypto Dashboard</h1>
        <button style={buttonStyle} onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </header>

      <CryptoTracker darkMode={darkMode} />
    </div>
  );
}

export default App;
