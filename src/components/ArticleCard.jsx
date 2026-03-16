import { Link } from "react-router-dom";
import { categoryColors } from "../data";
import "./ArticleCard.css";

export default function ArticleCard({ article, index = 0 }) {
  return (
    <Link
      to={`/articles/${article.id}`}
      className="article-card fade-up"
      style={{ animationDelay: `${index * 0.07}s` }}
    >
      <div className="article-card__accent" style={{ background: article.color }} />
      <div className="article-card__body">
        <span className={`tag ${categoryColors[article.category] || "tag-gray"}`}>
          {article.category}
        </span>
        <h3 className="article-card__title">{article.title}</h3>
        <p className="article-card__subtitle">{article.subtitle}</p>
        <p className="article-card__excerpt">{article.excerpt}</p>
        <div className="article-card__meta">
          <span>{article.author}</span>
          <span className="dot">·</span>
          <span>{article.readTime} read</span>
          <span className="dot">·</span>
          <span>{article.date}</span>
        </div>
      </div>
    </Link>
  );
}
