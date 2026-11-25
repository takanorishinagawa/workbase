
"use client";

import { useEffect, useState } from "react";

type HealthResponse = {
  status: string;
};

export default function Home() {
  const [status, setStatus] = useState("確認中...");
  const [error, setError] = useState("");

  useEffect(() => {
    const checkApi = async () => {
      try {
        const response = await fetch(
          "http://localhost:8080/api/health"
        );

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }

        const data: HealthResponse = await response.json();
        setStatus(data.status);
      } catch (err) {
        console.error(err);
        setError("APIとの通信に失敗しました。");
      }
    };

    checkApi();
  }, []);

  return (
    <main style={{ padding: "40px" }}>
      <h1>Workbase</h1>
      <h2>API通信確認</h2>

      {error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : (
        <p>API Status: {status}</p>
      )}
    </main>
  );
}
