import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AdminDashboard.css";
import AdminUsersTable from "./AdminUsersTable";
import ProductsPage from "./ProductsPage"; 
export default function AdminDashboard() {

  const [dashboard, setDashboard] = useState(null);
  const [users, setUsers] = useState([]);
  const [selected, setSelected] = useState("dashboard");

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchDashboard();
    fetchUsers();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await axios.get("http://localhost:8080/admin/dashboard", {
        headers: { Authorization:` Bearer ${token}` }
      });
      setDashboard(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:8080/admin/users", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteUser = async (id) => {
    const confirmDelete = window.confirm(
      "Êtes-vous sûr de vouloir supprimer cet utilisateur ?"
    );
    if (!confirmDelete) return;

    try {
      await axios.delete(`
        http://localhost:8080/admin/users/${id}`,
        { headers: { Authorization: `Bearer ${token} `} }
      );

      setUsers(prev => prev.filter(user => user.id !== id));

    } catch (err) {
      console.error(err);
    }
  };

  const approveUser = async (id) => {
    try {
      await axios.put(`
        http://localhost:8080/admin/users/${id}/approve`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  const rejectUser = async (id) => {
    try {
      await axios.put(`
        http://localhost:8080/admin/users/${id}/reject`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="layout">

      {/* ===== Sidebar ===== */}
      <aside className="sidebar">
        <h2 className="logo">SmartShop</h2>

        <nav>

          <a
            className={selected === "dashboard" ? "active" : ""}
            onClick={() => setSelected("dashboard")}
          >
            📊 Dashboard
          </a>

          <a
            className={selected === "users" ? "active" : ""}
            onClick={() => setSelected("users")}
          >
            👥 Utilisateurs
          </a>

          <a
            className={selected === "products" ? "active" : ""}
            onClick={() => setSelected("products")}
          >
            📦 Commandes
          </a>
<a
  className={selected === "productPage" ? "active" : ""}
  onClick={() => setSelected("productPage")}
>
  📦 Produits
</a>
          <a
            className={selected === "categories" ? "active" : ""}
            onClick={() => setSelected("categories")}
          >
            🗂 Catégories
          </a>
<div className="dashboard-actions">

</div>
        </nav>
      </aside>

      {/* ===== Main ===== */}
      <main className="main">

        {selected === "dashboard" && (
          <>
            <div className="header">
              <h1>Admin Dashboard</h1>
              <div className="admin-badge">👑 Admin</div>
            </div>

            <div className="stats">
              <div className="stat-card">
                <h4>Utilisateurs</h4>
                <p>{dashboard?.totalUsers || 0}</p>
              </div>

      

              <div className="stat-card">
                <h4>Catégories</h4>
                <p>{dashboard?.totalCategories || 0}</p>
              </div>
            </div>
          </>
        )}

      {selected === "users" && (
  <div className="admin-orders">
    <h2>Liste des utilisateurs</h2>

    <table className="orders-table">
              <thead>
                <tr>
                  <th>Email</th>
                  <th>Nom</th>
                  <th>Rôle</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>

                    <td>{user.email}</td>

                    <td>{user.firstName} {user.lastName}</td>

                    <td>
                      <span
                        className={
                          user.roles && user.roles[0] === "ROLE_ADMIN"
                            ? "role admin"
                            : "role user"
                        }
                      >
                        {user.roles ? user.roles[0] : ""}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`status ${
                          user.status ? user.status.toLowerCase() : ""
                        }`}
                      >
                        {user.status}
                      </span>
                    </td>

                    <td>
                      {user.status === "PENDING" && (
                        <>
                          <button
                            className="approve"
                            onClick={() => approveUser(user.id)}
                          >
                            Approve
                          </button>

                          <button
                            className="reject"
                            onClick={() => rejectUser(user.id)}
                          >
                            Reject
                          </button>
                        </>
                      )}

                      <button
                        className="danger"
                        disabled={user.roles?.includes("ROLE_ADMIN")}
                        onClick={() => deleteUser(user.id)}
                      >
                        Supprimer
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {selected === "products" && (
          <AdminUsersTable />
        )}
{selected === "productPage" && (
  <div className="table-card">
    <ProductsPage />
  </div>
)}
        {selected === "categories" && (
          <div className="table-card">
            <h2>Gestion Catégories</h2>
            <p>Section catégories à développer…</p>
          </div>
        )}

      </main>
    </div>
  );
}