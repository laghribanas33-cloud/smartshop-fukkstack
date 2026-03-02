import { useEffect, useState } from "react";
import axios from "axios";
import "./AdminUsersTable.css";

function AdminUsersTable() {

  const [orders, setOrders] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios.get("http://localhost:8080/orders/admin/users-orders", {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => {
      console.log("BACKEND DATA:", res.data);

      if (Array.isArray(res.data)) {
        setOrders(res.data);
      } else if (Array.isArray(res.data.content)) {
        setOrders(res.data.content);
      } else {
        setOrders([]);
      }
    })
    .catch(err => console.error(err));
  }, [token]);

  // ✅ Fonction téléchargement PDF
  const downloadInvoice = async (orderId) => {
    try {
      const response = await axios.get(`
        http://localhost:8080/orders/${orderId}/invoice`,
        {
          headers: { Authorization: `Bearer ${token}` },
          responseType: "blob"
        }
      );

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `invoice_${orderId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();

    } catch (error) {
      console.error("Erreur téléchargement:", error);
    }
  };

  return (
    <div className="admin-orders">

      <h2>Commandes des utilisateurs</h2>

      <table className="orders-table">

        <thead>
          <tr>
            <th>Nom</th>
            <th>Email</th>
            <th>Produits</th>
            <th>Total (€)</th>
            <th>Paiement</th>
            <th>Date</th>
            <th>PDF</th>
          </tr>
        </thead>

        <tbody>

          {Array.isArray(orders) && orders.map(order => (
            <tr key={order.id}>

              <td>{order.fullName}</td>

              <td>{order.user?.email}</td>

              <td>
                {Array.isArray(order.items) && order.items.map(item => (
                  <div key={item.id}>
                    {item.product?.name} x {item.quantity} ({item.price}€)
                  </div>
                ))}
              </td>

              <td>{order.totalAmount} €</td>

              <td>{order.paymentMethod}</td>

              <td>
                {order.createdAt &&
                  new Date(order.createdAt).toLocaleString()}
              </td>

              <td>
                <button
                  className="pdf-btn"
                  onClick={() => downloadInvoice(order.id)}
                >
                  📄 PDF
                </button>
              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default AdminUsersTable;