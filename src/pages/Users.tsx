import React, { useEffect, useMemo, useState } from "react";
import UserCard from "../components/UserCard";

type ApiUser = {
  id: number;
  name: string;
  username: string;
  email: string;
  company: { name: string };
};

export default function Users() {
  const [users, setUsers] = useState<ApiUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState("");
  const [layout, setLayout] = useState<"compact" | "full">("full");

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        setLoading(true);
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: ApiUser[] = await res.json();
        if (active) setUsers(data);
      } catch (e: unknown) {
        const msg = e instanceof Error ? e.message : "Failed to load users";
        if (active) setError(msg);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return users;
    return users.filter(u => u.name.toLowerCase().includes(q));
  }, [users, filter]);

  return (
    <div style={{ maxWidth: 920, margin: "0 auto", padding: 16 }}>
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
          marginBottom: 16,
        }}
      >
        <h1 style={{ fontSize: 20, margin: 0 }}>Users</h1>
        <div style={{ display: "flex", gap: 12, width: "100%", maxWidth: 520 }}>
          <input
            aria-label="Filter by name"
            placeholder="Filter by name"
            value={filter}
            onChange={e => setFilter(e.target.value)}
            style={{
              flex: 1,
              padding: "10px 12px",
              borderRadius: 10,
              border: "1px solid #e5e7eb",
              fontSize: 14,
            }}
          />
          <select
            aria-label="Layout"
            value={layout}
            onChange={e => setLayout(e.target.value as "compact" | "full")}
            style={{
              padding: "10px 12px",
              borderRadius: 10,
              border: "1px solid #e5e7eb",
              fontSize: 14,
            }}
          >
            <option value="full">Full</option>
            <option value="compact">Compact</option>
          </select>
        </div>
      </header>

      {loading && <p>Loading…</p>}
      {error && <p style={{ color: "#dc2626" }}>Error: {error}</p>}

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: 12,
        }}
      >
        {filtered.map(u => {
          const role = u.company?.name || "Member";
          const status: "active" | "inactive" =
            u.id % 2 === 0 ? "active" : "inactive";
          const avatarUrl = `https://i.pravatar.cc/80?u=${encodeURIComponent(
            u.username || String(u.id)
          )}`;
          return (
            <UserCard
              key={u.id}
              name={u.name}
              role={role}
              status={status}
              avatarUrl={avatarUrl}
              layout={layout}
            />
          );
        })}
      </section>
    </div>
  );
}
