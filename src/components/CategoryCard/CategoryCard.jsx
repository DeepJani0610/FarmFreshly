import { Link } from "react-router-dom";
import "./CategoryCard.css";

const CategoryCard = ({ category }) => {
  return (
    <Link
      to={`/shop?category=${category.id}`}
      className="cat-card"
      id={`cat-${category.id}`}
    >
      <div className="cat-img-wrap">
        <img src={category.image} alt={category.label} className="cat-img" />
        <div className="cat-overlay" />
      </div>
      <div className="cat-content">
        <span className="cat-emoji">{category.emoji}</span>
        <h3 className="cat-label">{category.label}</h3>
        <p className="cat-count">{category.count} products</p>
        <span className="cat-arrow">Shop Now →</span>
      </div>
    </Link>
  );
};

export default CategoryCard;
