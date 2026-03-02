import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  const categories = [
    {
      name: "Téléphones",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    },
    {
      name: "Ordinateurs",
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
    },
    {
      name: "Gaming",
      image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7",
    },
    {
      name: "Audio",
      image: "https://images.unsplash.com/photo-1518449038792-9d6b13a0b3d9",
    },
  ];

  return (
    <div className="home">

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            Bienvenue chez <span>SmartShop</span>
          </h1>
          <p>
            L’électronique premium au meilleur prix.
            Qualité. Performance. Design.
          </p>
          <button onClick={() => navigate("/products")}>
            Explorer les produits
          </button>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories">
        <h2>Nos catégories</h2>

        <div className="categories-grid">
          {categories.map((cat, index) => (
            <div
              key={index}
              className="category-card"
              style={{ backgroundImage: `url(${cat.image})` }}
              onClick={() => navigate("/products")}
            >
              <div className="overlay">
                <h3>{cat.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER SIGNATURE */}
      <footer>
        © 2026 SmartShop — Designed by <strong>Anas Laghrib</strong>
      </footer>

    </div>
  );
};

export default Home;