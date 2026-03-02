import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./CartPage.css";

export default function CartPage() {

  const [cart, setCart] = useState({ items: [] });
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8080/cart",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setCart(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  // ✅ CORRECTION 1
  const removeItem = async (productId) => {
    try {
      await axios.delete(`
        http://localhost:8080/cart/remove/${productId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      fetchCart();
    } catch (error) {
      console.error(error);
    }
  };
const increase = async (productId) => {
  await axios.put(`
    http://localhost:8080/cart/increase/${productId}`,
    {},
    { headers: { Authorization: `Bearer ${token}`} }
  );
  fetchCart();
};

const decrease = async (productId) => {
  await axios.put(`
    http://localhost:8080/cart/decrease/${productId}`,
    {},
    { headers: { Authorization: `Bearer ${token}` } }
  );
  fetchCart();
};
  const calculateTotal = () => {
    return cart.items.reduce((total, item) => {
      return total + item.product.price * item.quantity;
    }, 0).toFixed(2);
  };

  if (!cart || cart.items.length === 0) {
    return <h2>Votre panier est vide 🛒</h2>;
  }

  return (
    <div className="cart-container">
      <h1>Mon Panier</h1>

      <div className="cart-card">
        {cart.items.map((item) => (
          <div key={item.id} className="cart-item">
            <div className="cart-info">
              <h3>{item.product.name}</h3>
              <p>Prix: €{item.product.price}</p>
              <p>Quantité: {item.quantity}</p>
            </div>

           <div className="cart-actions">

  <div className="quantity-control">
    <button onClick={() => decrease(item.product.id)}>-</button>
    <span>{item.quantity}</span>
<button
  onClick={() => increase(item.product.id)}
  disabled={item.quantity >= item.product.stock}
>
  +
</button>  </div>

  <button
    className="delete-btn"
    onClick={() => removeItem(item.product.id)}
  >
    ✕
  </button>

</div>
          </div>
        ))}

        <div className="cart-total">
          <h2>Total Général: €{calculateTotal()}</h2>
          <button
  className="checkout-btn"
  onClick={() => navigate("/checkout")}
>
  Procéder au paiement
</button>
        </div>
      </div>
    </div>
  );
}