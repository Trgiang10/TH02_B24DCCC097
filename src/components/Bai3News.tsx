import React from "react";   
import { useEffect, useState } from "react";
import axios from "axios";
import type { Article, NewsResponse } from "../types/news";

export default function Bai3News() {
  const [items, setItems] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const { data } = await axios.get<NewsResponse>(
          "https://api.spaceflightnewsapi.net/v4/articles/?limit=10"
        );
        setItems(data.results);
      } catch {
        setErr("Không lấy được tin tức");
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  if (loading) return <p>Đang tải...</p>;
  if (err) return <p style={{ color: "crimson" }}>{err}</p>;

  return (
    <div style={{ background: "#fff", padding: 24, borderRadius: 12, boxShadow: "0 2px 12px rgba(0,0,0,.08)" }}>
      <h2>Tin tức</h2>
      {items.map(n => (
        <article key={n.id} style={{ display: "grid", gridTemplateColumns: "160px 1fr", gap: 16, marginBottom: 24 }}>
          {n.image_url && (
            <img src={n.image_url} alt={n.title} style={{ width: 160, height: 160, objectFit: "cover", borderRadius: 8 }} />
          )}
          <div>
            <h3 style={{ margin: "4px 0 8px" }}>{n.title}</h3>
            {n.summary && <p style={{ marginBottom: 8 }}>{n.summary.slice(0, 180)}{n.summary.length > 180 ? "…" : ""}</p>}
            <p><a href={n.url} target="_blank" rel="noreferrer">Đọc thêm tại nguồn</a></p>
            {n.published_at && <small>Ngày đăng: {new Date(n.published_at).toLocaleDateString()}</small>}
          </div>
        </article>
      ))}
    </div>
  );
}
