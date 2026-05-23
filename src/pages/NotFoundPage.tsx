import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="app-wrap">
      <div className="panel">
        <div className="panel-hdr">
          <span className="panel-title">404</span>
          <span className="panel-sub">Page Not Found</span>
        </div>
        <div style={{ padding: "40px 20px", textAlign: "center" }}>
          <div className="score-big">404</div>
          <div className="score-sub">The page you're looking for doesn't exist.</div>
          <Link to="/" className="nav-pill active" style={{ display: "inline-block", marginTop: "16px" }}>
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
