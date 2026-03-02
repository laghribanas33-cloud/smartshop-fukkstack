import React, { useEffect, useState } from "react";
import API from "../services/api";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./ProductsPage.css";

const ProductsPage = () => {

  const navigate = useNavigate();
  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");

  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    stock: "",
    categoryId: ""
  });

const getProductImage = (product) => {

  if (!product?.name) 
    return "https://images.unsplash.com/photo-1517336714731-489689fd1ca8";

  const name = product.name.toLowerCase();

  if (name.includes("airpods"))
    return "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434";

  if (name.includes("headphone") || name.includes("audio"))
    return "https://images.unsplash.com/photo-1518441902117-6db8caa0d3b9";

  if (name.includes("iphone"))
    return "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9";

  if (name.includes("samsung"))
    return "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf";

  if (name.includes("laptop"))
    return "https://images.unsplash.com/photo-1517336714731-489689fd1ca8";

  if (name.includes("watch"))
    return "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b";

  return "https://images.unsplash.com/photo-1498049794561-7780e7231661";
};
  // ================= LOAD DATA =================
  const loadProducts = async () => {
    try {
      setLoading(true);
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const res = await API.get("/categories");
      setCategories(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, []);

  // ================= ADMIN ACTIONS =================
  const addProduct = async () => {

    if (!newProduct.name.trim()) {
      alert("Nom requis !");
      return;
    }

    if (!newProduct.categoryId) {
      alert("Choisis une catégorie !");
      return;
    }

    try {

      await API.post("/products", {
        name: newProduct.name,
        price: Number(newProduct.price),
        stock: Number(newProduct.stock),
        category: {
          id: Number(newProduct.categoryId)
        }
      });

      loadProducts();

      setNewProduct({
        name: "",
        price: "",
        stock: "",
        categoryId: ""
      });

    } catch (error) {
      console.error(error);
    }
  };

  const updateProduct = async (id) => {
    const name = prompt("Nouveau nom ?");
    const price = prompt("Nouveau prix ?");
    const stock = prompt("Nouveau stock ?");

    try {
      await API.put(`/products/${id}`, {
        name,
        price: Number(price),
        stock: Number(stock)
      });

      loadProducts();
    } catch (error) {
      console.error(error);
    }
  };

  const deleteProduct = async (id) => {
    try {
      await API.delete(`/products/${id}`);
      loadProducts();
    } catch (error) {
      console.error(error);
    }
  };

  const addToCart = async (productId) => {
    try {
      await axios.post(`
        http://localhost:8080/cart/add/${productId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      navigate("/cart");
    } catch (error) {
      console.error(error);
    }
  };

  // ================= RENDER =================
  return (
    <div className="products-layout">

      <div className="products-header">
        <div>
          <h1>Catalogue Produits</h1>
          <p>SmartShop - Anas Laghrib</p>
        </div>

        {role === "ROLE_ADMIN" && (
          <button
            className="admin-dashboard-btn"
            onClick={() => navigate("/admin")}
          >
            👑 Dashboard Admin
          </button>
        )}
      </div>

      <div className="products-topbar">
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">Filtrer par catégorie</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {role === "ROLE_ADMIN" && (
        <div className="admin-product-form">
          <input
            placeholder="Nom produit"
            value={newProduct.name}
            onChange={(e) =>
              setNewProduct({ ...newProduct, name: e.target.value })
            }
          />

          <input
            type="number"
            placeholder="Prix"
            value={newProduct.price}
            onChange={(e) =>
              setNewProduct({ ...newProduct, price: e.target.value })
            }
          />

          <input
            type="number"
            placeholder="Stock"
            value={newProduct.stock}
            onChange={(e) =>
              setNewProduct({ ...newProduct, stock: e.target.value })
            }
          />

          <select
            value={newProduct.categoryId}
            onChange={(e) =>
              setNewProduct({
                ...newProduct,
                categoryId: e.target.value
              })
            }
          >
            <option value="">Choisir catégorie</option>
            {categories.map((cat) => (
              <option key={cat.id} value={String(cat.id)}>
                {cat.name}
              </option>
            ))}
          </select>

          <button className="add-btn" onClick={addProduct}>
            + Ajouter Produit
          </button>
        </div>
      )}

      {loading ? (
        <div className="loading">Chargement...</div>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
            <div className="product-card" key={product.id}>

              <img
                src={getProductImage(product)}
                alt={product.name}
                className="product-image"
              />

              <div className="product-content">
                <h3>{product.name}</h3>
                <p className="category">{product.category?.name}</p>
                <p className="price">{product.price} €</p>
                <p className="stock">Stock : {product.stock}</p>
              </div>

              <div className="product-actions">

                {role?.includes("ROLE_USER") && (
                  product.stock > 0 ? (
                    <button
                      className="cart-btn"
                      onClick={() => addToCart(product.id)}
                    >
                      Ajouter au panier
                    </button>
                  ) : (
                    <button disabled className="out-btn">
                      Rupture
                    </button>
                  )
                )}

                {role?.includes("ROLE_ADMIN") && (
                  <>
                    <button
                      className="edit-btn"
                      onClick={() => updateProduct(product.id)}
                    >
                      Modifier
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteProduct(product.id)}
                    >
                      Supprimer
                    </button>
                  </>
                )}

              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};

export default ProductsPage;