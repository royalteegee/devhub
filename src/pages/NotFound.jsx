import { Link } from "react-router-dom";
import "./NotFound.css";

export default function NotFound() {
  return (
    <div className="page-wrap">
      <div className="container notfound">
        <div className="notfound__code fade-up">404</div>
        <h1 className="notfound__title fade-up fade-up-1">Page not found</h1>
        <p className="notfound__sub fade-up fade-up-2">
          Looks like this route doesn't exist — just like an unconfigured Nginx server.
        </p>
        <Link to="/" className="btn btn-primary fade-up fade-up-3">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
