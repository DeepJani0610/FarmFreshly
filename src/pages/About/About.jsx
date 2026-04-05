import { Link } from "react-router-dom";
import "./About.css";

const values = [
  {
    icon: "🏆",
    title: "Quality",
    desc: "We partner only with certified organic farms, ensuring every product passes our strict quality checks before it reaches you.",
    color: "#e8f5e9",
    accent: "#2e7d32",
  },
  {
    icon: "♻️",
    title: "Sustainability",
    desc: "From eco-friendly packaging to zero-waste delivery routes, we are committed to a greener tomorrow.",
    color: "#f1f8e9",
    accent: "#558b2f",
  },
  {
    icon: "🤝",
    title: "Trust",
    desc: "100% transparent sourcing. You know your farmer, your farm, and exactly how your food was grown.",
    color: "#fff8e1",
    accent: "#f57f17",
  },
];

const targetUsers = [
  { icon: "👨‍👩‍👧‍👦", label: "Health-Conscious Families", desc: "Pure, safe food for every age at your table." },
  { icon: "💼", label: "Working Professionals", desc: "Fresh weekly boxes delivered before you even wake up." },
  { icon: "🏋️", label: "Fitness Enthusiasts", desc: "High-quality proteins, greens, and fruits to fuel performance." },
  { icon: "🏙️", label: "Urban Households", desc: "Farm freshness inside the city — no trips to the market." },
];

const team = [
  { name: "Aryan Gupta", role: "Co-Founder & CEO", emoji: "👨‍🌾", desc: "Ex-IIT grad who left his tech job to fix the broken food supply chain." },
  { name: "Kavya Reddy", role: "Co-Founder & COO", emoji: "👩‍🍳", desc: "Food scientist with 8 years in agri-tech. Passionate about nutrition." },
  { name: "Devraj Singh", role: "Head of Farming Network", emoji: "🌱", desc: "Manages relationships with 500+ verified partner farms." },
];

const About = () => {
  return (
    <main className="about">
      {/* ── HERO ── */}
      <section className="about-hero">
        <div className="about-hero-bg" />
        <div className="about-hero-inner">
          <span className="section-badge">🌿 Our Story</span>
          <h1>
            Farm to Table,
            <br />
            <span className="about-accent">No Detours.</span>
          </h1>
          <p>
            FarmFreshly is an online platform connecting farmers directly to
            consumers, delivering fresh and organic products without
            middlemen — preserving nutrition, supporting farmers, and
            putting real food on your table.
          </p>
          <Link to="/shop" className="btn-primary">
            🛒 Start Shopping
          </Link>
        </div>

        <div className="about-hero-img-side">
          <img
            src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=700&q=80"
            alt="Farmer in field"
            className="about-hero-img"
          />
          <div className="about-hero-stat-badge">
            <span className="ahsb-num">500+</span>
            <span>Farmer Partners</span>
          </div>
        </div>
      </section>

      {/* ── MISSION ── */}
      <section className="mission-section">
        <div className="section-wrap">
          <div className="mission-grid">
            <div className="mission-img-wrap">
              <img
                src="https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?w=650&q=80"
                alt="Fresh vegetables"
                className="mission-img"
              />
            </div>
            <div className="mission-text">
              <span className="section-badge">Our Mission</span>
              <h2>Why We Started FarmFreshly</h2>
              <p>
                India's food supply chain wastes over 40% of produce in
                transit. We set out to solve that. By going direct, we keep
                more money in the farmer's hands, slash waste, and get
                nutritionally dense food to urban families fast.
              </p>
              <p>
                Today we serve 50,000+ households across 20 cities — and
                we're just getting started.
              </p>
              <div className="mission-chips">
                <span className="chip">🌾 Zero Middlemen</span>
                <span className="chip">📦 Eco Packaging</span>
                <span className="chip">🚚 24hr Delivery</span>
                <span className="chip">✅ Certified Organic</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="values-section">
        <div className="section-wrap">
          <div className="section-head">
            <span className="section-badge">Our Values</span>
            <h2>What We Stand For</h2>
          </div>
          <div className="values-grid">
            {values.map((v) => (
              <div
                className="value-card"
                key={v.title}
                style={{ background: v.color, borderColor: `${v.accent}28` }}
              >
                <span
                  className="value-icon"
                  style={{ background: `${v.accent}15` }}
                >
                  {v.icon}
                </span>
                <h3 style={{ color: v.accent }}>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TARGET USERS ── */}
      <section className="users-section">
        <div className="section-wrap">
          <div className="section-head">
            <span className="section-badge">Who We Serve</span>
            <h2>Built for Every Lifestyle</h2>
          </div>
          <div className="users-grid">
            {targetUsers.map((u) => (
              <div className="user-card" key={u.label}>
                <span className="user-icon">{u.icon}</span>
                <h3>{u.label}</h3>
                <p>{u.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="team-section">
        <div className="section-wrap">
          <div className="section-head">
            <span className="section-badge">The People Behind It</span>
            <h2>Meet Our Team</h2>
          </div>
          <div className="team-grid">
            {team.map((t) => (
              <div className="team-card" key={t.name}>
                <span className="team-emoji">{t.emoji}</span>
                <h3>{t.name}</h3>
                <span className="team-role">{t.role}</span>
                <p>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="about-cta">
        <div className="section-wrap">
          <div className="about-cta-card">
            <h2>Ready to Eat Fresher?</h2>
            <p>
              Join 50,000+ families and experience the difference of truly
              farm-fresh produce.
            </p>
            <Link to="/shop" className="btn-white">
              Shop Farm Fresh →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
