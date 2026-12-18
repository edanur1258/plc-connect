import { useEffect, useState } from "react";
type ConnectionResult = {
  status: "idle" | "connecting" | "online" | "error";
  message: string;
};

const initialResult: ConnectionResult = {
  status: "idle",
  message: "Bağlı değil",
};

export default function App() {
  const [ip, setIp] = useState("");
  const [result, setResult] = useState(initialResult);
  const isConnected = result.status === "online";
  const isConnecting = result.status === "connecting";

  useEffect(() => {
    if (!isConnecting) {
      return;
    }

    const address = ip.trim();

    const timerId = window.setTimeout(() => {
      if (address === "192.168.1.166") {
        setResult({ status: "online", message: `PLC çevrimiçi · ${address}` });
        return;
      }

      setResult({
        status: "error",
        message: `Bağlantı başarısız. ${address} adresinde PLC bulunamadı.`,
      });
    }, 600);

    return () => window.clearTimeout(timerId);
  }, [isConnecting, ip]);

  function connect() {
    if (ip.trim() === "") {
      setResult({ status: "error", message: "Lütfen bir IP adresi girin." });
      return;
    }

    setResult({ status: "connecting", message: "Bağlanılıyor…" });
  }

  function disconnect() {
    setResult(initialResult);
  }

  return (
    <main>
      <h1>PLC Bağlantı Simülatörü</h1>

      <label htmlFor="plc-ip">PLC IP adresi</label>
      <input
        id="plc-ip"
        type="text"
        placeholder="192.168.1.166"
        value={ip}
        disabled={isConnected || isConnecting}
        onChange={(event) => {
          setIp(event.target.value);
          setResult(initialResult);
        }}
      />

      <button
        type="button"
        onClick={isConnected ? disconnect : connect}
        disabled={isConnecting}
      >
        {isConnecting
          ? "Bağlanılıyor…"
          : isConnected
            ? "Bağlantıyı kes"
            : "Bağlan"}
      </button>

      <p role="status" data-status={result.status}>
        {result.message}
      </p>
    </main>
  );
}
