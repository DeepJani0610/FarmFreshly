import { Link } from "react-router-dom";
import ProductCard from "../../components/ProductCard/ProductCard";
import CategoryCard from "../../components/CategoryCard/CategoryCard";
import { featuredProducts, categories } from "../../data/products";
import "./Home.css";

const features = [
  {
    icon: "🌱",
    title: "100% Organic Products",
    desc: "Every product is certified organic — grown without harmful pesticides or synthetic fertilizers.",
    color: "#e8f5e9",
    accent: "#2e7d32",
  },
  {
    icon: "🚜",
    title: "Direct from Farmers",
    desc: "No middlemen, no markup. We connect you straight to the farmer for the freshest produce.",
    color: "#f1f8e9",
    accent: "#558b2f",
  },
  {
    icon: "⚡",
    title: "Fast & Reliable Delivery",
    desc: "Harvested today, at your door tomorrow. We deliver across 50+ cities in 24 hours.",
    color: "#fff8e1",
    accent: "#f57f17",
  },
];

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Health Enthusiast",
    avatar: "👩",
    text: "The vegetables taste so fresh, like I picked them myself! Switching to FarmFreshly was the best decision for my family.",
  },
  {
    name: "Rahul Mehta",
    role: "Working Professional",
    avatar: "👨‍💼",
    text: "Super convenient. I get my weekly groceries delivered fresh every Monday without stepping out.",
  },
  {
    name: "Ananya Patel",
    role: "Fitness Coach",
    avatar: "💪",
    text: "The quality is unmatched. My clients noticed a difference when I switched to FarmFreshly ingredients.",
  },
];

const Home = () => {
  return (
    <main className="home">
      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-content">
          <span className="hero-badge">🌾 100% Farm Fresh · Organic Certified</span>
          <h1 className="hero-title">
            Fresh from Farm
            <span className="hero-accent"> to Home</span>
          </h1>
          <p className="hero-subtitle">
            Get fresh, organic fruits, vegetables, and dairy directly from
            farmers — without middlemen, without compromise.
          </p>
          <div className="hero-actions">
            <Link to="/shop" className="btn-primary" id="hero-shop-now">
              🛒 Shop Now
            </Link>
            <Link to="/about" className="btn-outline">
              Our Story →
            </Link>
          </div>
          <div className="hero-stats">
            {[
              { v: "500+", l: "Farmer Partners" },
              { v: "50k+", l: "Happy Families" },
              { v: "24hr", l: "Delivery" },
            ].map((s) => (
              <div className="hero-stat" key={s.l}>
                <span className="hero-stat-val">{s.v}</span>
                <span className="hero-stat-lab">{s.l}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-img-card">
            <img
              src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=700&q=80"
              alt="Fresh Farm Produce"
              className="hero-img"
            />
            <div className="hero-img-tag">
              <span>🛡️</span>
              <div>
                <strong>Certified Organic</strong>
                <p>Pesticide-free guarantee</p>
              </div>
            </div>
          </div>
          <div className="hero-float-chip chip1">🍎 Apples from ₹149/kg</div>
          <div className="hero-float-chip chip2">🥛 Fresh Milk ₹65/500ml</div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="features-section">
        <div className="section-wrap">
          <div className="section-head">
            <span className="section-badge">Why FarmFreshly?</span>
            <h2>Pure. Simple. Fresh.</h2>
            <p>Three promises we never break.</p>
          </div>
          <div className="features-grid">
            {features.map((f) => (
              <div
                className="feature-card"
                key={f.title}
                style={{ background: f.color, borderColor: `${f.accent}22` }}
              >
                <span
                  className="feature-icon"
                  style={{ background: `${f.accent}18` }}
                >
                  {f.icon}
                </span>
                <h3 style={{ color: f.accent }}>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section className="categories-section">
        <div className="section-wrap">
          <div className="section-head">
            <span className="section-badge">Browse Categories</span>
            <h2>What Are You Looking For?</h2>
          </div>
          <div className="categories-grid">
            {categories.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section className="featured-section">
        <div className="section-wrap">
          <div className="section-head">
            <span className="section-badge">Freshly Picked</span>
            <h2>Today's Top Picks</h2>
            <p>Handpicked from our best partner farms this morning.</p>
          </div>
          <div className="products-grid">
            {featuredProducts.map((p, i) => (
              <div key={p.id} style={{ animationDelay: `${i * 0.1}s` }}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
          <div className="view-all">
            <Link to="/shop" className="btn-primary">
              View All Products →
            </Link>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="how-section">
        <div className="section-wrap">
          <div className="section-head">
            <span className="section-badge">How It Works</span>
            <h2>Farm to Doorstep in 3 Steps</h2>
          </div>
          <div className="steps-grid">
            {[
              { icon: "🛒", num: "01", title: "Browse & Order", desc: "Choose from 200+ organic products from verified farms." },
              { icon: "🌿", num: "02", title: "Fresh Harvest", desc: "Farmers harvest your order the same morning." },
              { icon: "🚚", num: "03", title: "Doorstep Delivery", desc: "Delivered fresh in eco-friendly packaging within 24hrs." },
            ].map((step) => (
              <div className="step-card" key={step.num}>
                <span className="step-num">{step.num}</span>
                <span className="step-icon">{step.icon}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="testimonials-section">
        <div className="section-wrap">
          <div className="section-head">
            <span className="section-badge">What Customers Say</span>
            <h2>Loved by 50,000+ Families</h2>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((t) => (
              <div className="testimonial-card" key={t.name}>
                <p className="t-text">"{t.text}"</p>
                <div className="t-author">
                  <span className="t-avatar">{t.avatar}</span>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </div>
                </div>
                <div className="t-stars">⭐⭐⭐⭐⭐</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="cta-section">
        <div className="section-wrap">
          <div className="cta-card">
            <span className="cta-emoji">🌾</span>
            <h2>Start Eating Fresh Today</h2>
            <p>
              Join 50,000+ families who've made the switch to farm-fresh
              organic produce.
            </p>
            <Link to="/shop" className="btn-white">
              Shop Fresh Produce →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
