import { useEffect, useState } from "react";

const API_BASE = import.meta.env.VITE_API_URL || "/api";

function App() {
  const [message, setMessage] = useState("Loading...");
  const [health, setHealth] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${API_BASE}/message`)
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch((err) => setError(err.message));

    fetch(`${API_BASE}/health`)
      .then((res) => res.json())
      .then((data) => setHealth(data))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div style={{ fontFamily: "sans-serif", padding: "2rem" }}>
      <h1>React + Vite / Node.js Test Deployment</h1>
      {error && <p style={{ color: "red" }}>Error reaching server: {error}</p>}
      <p>Server says: {message}</p>
      {health && (
        <p>
          Health: {health.status} (as of {health.timestamp})
        </p>
      )}
    </div>
  );
}

export default App;
