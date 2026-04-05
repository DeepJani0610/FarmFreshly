import { useState } from "react";
import { useCart } from "../../context/CartContext";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  const { addItem, cart } = useCart();
  const [added, setAdded] = useState(false);

  const inCart = cart.find((i) => i.id === product.id);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="product-card">
      <div className="pc-img-wrap">
        <img
          src={product.image}
          alt={product.name}
          className="pc-img"
          loading="lazy"
        />
        {product.badge && (
          <span className="pc-badge">{product.badge}</span>
        )}
        <span className={`pc-cat-tag cat-${product.category}`}>
          {product.category === "fruits" && "🍎"}
          {product.category === "vegetables" && "🥦"}
          {product.category === "dairy" && "🥛"}
          {" "}{product.category.charAt(0).toUpperCase() + product.category.slice(1)}
        </span>
      </div>

      <div className="pc-body">
        <p className="pc-farm">🌾 {product.farm}</p>
        <h3 className="pc-name">{product.name}</h3>
        <p className="pc-desc">{product.description}</p>

        <div className="pc-footer">
          <div className="pc-price-wrap">
            <span className="pc-price">₹{product.price}</span>
            <span className="pc-unit">{product.unit}</span>
          </div>
          <div className="pc-rating">⭐ {product.rating}</div>
        </div>

        <button
          className={`pc-btn ${added ? "pc-btn--added" : ""} ${inCart ? "pc-btn--inCart" : ""}`}
          onClick={handleAdd}
        >
          {added ? "✓ Added!" : inCart ? `In Cart (${inCart.qty})` : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
