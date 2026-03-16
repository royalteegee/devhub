import { Link } from "react-router-dom";
import { articles, stats } from "../data";
import ArticleCard from "../components/ArticleCard";
import "./Home.css";

const featured = articles.filter((a) => a.featured);

export default function Home() {
  return (
    <div className="home">
      {/* ── Hero ─────────────────────────────────── */}
      <section className="hero">
        <div className="hero__bg" />
        <div className="container hero__inner">
          <div className="hero__eyebrow fade-up">
            <span className="tag tag-orange">Learn to Deploy</span>
          </div>
          <h1 className="hero__title fade-up fade-up-1">
            From code to <br />
            <em>live server.</em>
          </h1>
          <p className="hero__sub fade-up fade-up-2">
            Understand deployment the right way — manually first, then
            containers. No magic, no skipping steps.
          </p>
          <div className="hero__cta fade-up fade-up-3">
            <Link to="/articles" className="btn btn-primary">
              Browse Articles →
            </Link>
            <Link to="/team" className="btn btn-outline">
              Meet the Team
            </Link>
          </div>
        </div>
      </section>

      {/* ── Stats ────────────────────────────────── */}
      <section className="stats-band">
        <div className="container stats-band__grid">
          {stats.map((s) => (
            <div key={s.label} className="stat-item fade-up">
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Featured Articles ─────────────────────── */}
      <section className="container home__featured">
        <div className="section-header fade-up">
          <h2 className="section-title">Featured Articles</h2>
          <Link to="/articles" className="section-link">
            View all →
          </Link>
        </div>
        <div className="article-grid">
          {featured.map((a, i) => (
            <ArticleCard key={a.id} article={a} index={i} />
          ))}
        </div>
      </section>

      {/* ── CTA Banner ────────────────────────────── */}
      <section className="cta-banner">
        <div className="container cta-banner__inner fade-up">
          <h2>Ready to deploy your first React app?</h2>
          <p>No Docker yet — just you, a server, and Nginx.</p>
          <Link to="/articles/5" className="btn btn-primary">
            Start the Guide →
          </Link>
        </div>
      </section>
    </div>
  );
}
