import { useNavigate } from "react-router-dom";

const companies = [
  { id: "corporate", label: "Ifat Corporate" },
  { id: "advertising", label: "Ifat Advertising" },
  { id: "research", label: "Ifat Research" },
  { id: "brand", label: "Ifat Brand" },
  { id: "public-relations", label: "Ifat Public Relations" },
  { id: "gov", label: "Ifat Gov" },
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-wrap">
      <div className="landing-logo">
        <span>ifat</span>
        <span className="landing-dots">
          <span className="landing-dot" />
          <span className="landing-dot" />
          <span className="landing-dot" />
        </span>
      </div>
      <p className="landing-subtitle">Select a company to preview</p>
      <div className="landing-grid">
        {companies.map((company) => (
          <button
            key={company.id}
            className="landing-btn"
            onClick={() => navigate(`/site/${company.id}`)}
          >
            {company.label}
          </button>
        ))}
      </div>
    </div>
  );
}
