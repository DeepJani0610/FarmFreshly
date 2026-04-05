import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../../components/ProductCard/ProductCard";
import { products } from "../../data/products";
import "./Shop.css";

const filterOptions = [
  { value: "all", label: "All Products", emoji: "🌾" },
  { value: "fruits", label: "Fruits", emoji: "🍎" },
  { value: "vegetables", label: "Vegetables", emoji: "🥦" },
  { value: "dairy", label: "Dairy", emoji: "🥛" },
];

const sortOptions = [
  { value: "default", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

const SkeletonCard = () => (
  <div className="skeleton-card">
    <div className="sk-img shimmer" />
    <div className="sk-body">
      <div className="sk-line shimmer" style={{ width: "60%" }} />
      <div className="sk-line shimmer" style={{ width: "80%" }} />
      <div className="sk-line shimmer" style={{ width: "45%" }} />
      <div className="sk-line shimmer" style={{ width: "70%" }} />
      <div className="sk-btn shimmer" />
    </div>
  </div>
);

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeFilter, setActiveFilter] = useState(
    searchParams.get("category") || "all"
  );
  const [sortBy, setSortBy] = useState("default");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat) setActiveFilter(cat);
  }, [searchParams]);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, [activeFilter]);

  const handleFilterChange = (f) => {
    setActiveFilter(f);
    if (f === "all") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", f);
    }
    setSearchParams(searchParams);
  };

  const filteredProducts = products
    .filter((p) => {
      const matchCat = activeFilter === "all" || p.category === activeFilter;
      const matchSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.farm.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

  return (
    <main className="shop">
      {/* Hero */}
      <section className="shop-hero">
        <div className="shop-hero-bg" />
        <div className="shop-hero-content">
          <span className="section-badge">🌾 200+ Organic Products</span>
          <h1>Our Fresh Market</h1>
          <p>Directly from 500+ partner farms, delivered to your door.</p>

          <div className="shop-search-wrap">
            <span className="shop-search-icon">🔍</span>
            <input
              type="text"
              className="shop-search"
              placeholder="Search products or farms..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button className="shop-search-clear" onClick={() => setSearch("")}>✕</button>
            )}
          </div>
        </div>
      </section>

      {/* Body */}
      <div className="shop-body">
        {/* Toolbar */}
        <div className="shop-toolbar">
          <div className="filter-chips">
            {filterOptions.map((f) => (
              <button
                key={f.value}
                className={`filter-chip ${activeFilter === f.value ? "active" : ""}`}
                onClick={() => handleFilterChange(f.value)}
                id={`filter-${f.value}`}
              >
                {f.emoji} {f.label}
              </button>
            ))}
          </div>

          <div className="toolbar-right">
            <span className="results-info">
              {loading ? "Loading..." : `${filteredProducts.length} products`}
            </span>
            <select
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              {sortOptions.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="shop-grid">
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="shop-empty">
            <span>🌱</span>
            <h3>No products found</h3>
            <p>Try adjusting your search or filter.</p>
            <button
              className="btn-primary"
              onClick={() => { setSearch(""); handleFilterChange("all"); }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="shop-grid">
            {filteredProducts.map((p, i) => (
              <div key={p.id} style={{ animationDelay: `${i * 0.06}s` }}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default Shop;
