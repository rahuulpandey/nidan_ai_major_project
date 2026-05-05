export default function LandingPage() {
    
  return (
    <div style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif", background: "#f8faf9", minHeight: "100vh", overflowX: "hidden" }}>

      {/* ── Google Font ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Playfair+Display:wght@700&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .hero-glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.18;
          pointer-events: none;
        }

        .feature-card {
          background: #fff;
          border: 1px solid #e4f0ea;
          border-radius: 16px;
          padding: 28px 24px;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .feature-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 32px rgba(22, 163, 74, 0.1);
        }

        .stat-card {
          background: #fff;
          border: 1px solid #e4f0ea;
          border-radius: 14px;
          padding: 24px 20px;
          text-align: center;
        }

        .btn-primary {
          background: #0fb17b;
          color: #fff;
          border: none;
          border-radius: 10px;
          padding: 14px 32px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s ease, transform 0.15s ease;
          font-family: inherit;
          text-decoration: none;
          display: inline-block;
        }
        .btn-primary:hover { background: #0a7853; transform: scale(1.02); }

        .btn-outline {
          background: transparent;
          color: #0fb17b;
          border: 1.5px solid #0fb17b;
          border-radius: 10px;
          padding: 13px 28px;
          font-size: 15px;
          font-weight: 500;
          cursor: pointer;
          transition: background 0.2s ease;
          font-family: inherit;
          text-decoration: none;
          display: inline-block;
        }
        .btn-outline:hover { background: #f0fdf4; }

        .step-number {
          width: 36px; height: 36px;
          background: #dcfce7;
          color: #0fb17b;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-weight: 700; font-size: 15px;
          flex-shrink: 0;
        }

        .badge {
          display: inline-flex; align-items: center; gap: 6px;
          background: #dcfce7;
          color: #0fb17b;
          border: 1px solid #bbf7d0;
          border-radius: 999px;
          padding: 6px 14px;
          font-size: 13px;
          font-weight: 500;
          margin-bottom: 20px;
        }
        .badge-dot {
          width: 7px; height: 7px;
          background: #0fb17b;
          border-radius: 50%;
        }

        .nav-link {
          color: #4b5563;
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          transition: color 0.2s;
        }
        .nav-link:hover { color: #0fb17b; }

        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; text-align: center; }
          .features-grid { grid-template-columns: 1fr !important; }
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .steps-grid { grid-template-columns: 1fr !important; }
          .hero-buttons { justify-content: center !important; }
        }
      `}</style>

      {/* ══ NAVBAR ══ */}
      <nav style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(248,250,249,0.92)", backdropFilter: "blur(10px)", borderBottom: "1px solid #e4f0ea", padding: "0 5%" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {/* Heart icon matching dashboard */}
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-heart-pulse h-8 w-8 text-primary" aria-hidden="true">
              <path d="M 2 9.5 a 5.5 5.5 0 0 1 9.591 -3.676 a 0.56 0.56 0 0 0 0.818 0 A 5.49 5.49 0 0 1 22 9.5 c 0 2.29 -1.5 4 -3 5.5 l -5.492 5.313 a 2 2 0 0 1 -3 0.019 L 5 15 c -1.5 -1.5 -3 -3.2 -3 -5.5"/>
              <path d="M 3.22 13 H 9.5 l 0.5 -1 l 2 4.5 l 2 -7 l 1.5 3.5 h 5.27"/>
            </svg>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: "#111827" }}>NIDAN.ai</span>
          </div>
          <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
            <a href="#features" className="nav-link">Features</a>
            <a href="#how-it-works" className="nav-link">How it works</a>
            <a href="#about" className="nav-link">About</a>
            <a href="/chat" className="btn-primary" style={{ padding: "9px 22px", fontSize: 14 }}>
              Get Started
            </a>
          </div>
        </div>
      </nav>

      {/* ══ HERO ══ */}
      <section style={{ position: "relative", padding: "80px 5% 60px", overflow: "hidden" }}>
        {/* Decorative blobs */}
        <div className="hero-glow" style={{ width: 500, height: 500, background: "#0fb17b", top: -100, right: -100 }} />
        <div className="hero-glow" style={{ width: 300, height: 300, background: "#0fb17b", bottom: -50, left: 50 }} />

        <div className="hero-grid" style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          {/* Left: copy */}
          <div>
            <div className="badge">
              <div className="badge-dot" />
              AI-Powered Healthcare Platform
            </div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(36px, 5vw, 58px)", fontWeight: 700, color: "#111827", lineHeight: 1.15, marginBottom: 20 }}>
              Your Health,<br />
              <span style={{ color: "#0fb17b" }}>Understood.</span>
            </h1>
            <p style={{ fontSize: 17, color: "#4b5563", lineHeight: 1.7, marginBottom: 32, maxWidth: 480 }}>
              NIDAN.ai analyzes your medical reports, explains X-rays & scans, and gives you AI-powered health consultations — all in plain language you can actually understand.
            </p>
            <div className="hero-buttons" style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a href="/chat" className="btn-primary">
                Start Free →
              </a>
              <a href="/analyze" className="btn-outline">
                Analyze a Report
              </a>
            </div>
            <p style={{ marginTop: 16, fontSize: 13, color: "#9ca3af" }}>No credit card required · Powered by Gemini AI</p>
          </div>

          {/* Right: mini dashboard mockup */}
          <div style={{ position: "relative" }}>
            <div style={{ background: "#fff", border: "1px solid #e4f0ea", borderRadius: 20, padding: 24, boxShadow: "0 20px 60px rgba(22,163,74,0.12)" }}>
              {/* Mockup header */}
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#fca5a5" }} />
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#fcd34d" }} />
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#86efac" }} />
                <span style={{ marginLeft: 8, fontSize: 12, color: "#9ca3af", fontWeight: 500 }}>NIDAN.ai Dashboard</span>
              </div>
              {/* Stat row */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10, marginBottom: 16 }}>
                {[["3", "Consultations"], ["5", "Scans Analyzed"]].map(([n, l]) => (
                  <div key={l} style={{ background: "#f0fdf4", borderRadius: 10, padding: "12px 14px" }}>
                    <div style={{ fontSize: 22, fontWeight: 700, color: "#0fb17b" }}>{n}</div>
                    <div style={{ fontSize: 11, color: "#4b5563", marginTop: 2 }}>{l}</div>
                  </div>
                ))}
              </div>
              {/* Chat bubble */}
              <div style={{ background: "#f9fafb", borderRadius: 10, padding: "12px 14px", marginBottom: 10 }}>
                <div style={{ fontSize: 11, color: "#9ca3af", marginBottom: 6 }}>AI Health Chat</div>
                <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                  <div style={{ width: 24, height: 24, borderRadius: "50%", background: "#dcfce7", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <svg width="12" height="12" viewBox="0 0 16 16" fill="#0fb17b"><path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zm.75 10.5h-1.5v-5h1.5v5zm0-6.5h-1.5V3.5h1.5V5z"/></svg>
                  </div>
                  <p style={{ fontSize: 12, color: "#374151", lineHeight: 1.5, margin: 0 }}>
                    Your report shows normal blood glucose levels. Here's what that means for you...
                  </p>
                </div>
              </div>
              {/* Report row */}
              <div style={{ background: "#f0fdf4", borderRadius: 10, padding: "10px 14px", display: "flex", alignItems: "center", gap: 10 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0fb17b" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                <span style={{ fontSize: 12, color: "#374151", flex: 1 }}>Ultrasound_Report.pdf</span>
                <span style={{ fontSize: 11, background: "#dcfce7", color: "#15803d", borderRadius: 6, padding: "2px 8px" }}>Analyzed</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ STATS BAR ══ */}
      <section style={{ background: "#0fb17b", padding: "36px 5%" }}>
        <div className="stats-grid" style={{ maxWidth: 900, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, textAlign: "center" }}>
          {[["500+", "Reports Analyzed"], ["98%", "Accuracy Rate"], ["15+", "Scan Types"], ["24/7", "AI Available"]].map(([n, l]) => (
            <div key={l}>
              <div style={{ fontSize: 28, fontWeight: 700, color: "#fff" }}>{n}</div>
              <div style={{ fontSize: 13, color: "#bbf7d0", marginTop: 4 }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ FEATURES ══ */}
      <section id="features" style={{ padding: "80px 5%" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div className="badge" style={{ margin: "0 auto 16px" }}>What we offer</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 700, color: "#111827" }}>
              Everything your health journey needs
            </h2>
            <p style={{ fontSize: 16, color: "#6b7280", marginTop: 12, maxWidth: 520, margin: "12px auto 0" }}>
              From analyzing complex reports to real-time AI consultations, NIDAN.ai is your personal health intelligence layer.
            </p>
          </div>

          <div className="features-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {[
              {
                icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0fb17b" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M9 21V9"/></svg>,
                title: "Medical Image Analysis",
                desc: "Upload X-rays, MRIs, CT scans, and ultrasounds. Gemini Vision provides detailed findings in seconds."
              },
              {
                icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0fb17b" strokeWidth="1.8"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
                title: "AI Health Chat",
                desc: "Ask anything about your symptoms, medications, or reports. Get evidence-based, conversational answers."
              },
              {
                icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0fb17b" strokeWidth="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
                title: "Report Management",
                desc: "All your analyzed reports saved, searchable, and exportable. Your health history at your fingertips."
              },
              {
                icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0fb17b" strokeWidth="1.8"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
                title: "Doctor Recommendations",
                desc: "Find the right specialist based on your condition. Personalized doctor suggestions tailored to your needs."
              },
              {
                icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0fb17b" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
                title: "Health News",
                desc: "Stay updated with real-time medical news and research curated from trusted health sources worldwide."
              },
              {
                icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0fb17b" strokeWidth="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
                title: "Private & Secure",
                desc: "Your health data stays yours. Clerk-powered auth with zero data sharing. HIPAA-conscious design."
              }
            ].map((f) => (
              <div key={f.title} className="feature-card">
                <div style={{ width: 48, height: 48, background: "#f0fdf4", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                  {f.icon}
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 600, color: "#111827", marginBottom: 8 }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: "#6b7280", lineHeight: 1.65 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ HOW IT WORKS ══ */}
      <section id="how-it-works" style={{ background: "#f0fdf4", padding: "80px 5%" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div className="badge" style={{ margin: "0 auto 16px" }}>Simple process</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: "#111827" }}>
              From report to insight in 3 steps
            </h2>
          </div>
          <div className="steps-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {[
              { n: "1", title: "Upload your report", desc: "Upload any medical image — X-ray, MRI, ultrasound, CT scan, or PDF report." },
              { n: "2", title: "AI analyzes instantly", desc: "Gemini Vision reads the scan and generates a structured, plain-language analysis." },
              { n: "3", title: "Ask follow-up questions", desc: "Chat with the AI about your results. Get clarifications, next steps, and specialist referrals." }
            ].map((s) => (
              <div key={s.n} style={{ background: "#fff", border: "1px solid #bbf7d0", borderRadius: 16, padding: "28px 24px" }}>
                <div className="step-number" style={{ marginBottom: 16 }}>{s.n}</div>
                <h3 style={{ fontSize: 16, fontWeight: 600, color: "#111827", marginBottom: 8 }}>{s.title}</h3>
                <p style={{ fontSize: 14, color: "#6b7280", lineHeight: 1.65 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section style={{ padding: "80px 5%", textAlign: "center" }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 700, color: "#111827", marginBottom: 16 }}>
            Take control of your health today
          </h2>
          <p style={{ fontSize: 16, color: "#6b7280", marginBottom: 36, lineHeight: 1.7 }}>
            Join thousands using NIDAN.ai to understand their health better. Free to start, no technical knowledge needed.
          </p>
          <a href="/chat" className="btn-primary" style={{ fontSize: 17, padding: "16px 44px" }}>
            Get Started for Free →
          </a>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer id="about" style={{ background: "#111827", padding: "40px 5%" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="#0fb17b"/>
              <path d="M16 24s-9-5.5-9-11a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 5.5-9 11-9 11z" fill="white"/>
            </svg>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, color: "#fff", fontWeight: 700, paddingBottom: 5}}>NIDAN.ai</span>
            <span style={{ fontSize: 12, color: "#6b7280", marginLeft: 8 }}>AI-Powered Health Intelligence</span>
          </div>
          <p style={{ fontSize: 13, color: "#4b5563" }}>
            {/* Built by Rahul Pandey, Khushi Chaturvedi, Pallavi Patel, Muskan Khare · B.Tech Data Science · 2026 */}
          </p>
          <p style={{ fontSize: 12, color: "#6b7280" }}>
            ⚠ Not a substitute for professional medical advice.
          </p>
        </div>
      </footer>
    </div>
  );
}