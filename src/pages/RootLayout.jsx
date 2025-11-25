import React from "react";
import { Outlet, Link } from "react-router-dom";

export default function RootLayout() {
  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 20 }}>
      <nav style={{ marginBottom: 20 }}>
        <Link to="/" style={{ marginRight: 12 }}>
          Login
        </Link>
        <Link to="/dashboard">Dashboard</Link>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
