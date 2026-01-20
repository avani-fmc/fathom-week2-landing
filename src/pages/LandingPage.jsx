import React, { useMemo, useState } from "react";
import hero from "../assets/marine-hero.jpg";

export default function LandingPage() {
  const [email, setEmail] = useState("");
  const [toast, setToast] = useState("");
  const [touched, setTouched] = useState(false);

  const isValidEmail = useMemo(() => {
    // simple validation for assignment
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  }, [email]);

  const showToast = (msg) => {
    setToast(msg);
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => setToast(""), 2400);
  };

  const onPrimaryCTA = () => {
    // Feedback (Norman) + error prevention
    if (!isValidEmail) {
      setTouched(true);
      showToast("Please enter a valid email to request access.");
      return;
    }
    showToast("✅ Request received — we’ll email you next steps.");
    setEmail("");
    setTouched(false);
  };

  return (
    <>
      {toast ? <div className="toast">{toast}</div> : null}

      <div className="container">
        {/* Jakob's Law: familiar top nav */}
        <header
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            marginBottom: 18,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                background: "var(--primary)",
                display: "inline-block",
              }}
            />
            <strong style={{ letterSpacing: 0.2 }}>Fathom Marine</strong>
          </div>

          <nav style={{ display: "flex", gap: 14, color: "rgba(11,31,42,0.75)", fontWeight: 700 }}>
            <a href="#features" style={{ textDecoration: "none" }}>Features</a>
            <a href="#proof" style={{ textDecoration: "none" }}>Use Cases</a>
            <a href="#contact" style={{ textDecoration: "none" }}>Contact</a>
          </nav>
        </header>

        {/* Hero (Figure/Ground) */}
        <section className="card" style={{ position: "relative" }}>
          <div
            style={{
              backgroundImage: `url(${hero})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              minHeight: 420,
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(135deg, var(--overlay1), var(--overlay2))",
              }}
            />

            <div
              style={{
                position: "relative",
                padding: 34,
                display: "grid",
                gridTemplateColumns: "1.1fr 0.9fr",
                gap: 22,
                alignItems: "end",
              }}
            >
              {/* Proximity: headline + sub + CTAs grouped */}
              <div>
                <div className="pill">Marine Operations • Secure Access</div>

                <h1
                  style={{
                    margin: "12px 0 8px",
                    color: "rgba(255,255,255,0.95)",
                    fontSize: 44,
                    lineHeight: 1.02,
                    letterSpacing: -0.7,
                    fontWeight: 950,
                  }}
                >
                  Navigate smarter. <br /> Operate safer.
                </h1>

                <p style={{ margin: 0, color: "rgba(255,255,255,0.85)", maxWidth: 560, lineHeight: 1.6 }}>
                  A marine-first platform for fleet visibility, crew readiness, training compliance,
                  and incident reporting — designed with familiar patterns and low cognitive load.
                </p>

                {/* Fitts’s Law: big, close primary CTA */}
                <div style={{ display: "flex", gap: 12, marginTop: 16, flexWrap: "wrap" }}>
                  <button className="btn btnPrimary" style={{ minWidth: 180 }} onClick={() => showToast("Opening demo flow…")}>
                    View Demo
                  </button>
                  <button className="btn btnGhost" onClick={() => showToast("Downloading brochure…")}>
                    Download Brochure
                  </button>
                </div>
              </div>

              {/* Recognition over recall: visible options */}
              <div
                style={{
                  background: "rgba(255,255,255,0.10)",
                  border: "1px solid rgba(255,255,255,0.18)",
                  borderRadius: 16,
                  padding: 16,
                  backdropFilter: "blur(8px)",
                  color: "rgba(255,255,255,0.92)",
                }}
              >
                <strong style={{ display: "block", marginBottom: 10 }}>Quick Actions</strong>
                <div style={{ display: "grid", gap: 10 }}>
                  <QuickAction label="Start Daily Checklist" onClick={() => showToast("Checklist started ✅")} />
                  <QuickAction label="Report an Incident" onClick={() => showToast("Incident form opened ✅")} />
                  <QuickAction label="View Crew Status" onClick={() => showToast("Crew status loaded ✅")} />
                </div>
              </div>
            </div>
          </div>

          {/* Feature grid (Similarity + Proximity) */}
          <div id="features" style={{ padding: 24 }}>
            <h2 style={{ margin: "0 0 10px", letterSpacing: -0.3 }}>Built for modern fleet operations</h2>
            <p style={{ margin: "0 0 18px", color: "var(--muted)", lineHeight: 1.6, maxWidth: 760 }}>
              These feature cards use <b>Similarity</b> (same layout/shape) and <b>Proximity</b> (grouped grid) so users instantly
              recognize what each block represents without reading everything.
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                gap: 14,
              }}
            >
              <FeatureCard title="Fleet Visibility" desc="Track ships, trips, and key operational metrics in one dashboard." />
              <FeatureCard title="Crew Readiness" desc="See who is onboard/offboard, expiring certificates, and role scopes." />
              <FeatureCard title="Training Compliance" desc="Assign learning paths and monitor completion with clear progress." />
            </div>
          </div>

          {/* Proof / chunking (Miller’s Law support) */}
          <div id="proof" style={{ padding: "0 24px 24px" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1.2fr 0.8fr",
                gap: 14,
                alignItems: "start",
              }}
            >
              <div
                style={{
                  border: "1px solid var(--border)",
                  borderRadius: 16,
                  padding: 16,
                  background: "#ffffff",
                }}
              >
                <h3 style={{ margin: "0 0 8px" }}>Why it feels easy</h3>
                <ul style={{ margin: 0, paddingLeft: 18, color: "rgba(11,31,42,0.8)", lineHeight: 1.75 }}>
                  <li><b>Jakob’s Law:</b> familiar navigation + layout.</li>
                  <li><b>Miller’s Law:</b> choices are chunked into 3–4 cards per section.</li>
                  <li><b>Feedback:</b> every click shows confirmation (toast).</li>
                </ul>
              </div>

              {/* Email capture (error prevention + feedback) */}
              <div
                id="contact"
                style={{
                  border: "1px solid var(--border)",
                  borderRadius: 16,
                  padding: 16,
                  background: "#ffffff",
                }}
              >
                <h3 style={{ margin: "0 0 6px" }}>Request access</h3>
                <p style={{ margin: "0 0 10px", color: "var(--muted)", lineHeight: 1.5 }}>
                  Recognition over recall: we show exactly what to do—no guessing.
                </p>

                <input
                  className="input"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => setTouched(true)}
                  aria-label="Email"
                />

                {touched && !isValidEmail ? (
                  <div style={{ marginTop: 8, color: "#b91c1c", fontSize: 12, fontWeight: 800 }}>
                    Enter a valid email address.
                  </div>
                ) : (
                  <div style={{ marginTop: 8, color: "rgba(11,31,42,0.6)", fontSize: 12 }}>
                    We’ll only use this to send access details.
                  </div>
                )}

                {/* Fitts: large button; Error prevention: disabled when invalid */}
                <button
                  className="btn btnPrimary"
                  style={{ width: "100%", marginTop: 12, opacity: isValidEmail ? 1 : 0.6 }}
                  onClick={onPrimaryCTA}
                  disabled={!isValidEmail}
                >
                  Request Access
                </button>
              </div>
            </div>
          </div>
        </section>

        <footer style={{ textAlign: "center", marginTop: 18, color: "rgba(11,31,42,0.6)", fontSize: 12 }}>
          © {new Date().getFullYear()} Fathom Marine • Designed using Gestalt + UX laws (Week 2)
        </footer>
      </div>
    </>
  );
}

function FeatureCard({ title, desc }) {
  return (
    <div
      style={{
        border: "1px solid var(--border)",
        borderRadius: 16,
        padding: 16,
        background: "#ffffff",
        minHeight: 120,
      }}
    >
      <div style={{ fontWeight: 950, marginBottom: 6 }}>{title}</div>
      <div style={{ color: "rgba(11,31,42,0.7)", lineHeight: 1.55, fontSize: 13 }}>{desc}</div>
    </div>
  );
}

function QuickAction({ label, onClick }) {
  return (
    <button
      className="btn"
      onClick={onClick}
      style={{
        textAlign: "left",
        background: "rgba(255,255,255,0.12)",
        color: "rgba(255,255,255,0.92)",
        border: "1px solid rgba(255,255,255,0.18)",
      }}
    >
      {label}
    </button>
  );
}
