import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./CheckoutPage.css";

function CheckoutPage() {

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [cart, setCart] = useState([]);
  const [paymentData, setPaymentData] = useState({
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: ""
  });

  useEffect(() => {
    axios.get("http://localhost:8080/cart", {
      headers: { Authorization: `Bearer ${token}`}
    })
    .then(res => setCart(res.data.items));
  }, []);

  const total = cart.reduce(
    (sum, item) =>
      sum + item.product.price * item.quantity,
    0
  );

 const handlePayment = async (e) => {
  e.preventDefault();

  await axios.post(
    "http://localhost:8080/orders/checkout",
    {
      fullName: paymentData.cardName,
      paymentMethod: "CARD"
    },
    {
      headers: { Authorization: `Bearer ${token}` }
    }
  );

  navigate("/order-success");
};

  return (
    <div className="checkout-wrapper">

      {/* LEFT SIDE */}
      <div className="summary">
        <h2>🛒 Résumé</h2>

        {cart.map(item => (
          <div key={item.id} className="summary-item">
            <span>{item.product.name}</span>
            <span>x{item.quantity}</span>
            <span>
              {(item.product.price * item.quantity).toFixed(2)} €
            </span>
          </div>
        ))}

        <div className="total">
          Total : {total.toFixed(2)} €
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="payment">

        <div className="card-visual">
          <div className="card-number">
            {paymentData.cardNumber || "•••• •••• •••• ••••"}
          </div>
          <div className="card-name">
            {paymentData.cardName || "Nom du titulaire"}
          </div>
          <div className="card-expiry">
            {paymentData.expiry || "MM/YY"}
          </div>
        </div>

        <form onSubmit={handlePayment}>

          <input
            placeholder="Nom sur la carte"
            onChange={(e) =>
              setPaymentData({
                ...paymentData,
                cardName: e.target.value
              })
            }
          />

          <input
            placeholder="Numéro de carte"
            maxLength="16"
            onChange={(e) =>
              setPaymentData({
                ...paymentData,
                cardNumber: e.target.value.replace(/\D/g, "")
              })
            }
          />

          <input
            placeholder="MM/YY"
            maxLength="5"
            onChange={(e) =>
              setPaymentData({
                ...paymentData,
                expiry: e.target.value
              })
            }
          />

          <input
            placeholder="CVV"
            maxLength="3"
            onChange={(e) =>
              setPaymentData({
                ...paymentData,
                cvv: e.target.value.replace(/\D/g, "")
              })
            }
          />

          <button type="submit">
            Payer {total.toFixed(2)} €
          </button>

        </form>

      </div>

    </div>
  );
}

export default CheckoutPage;