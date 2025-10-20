import React from "react";  
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import type { User } from "../types/user";

export default function Bai2Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const { data } = await axios.get<User[]>("https://jsonplaceholder.typicode.com/users");
        setUsers(data);
      } catch {
        setErr("Không lấy được danh sách sinh viên");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  if (loading) return <p>Đang tải...</p>;
  if (err) return <p style={{ color: "crimson" }}>{err}</p>;

  return (
    <div style={{ background: "#fff", padding: 24, borderRadius: 12, boxShadow: "0 2px 12px rgba(0,0,0,.08)" }}>
      <h2>Danh sách sinh viên</h2>
      <ul>
        {users.map(u => (
          <li key={u.id}>
            <Link to={`/bai2/${u.id}`}>{u.name}</Link> - {u.email}
          </li>
        ))}
      </ul>
    </div>
  );
}
