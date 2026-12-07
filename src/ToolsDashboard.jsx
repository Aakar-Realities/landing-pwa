import { useState, useId } from "react";
import InstallButton from "./InstallButton.jsx";
import LoginPage from "./LoginPage.jsx";
import NotificationButton from "./NotificationButton.jsx";
import { canSeeTool, getSessionUser, signOut } from "./auth.js";
import { openTaskAppSignedIn, TASK_APP_URL } from "./taskApi.js";
import { LogOut, Search, X } from "lucide-react";

const tools = [
  {
    name: "Inventory Management System",
    description: "Track site materials, cement, steel, and stock inventory in real time.",
    url: "https://aakar-builderstore.ai.studio/",
    visual: "inventory",
    image: "/images/tools/inventory.webp",
    tag: "Stock & Materials",
  },
  {
    name: "PO vs Invoice",
    description: "Compare purchase orders with supplier invoices side by side to catch discrepancies.",
    url: "https://povsinvoice-comparator.ai.studio/",
    visual: "invoice",
    image: "/images/tools/invoice.webp",
    tag: "Billing & Audit",
  },
  {
    name: "Task Management",
    description: "Organize project milestones, site inspections, and contractor progress.",
    url: TASK_APP_URL,
    // Opens already signed in with the PWA account.
    signedIn: true,
    visual: "tasks",
    image: "/images/tools/tasks.webp",
    tag: "Site Projects",
  },
  {
    name: "HRMS",
    description: "Manage employee records, site attendance, and team directory.",
    url: "https://aakar-hrms-6587.ai.studio/",
    visual: "hrms",
    image: "/images/tools/hrms.webp",
    tag: "Human Resources",
  },
  {
    name: "Vendor and Quote Analysis",
    description: "Review supplier bids, evaluate unit prices, and select the best quotation.",
    url: "https://vendorandquotationanalysis.ai.studio",
    visual: "vendors",
    image: "/images/tools/vendors.jpg",
    tag: "Procurement",
  },
  {
    name: "Research Tool",
    description: "Access construction market intelligence, commodity rates, and regulatory insights.",
    url: "https://research-tool.ai.studio",
    visual: "research",
    image: "/images/tools/research.webp",
    tag: "Market Intel",
  },
  {
    name: "Search Engine",
    description: "Quickly find documents, drawings, bills, and data across all company drives.",
    url: "https://ai-search-os.ai.studio/",
    visual: "search",
    image: "/images/tools/search.webp",
    tag: "Universal Search",
  },
  {
    name: "Cashflow",
    description: "Clear overview of project cashflow, bank balances, and outflow forecasts.",
    url: "https://cashflowaakar.ai.studio/",
    visual: "cashflow",
    image: "/images/tools/cashflow.webp",
    tag: "Finance",
  },
  {
    name: "E-Court Reminder Dashboard",
    description: "Stay ahead of legal hearings, court dates, and regulatory compliance notices.",
    url: "https://lexicislegal.ai.studio/",
    visual: "reminders",
    image: "/images/tools/reminders.webp",
    tag: "Legal Compliance",
  },
  {
    name: "MOM Creator",
    description: "Generate structured Minutes of Meeting with action items and export ready PDF.",
    url: "https://samvadini-mom-creator-ij2i.vercel.app",
    visual: "mom",
    image: "/images/tools/mom.webp",
    tag: "Meeting Records",
  },
];

function ToolCard({ tool, index, user }) {
  const onClick = (e) => {
    // Plain left click only; modified clicks keep normal link behaviour.
    if (!tool.signedIn || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) {
      return;
    }
    if (openTaskAppSignedIn(user.email)) e.preventDefault();
  };

  return (
    <a
      className="tool-card"
      href={tool.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      aria-label={`Open ${tool.name} in a new tab: ${tool.description}`}
      style={{ "--card-index": index }}
    >
      <div className={`tool-visual tool-visual--${tool.visual}`}>
        <img
          className="tool-visual-img"
          src={tool.image}
          alt=""
          width="1448"
          height="1086"
          loading={index < 3 ? "eager" : "lazy"}
          decoding="async"
        />
      </div>

      <div className="tool-info">
        <div className="tool-tag">{tool.tag}</div>
        <div className="tool-info-copy">
          <h2>{tool.name}</h2>
          <p>{tool.description}</p>
        </div>
      </div>
    </a>
  );
}

function App() {
  const [user, setUser] = useState(getSessionUser);

  if (!user) return <LoginPage onSignIn={setUser} />;

  return (
    <Dashboard
      user={user}
      onSignOut={async () => {
        await signOut();
        setUser(null);
      }}
    />
  );
}

function Dashboard({ user, onSignOut }) {
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputId = useId();

  const visibleTools = tools.filter((tool) => canSeeTool(user, tool));

  const filteredTools = visibleTools.filter((tool) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    return (
      tool.name.toLowerCase().includes(q) ||
      tool.description.toLowerCase().includes(q) ||
      tool.tag.toLowerCase().includes(q)
    );
  });

  return (
    <main className="dashboard">
      <header className="dashboard-header animate-header">
        <a className="brand" href="#home" aria-label="Aakar Realities home">
          <img
            className="brand-mark"
            src="/images/aakar-realities-logo.png"
            alt="Aakar Realities Logo"
          />
          <div className="brand-copy">
            <span className="brand-name">
              Aakar <strong>Realities</strong>
            </span>
            <span className="brand-tagline">Corporate Workspace</span>
          </div>
        </a>
        <div className="header-actions">
          <InstallButton />
          <NotificationButton user={user} />
          <span className="header-user" title={user.email}>
            {user.email}
          </span>
          <button type="button" className="signout-btn" onClick={onSignOut}>
            <LogOut size={18} aria-hidden="true" />
            Sign out
          </button>
        </div>
      </header>

      <section className="dashboard-content" id="home">
        <div className="welcome">
          <div className="welcome-copy">
            <div className="eyebrow animate-hero-1">
              <span className="eyebrow-line" />
              Aakar Realities · Workspace Directory
            </div>
            <h1 className="animate-hero-2">
              The right tools.
              <br />
              <span>All in one place.</span>
            </h1>
            <p className="welcome-description animate-hero-3">
              Your centralized workspace for site inventory, invoice audits,
              project tasks, cashflow management, and legal reminders. Click any
              tool below to launch it directly in a new window.
            </p>

            {/* Quick Search */}
            <div className="search-bar-container animate-hero-4">
              <label htmlFor={searchInputId} className="visually-hidden">
                Search tools
              </label>
              <div className="search-input-box">
                <Search size={22} className="search-icon" aria-hidden="true" />
                <input
                  id={searchInputId}
                  type="text"
                  className="search-input"
                  placeholder="Type to find a tool (e.g. invoice, cashflow, inventory, tasks)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoComplete="off"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="search-clear-button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="welcome-art animate-art" aria-hidden="true">
            <div className="welcome-art-ring welcome-art-ring--outer" />
            <div className="welcome-art-ring welcome-art-ring--middle" />
            <div className="welcome-art-ring welcome-art-ring--inner" />
            <div className="welcome-art-center">
              <img src="/images/aakar-realities-logo.png" alt="" />
            </div>
            <span className="welcome-art-dot welcome-art-dot--one" />
            <span className="welcome-art-dot welcome-art-dot--two" />
          </div>
        </div>

        <section className="tools-section" id="tools" aria-labelledby="tools-title">
          <div className="tools-heading">
            <div>
              <span className="eyebrow">Direct Tool Access</span>
              <h2 id="tools-title">Explore your tools</h2>
            </div>
          </div>

          {filteredTools.length === 0 ? (
            <div className="no-results-box">
              <p>No tools matched &ldquo;{searchQuery}&rdquo;</p>
              <button
                type="button"
                className="reset-search-btn"
                onClick={() => setSearchQuery("")}
              >
                Show all {visibleTools.length} tools
              </button>
            </div>
          ) : (
            <div className="tools-grid">
              {filteredTools.map((tool, index) => (
                <ToolCard key={tool.name} tool={tool} index={index} user={user} />
              ))}
            </div>
          )}
        </section>
      </section>

      <footer className="dashboard-footer">
        <div className="footer-left">
          <a className="footer-brand" href="#home">
            Aakar Realities
          </a>
        </div>
      </footer>
    </main>
  );
}

export default App;
