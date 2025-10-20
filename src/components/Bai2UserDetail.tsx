import React from "react";  
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import type { User } from "../types/user";

export default function Bai2UserDetail() {
  const { id } = useParams<{ id: string }>();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data } = await axios.get<User>(`https://jsonplaceholder.typicode.com/users/${id}`);
        setUser(data);
      } catch {
        setErr("Không lấy được chi tiết sinh viên");
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [id]);

  if (loading) return <p>Đang tải...</p>;
  if (err) return <p style={{ color: "crimson" }}>{err}</p>;
  if (!user) return <p>Không có dữ liệu.</p>;

  return (
    <div style={{ background: "#fff", padding: 24, borderRadius: 12, boxShadow: "0 2px 12px rgba(0,0,0,.08)" }}>
      <h2>Chi tiết sinh viên</h2>
      <p><b>Tên:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>
      {user.phone && <p><b>Điện thoại:</b> {user.phone}</p>}
      {user.website && <p><b>Website:</b> {user.website}</p>}
      <p><Link to="/bai2">← Quay lại danh sách</Link></p>
    </div>
  );
}
