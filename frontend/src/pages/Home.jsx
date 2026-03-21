import { useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";

function Home() {
  const navigate = useNavigate();
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.5,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
      opacity: Math.random() * 0.5 + 0.1,
    }));

    let animId;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(96, 165, 250, ${p.opacity})`;
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });
      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach((b) => {
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(96, 165, 250, ${0.07 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const features = [
    { icon: "🫀", title: "Symptom Analysis",  desc: "Describe how you feel and get instant AI-powered insights about possible causes." },
    { icon: "🥗", title: "Nutrition Guidance", desc: "Get personalized dietary advice and meal suggestions tailored to your health goals." },
    { icon: "💊", title: "Medication Info",    desc: "Learn about medications, dosages, and potential interactions in plain language." },
    { icon: "🧠", title: "Mental Wellness",    desc: "Access resources and support for stress, anxiety, sleep, and emotional wellbeing." },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        :root {
          --bg:          #03050a;
          --surface:     #07101e;
          --surface2:    #0c1a2e;
          --accent:      #60a5fa;
          --accent-bright: #93c5fd;
          --accent-dim:  rgba(96,165,250,0.12);
          --accent-glow: rgba(96,165,250,0.28);
          --text:        #ddeeff;
          --muted:       #5b7a9e;
          --border:      rgba(96,165,250,0.10);
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          background: var(--bg) !important;
          color: var(--text) !important;
          font-family: 'DM Sans', sans-serif !important;
        }

        .home-root {
          min-height: 100vh;
          background: var(--bg);
          color: var(--text);
          font-family: 'DM Sans', sans-serif;
          overflow-x: hidden;
          position: relative;
        }

        .home-canvas {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
        }

        .hero-glow {
          position: absolute;
          top: -140px;
          left: 50%;
          transform: translateX(-50%);
          width: 800px;
          height: 800px;
          background: radial-gradient(circle, rgba(96,165,250,0.055) 0%, transparent 68%);
          pointer-events: none;
          z-index: 0;
        }

        /* ── Navbar ── */
        .home-nav {
          position: relative;
          z-index: 10;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.35rem 2.5rem;
          border-bottom: 1px solid var(--border);
          background: rgba(3,5,10,0.90);
          backdrop-filter: blur(16px);
        }

        .nav-logo {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 1.25rem;
          color: var(--accent);
          letter-spacing: -0.5px;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .nav-logo-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 12px var(--accent);
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.35; transform: scale(0.65); }
        }

        .nav-actions { display: flex; gap: 0.75rem; }

        .btn-ghost-nav {
          background: transparent;
          color: var(--muted);
          border: 1px solid transparent;
          border-radius: 8px;
          padding: 0.5rem 1.1rem;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.88rem;
          font-weight: 400;
          cursor: pointer;
          transition: all 0.2s;
        }
        .btn-ghost-nav:hover {
          color: var(--accent);
          border-color: var(--border);
          background: var(--accent-dim);
        }

        .btn-accent-nav {
          background: var(--accent-dim);
          color: var(--accent);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 0.5rem 1.25rem;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.88rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }
        .btn-accent-nav:hover {
          background: var(--accent);
          color: #03050a;
          box-shadow: 0 0 20px var(--accent-glow);
        }

        /* ── Hero ── */
        .hero-section {
          position: relative;
          z-index: 1;
          min-height: calc(100vh - 73px);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 4rem 1.5rem 5rem;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: var(--accent-dim);
          border: 1px solid var(--border);
          border-radius: 999px;
          padding: 0.35rem 1rem;
          font-size: 0.77rem;
          color: var(--accent);
          font-weight: 500;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          margin-bottom: 2rem;
          animation: fadeUp 0.6s ease both;
        }

        .hero-title {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: clamp(2.8rem, 7vw, 5.4rem);
          line-height: 1.06;
          letter-spacing: -2px;
          margin-bottom: 1.5rem;
          animation: fadeUp 0.7s ease 0.1s both;
        }

        .hero-title-accent {
          color: var(--accent);
          position: relative;
          display: inline-block;
        }
        .hero-title-accent::after {
          content: '';
          position: absolute;
          bottom: 4px; left: 0;
          width: 100%; height: 3px;
          background: linear-gradient(90deg, var(--accent), transparent);
          border-radius: 2px;
        }

        .hero-sub {
          max-width: 550px;
          font-size: 1.08rem;
          line-height: 1.75;
          color: var(--muted);
          font-weight: 300;
          margin-bottom: 2.75rem;
          animation: fadeUp 0.7s ease 0.2s both;
        }
        .hero-sub strong { color: #a8c8ff; font-weight: 500; }

        .hero-cta {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          justify-content: center;
          animation: fadeUp 0.7s ease 0.3s both;
        }

        .btn-primary-home {
          background: var(--accent);
          color: #03050a;
          border: none;
          border-radius: 10px;
          padding: 0.82rem 2rem;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.95rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 0 24px var(--accent-glow);
        }
        .btn-primary-home:hover {
          background: var(--accent-bright);
          transform: translateY(-2px);
          box-shadow: 0 0 38px var(--accent-glow);
        }

        .btn-outline-home {
          background: transparent;
          color: var(--text);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 0.82rem 2rem;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.95rem;
          font-weight: 400;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .btn-outline-home:hover {
          border-color: var(--accent);
          color: var(--accent);
          background: var(--accent-dim);
          transform: translateY(-2px);
        }

        /* ── Stats ── */
        .stats-bar {
          position: relative;
          z-index: 1;
          display: flex;
          justify-content: center;
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          background: var(--surface);
          animation: fadeUp 0.7s ease 0.45s both;
        }

        .stat-item {
          flex: 1;
          max-width: 240px;
          padding: 1.8rem 1.5rem;
          text-align: center;
          border-right: 1px solid var(--border);
        }
        .stat-item:last-child { border-right: none; }

        .stat-number {
          font-family: 'Syne', sans-serif;
          font-size: 2rem;
          font-weight: 800;
          color: var(--accent);
          line-height: 1;
          margin-bottom: 0.3rem;
        }
        .stat-label {
          font-size: 0.77rem;
          color: var(--muted);
          text-transform: uppercase;
          letter-spacing: 0.07em;
          font-weight: 500;
        }

        /* ── Features ── */
        .features-section {
          position: relative;
          z-index: 1;
          padding: 5rem 1.5rem;
          max-width: 1100px;
          margin: 0 auto;
        }

        .section-eyebrow {
          font-size: 0.74rem;
          text-transform: uppercase;
          letter-spacing: 0.11em;
          color: var(--accent);
          font-weight: 600;
          margin-bottom: 0.7rem;
        }

        .section-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(1.8rem, 4vw, 2.75rem);
          font-weight: 800;
          letter-spacing: -1px;
          margin-bottom: 0.75rem;
          line-height: 1.1;
        }

        .section-sub {
          color: var(--muted);
          font-size: 1rem;
          font-weight: 300;
          max-width: 450px;
          line-height: 1.65;
          margin-bottom: 3rem;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
          gap: 1.2rem;
        }

        .feature-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 1.8rem 1.5rem;
          transition: all 0.25s ease;
          cursor: default;
        }
        .feature-card:hover {
          border-color: rgba(96,165,250,0.35);
          background: var(--surface2);
          transform: translateY(-4px);
          box-shadow: 0 14px 44px rgba(96,165,250,0.07);
        }

        .feature-icon { font-size: 2rem; margin-bottom: 1rem; display: block; }

        .feature-title {
          font-family: 'Syne', sans-serif;
          font-size: 1rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
          color: var(--text);
        }
        .feature-desc {
          font-size: 0.875rem;
          color: var(--muted);
          line-height: 1.65;
          font-weight: 300;
        }

        /* ── CTA Banner ── */
        .cta-section {
          position: relative;
          z-index: 1;
          max-width: 860px;
          margin: 0 auto 5rem;
          padding: 0 1.5rem;
        }

        .cta-inner {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 3.5rem 2rem;
          text-align: center;
          overflow: hidden;
          position: relative;
        }
        .cta-inner::before {
          content: '';
          position: absolute;
          top: -90px; left: 50%;
          transform: translateX(-50%);
          width: 500px; height: 230px;
          background: radial-gradient(ellipse, rgba(96,165,250,0.07) 0%, transparent 70%);
          pointer-events: none;
        }

        .cta-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(1.6rem, 4vw, 2.4rem);
          font-weight: 800;
          letter-spacing: -1px;
          margin-bottom: 0.75rem;
          position: relative;
        }
        .cta-sub {
          color: var(--muted);
          font-size: 0.95rem;
          font-weight: 300;
          margin-bottom: 2rem;
          position: relative;
        }

        /* ── Footer ── */
        .home-footer {
          position: relative;
          z-index: 1;
          border-top: 1px solid var(--border);
          padding: 1.5rem 2.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.5rem;
          background: var(--surface);
        }

        .footer-brand {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 0.9rem;
          color: var(--accent);
        }
        .footer-note { font-size: 0.78rem; color: var(--muted); }
        .disclaimer  { font-size: 0.72rem; color: #2e4a6a; font-style: italic; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 576px) {
          .home-nav { padding: 1rem 1.25rem; }
          .stat-item { padding: 1.2rem 0.75rem; }
          .stat-number { font-size: 1.5rem; }
          .home-footer { justify-content: center; text-align: center; }
        }
      `}</style>

      <div className="home-root">
        <canvas ref={canvasRef} className="home-canvas" />

        {/* ── Navbar ── */}
        <nav className="home-nav">
          <div className="nav-logo">
            <div className="nav-logo-dot" />
            HealthAI
          </div>
          <div className="nav-actions">
            <button className="btn-ghost-nav" onClick={() => navigate("/login")}>
              Sign In
            </button>
            <button className="btn-accent-nav" onClick={() => navigate("/register")}>
              Get Started
            </button>
          </div>
        </nav>

        {/* ── Hero ── */}
        <section className="hero-section">
          <div className="hero-glow" />

          <div className="hero-badge">
            <span>✦</span> AI-Powered Health Companion
          </div>

          <h1 className="hero-title">
            Your personal<br />
            <span className="hero-title-accent">health advisor</span><br />
            available 24/7
          </h1>

          <p className="hero-sub">
            Ask questions about symptoms, nutrition, medications, and wellness.{" "}
            <strong>Instant answers</strong>, always available —{" "}
            no waiting rooms, no appointments.
          </p>

          <div className="hero-cta">
            <button className="btn-primary-home" onClick={() => navigate("/register")}>
              Start for Free →
            </button>
            <button className="btn-outline-home" onClick={() => navigate("/login")}>
              I have an account
            </button>
          </div>
        </section>

        {/* ── Stats ── */}
        <div className="stats-bar">
          {[
            { number: "50K+", label: "Questions Answered" },
            { number: "98%",  label: "User Satisfaction"  },
            { number: "24/7", label: "Always Available"   },
            { number: "100%", label: "Private & Secure"   },
          ].map((s) => (
            <div className="stat-item" key={s.label}>
              <div className="stat-number">{s.number}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* ── Features ── */}
        <section className="features-section">
          <p className="section-eyebrow">What we cover</p>
          <h2 className="section-title">
            Everything health,<br />one conversation away
          </h2>
          <p className="section-sub">
            From understanding symptoms to building better habits — get clear, reliable guidance instantly.
          </p>

          <div className="features-grid">
            {features.map((f) => (
              <div className="feature-card" key={f.title}>
                <span className="feature-icon">{f.icon}</span>
                <div className="feature-title">{f.title}</div>
                <div className="feature-desc">{f.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── CTA Banner ── */}
        <div className="cta-section">
          <div className="cta-inner">
            <h2 className="cta-title">Ready to take control<br />of your health?</h2>
            <p className="cta-sub">
              Join thousands of people already using HealthAI to make smarter health decisions.
            </p>
            <button className="btn-primary-home" onClick={() => navigate("/register")}>
              Create a Free Account →
            </button>
          </div>
        </div>

        {/* ── Footer ── */}
        <footer className="home-footer">
          <div className="footer-brand">HealthAI</div>
          <div className="disclaimer">
            ⚠ Not a substitute for professional medical advice. Always consult a qualified doctor.
          </div>
          <div className="footer-note">© 2025 HealthAI. All rights reserved.</div>
        </footer>
      </div>
    </>
  );
}

export default Home;
