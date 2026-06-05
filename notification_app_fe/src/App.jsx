import { useState } from "react";
import "./app.css";
import { Log } from "../../loggin_middleware/logger.js";

const DEFAULT_BODY = {
  stack: "backend",
  level: "error",
  package: "handler",
  message: "received string, expected bool"
};

export default function App() {
  const [stack, setStack] = useState(DEFAULT_BODY.stack);
  const [level, setLevel] = useState(DEFAULT_BODY.level);
  const [pkg, setPkg] = useState(DEFAULT_BODY.package);
  const [message, setMessage] = useState(DEFAULT_BODY.message);
  const [response, setResponse] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    setError("");
    setResponse(null);

    try {
      const data = await Log(stack, level, pkg, message);
      setResponse(data);
    } catch (err) {
      setError(err.message || "Request failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="page">
      <main className="card">
        <header>
          <p className="eyebrow">Logger Test Harness</p>
          <h1>Notification log sender</h1>
          <p className="subtext">
            Send a log payload and verify the API response.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="form">
          <label>
            Stack
            <input
              value={stack}
              onChange={(event) => setStack(event.target.value)}
              required
            />
          </label>
          <label>
            Level
            <input
              value={level}
              onChange={(event) => setLevel(event.target.value)}
              required
            />
          </label>
          <label>
            Package
            <input
              value={pkg}
              onChange={(event) => setPkg(event.target.value)}
              required
            />
          </label>
          <label>
            Message
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              required
              rows={3}
            />
          </label>

          <button type="submit" disabled={isLoading}>
            {isLoading ? "Sending..." : "Send log"}
          </button>
        </form>

        <section className="panel">
          <h2>Expected response</h2>
          <pre>{JSON.stringify({
            logID: "a4aad02e-19d0-4153-86d9-58bf55d7c402",
            message: "log created successfully"
          }, null, 2)}</pre>
        </section>

        <section className="panel">
          <h2>Actual response</h2>
          {error ? (
            <p className="error">{error}</p>
          ) : (
            <pre>{response ? JSON.stringify(response, null, 2) : "No response yet."}</pre>
          )}
        </section>
      </main>
    </div>
  );
}
