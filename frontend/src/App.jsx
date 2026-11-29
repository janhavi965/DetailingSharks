import { useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

import "./App.css";

function App() {
  const [adminToken, setAdminToken] = useState(() =>
    sessionStorage.getItem("adminToken"),
  );

  const isAdminPage = window.location.pathname.startsWith("/admin");

  const handleLogout = () => {
    sessionStorage.removeItem("adminToken");
    setAdminToken(null);
  };

  // Admin area
  if (isAdminPage) {
    return (
      <main>
        {adminToken ? (
          <AdminDashboard token={adminToken} onLogout={handleLogout} />
        ) : (
          <AdminLogin onLogin={setAdminToken} />
        )}
      </main>
    );
  }

  // Public customer website
  return (
    <>
      <Navbar />

      <main>
        <Home />
      </main>

      <footer className="footer">
        <p>© 2026 The Detailing Sharks Company. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;
