import { useState } from "react";
import { articles } from "../data";
import ArticleCard from "../components/ArticleCard";
import "./Articles.css";

const categories = ["All", ...new Set(articles.map((a) => a.category))];

export default function Articles() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? articles : articles.filter((a) => a.category === active);

  return (
    <div className="page-wrap">
      <div className="container">
        <div className="articles-header fade-up">
          <h1 className="articles-title">All Articles</h1>
          <p className="articles-sub">
            {articles.length} articles covering fundamentals, JavaScript, CSS,
            and deployment.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="filter-tabs fade-up fade-up-1">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`filter-btn ${active === c ? "filter-btn--active" : ""}`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Count */}
        <p className="articles-count fade-up fade-up-2">
          Showing <strong>{filtered.length}</strong> article
          {filtered.length !== 1 ? "s" : ""}
          {active !== "All" ? ` in ${active}` : ""}
        </p>

        {/* Grid */}
        <div className="article-grid">
          {filtered.map((a, i) => (
            <ArticleCard key={a.id} article={a} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
