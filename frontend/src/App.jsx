import { useEffect, useMemo, useState } from "react";

const fallbackApi = "http://localhost:4000";

export default function App() {
  const [message, setMessage] = useState("Loading backend message...");
  const [error, setError] = useState("");
  const [count, setCount] = useState(0);

  const apiBase = useMemo(() => {
    return import.meta.env.VITE_API_BASE_URL || fallbackApi;
  }, []);

  useEffect(() => {
    async function loadMessage() {
      try {
        const response = await fetch(`${apiBase}/api/message`);
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        const data = await response.json();
        setMessage(data.message);
      } catch (err) {
        setError(err.message);
      }
    }

    loadMessage();
  }, [apiBase]);

  return (
    <main className="page">
      <section className="card">
        <p className="tag">Frontend Service</p>
        <h1>Hello CI/CD is ready</h1>
        <p className="text">You can see this message after deploy on server.</p>
        <p className="text">Backend URL: {apiBase}</p>
        <p className="text">{error ? `Error: ${error}` : message}</p>

        <button className="btn" onClick={() => setCount((v) => v + 1)}>
          Click count: {count}
        </button>
      </section>
    </main>
  );
}
