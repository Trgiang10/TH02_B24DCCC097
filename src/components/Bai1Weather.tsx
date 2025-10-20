import React from "react";
import { useState } from "react";
import axios from "axios";

type WeatherResponse = {
  current_condition?: Array<{
    temp_C?: string;
    weatherDesc?: Array<{ value?: string }>;
  }>;
};

export default function Bai1Weather() {
  const [city, setCity] = useState("");            
  const [tempC, setTempC] = useState<string | null>(null);
  const [desc, setDesc] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const fetchWeather = async () => {
    const q = city.trim();
    if (!q) return;
    setLoading(true);
    setErr(null);
    setHasSearched(true);
    setTempC(null);
    setDesc(null);

    try {
      const url = `https://wttr.in/${encodeURIComponent(q)}?format=j1`;
      const { data } = await axios.get<WeatherResponse>(url);
      const cc = data.current_condition?.[0];
      setTempC(cc?.temp_C ?? null);
      setDesc(cc?.weatherDesc?.[0]?.value ?? null);
    } catch {
      setErr("Không lấy được dữ liệu thời tiết. Hãy thử lại.");
    } finally {
      setLoading(false);
    }
  };

  const onKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === "Enter") fetchWeather(); 
  };

  return (
    <div style={{ background: "#fff", padding: 24, borderRadius: 12, boxShadow: "0 2px 12px rgba(0,0,0,.08)" }}>
      <h2 style={{ marginTop: 0 }}>Thời tiết</h2>

      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <input
          value={city}
          onChange={(e) => setCity((e.target as HTMLInputElement).value)}
          onKeyDown={onKeyDown}
          placeholder="Nhập tên thành phố..."
          style={{ padding: 8, border: "1px solid #ccc", borderRadius: 6 }}
        />
        <button
          onClick={fetchWeather}
          disabled={!city.trim() || loading}
          style={{
            padding: "8px 12px",
            borderRadius: 6,
            background: !city.trim() || loading ? "#90caf9" : "#1976d2",
            color: "#fff",
            cursor: !city.trim() || loading ? "not-allowed" : "pointer",
            border: "none",
          }}
        >
          {loading ? "Đang xem..." : "Xem"}
        </button>
      </div>

      {}
      {hasSearched && (
        <div style={{ marginTop: 16 }}>
          {err && <p style={{ color: "crimson" }}>{err}</p>}

          {!err && tempC !== null && (
            <>
              <h3 style={{ margin: "12px 0 4px" }}>Nhiệt độ: {tempC}°C</h3>
              <p style={{ margin: 0 }}>{desc}</p>
            </>
          )}

          {!err && tempC === null && !loading && (
            <p>Không tìm thấy dữ liệu cho thành phố này.</p>
          )}
        </div>
      )}
    </div>
  );
}
