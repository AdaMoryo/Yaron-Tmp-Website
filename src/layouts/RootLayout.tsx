import { Outlet, NavLink, useParams } from "react-router-dom";
import { useThemeContext } from "../theme";
import "../App.css";

const companyLabels: Record<string, string> = {
  corporate: "Corporate",
  advertising: "Advertising",
  research: "Research",
  brand: "Brand",
  "public-relations": "Public Relations",
  gov: "Gov",
};

interface NavItem {
  path: string;
  label: string;
}

const allNavItems: NavItem[] = [
  { path: "trackit", label: "Track It" },
  { path: "ticker", label: "Ticker" },
  { path: "on-demand", label: "On Demand" },
  { path: "bri", label: "BRI" },
  { path: "narratives", label: "Narratives" },
  { path: "campaigns", label: "Campaigns" },
  { path: "topic-research", label: "Topic Research" },
  { path: "audience-analysis", label: "Audience" },
  { path: "cluster-analysis", label: "Clusters" },
  { path: "message-research", label: "Messages" },
];

/** Which nav paths are visible per company */
const companyNavPaths: Record<string, string[]> = {
  corporate: ["trackit", "ticker", "on-demand", "bri"],
  research: ["ticker", "on-demand", "topic-research", "cluster-analysis", "audience-analysis", "message-research"],
  advertising: ["ticker", "on-demand", "campaigns", "narratives"],
  brand: ["ticker", "on-demand", "bri"],
  "public-relations": ["ticker", "on-demand", "trackit"],
  gov: ["ticker", "on-demand", "trackit", "bri"],
};

export default function RootLayout() {
  const { setHasChosenTheme } = useThemeContext();
  const { companyId } = useParams<{ companyId: string }>();
  const basePath = `/site/${companyId}`;
  const companyLabel = companyLabels[companyId || ""] || "Corporate";

  const allowedPaths = companyNavPaths[companyId || ""] || companyNavPaths.corporate;
  const navItems = allNavItems
    .filter((item) => allowedPaths.includes(item.path))
    .map((item) => ({ to: `${basePath}/${item.path}`, label: item.label }));

  return (
    <div className="app-wrap">
      <header className="app-header">
        <NavLink to="/" style={{ display: "flex", alignItems: "baseline", gap: "4px", textDecoration: "none" }}>
          <div className="logo">
            ifat
            <span className="logo-dots">
              <span className="logo-dot" />
              <span className="logo-dot" />
              <span className="logo-dot" />
            </span>
          </div>
          <span className="logo-label">{companyLabel}</span>
        </NavLink>
        <nav style={{ display: "flex", alignItems: "center" }}>
          <ul className="nav-pills">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) => `nav-pill${isActive ? " active" : ""}`}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <button
            className="theme-toggle-btn"
            onClick={() => setHasChosenTheme(false)}
            aria-label="Change theme"
            title="Change theme"
          >
            ◐
          </button>
        </nav>
      </header>
      <main className="page-content">
        <Outlet />
      </main>
    </div>
  );
}
