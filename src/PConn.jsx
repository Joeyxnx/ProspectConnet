import { useState } from "react";

const theme = {
  navy: "#0B1F3A",
  navyLight: "#122847",
  orange: "#FF5C1A",
  orangeLight: "#FF7A42",
  cream: "#FAF8F4",
  white: "#FFFFFF",
  gray100: "#F2F0EC",
  gray200: "#E4E1DA",
  gray400: "#A8A49C",
  gray600: "#6B6760",
  text: "#1A1814",
};

const fonts = `
  @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800;900&family=Instrument+Sans:wght@400;500;600&display=swap');
`;

const globalStyle = `
  ${fonts}
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: ${theme.cream}; color: ${theme.text}; font-family: 'Instrument Sans', sans-serif; }
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: ${theme.gray100}; }
  ::-webkit-scrollbar-thumb { background: ${theme.gray200}; border-radius: 3px; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes scaleIn {
    from { opacity: 0; transform: scale(0.96); }
    to { opacity: 1; transform: scale(1); }
  }

  .fade-up { animation: fadeUp 0.5s ease both; }
  .fade-up-1 { animation: fadeUp 0.5s 0.1s ease both; }
  .fade-up-2 { animation: fadeUp 0.5s 0.2s ease both; }
  .fade-up-3 { animation: fadeUp 0.5s 0.3s ease both; }
  .fade-up-4 { animation: fadeUp 0.5s 0.4s ease both; }

  button { cursor: pointer; font-family: 'Instrument Sans', sans-serif; }
  input, select, textarea { font-family: 'Instrument Sans', sans-serif; }
  a { text-decoration: none; }
`;

// ─── DATA ───────────────────────────────────────────────────────────────────

const ATHLETES = [
  { id: 1, initials: "MK", name: "Marcus Kim", sport: "Basketball", position: "Point Guard", age: 16, level: "U17", location: "Brampton, ON", stats: [{ label: "PPG", val: "28.4" }, { label: "APG", val: "9.2" }, { label: "Views", val: "847" }], color: ["#FF6B35", "#F7C59F"] },
  { id: 2, initials: "SL", name: "Sofia Laurent", sport: "Swimming", position: "Freestyle", age: 15, level: "U16", location: "Toronto, ON", stats: [{ label: "100m PB", val: "57.3s" }, { label: "Regional", val: "3×" }, { label: "Views", val: "612" }], color: ["#7C3AED", "#A78BFA"] },
  { id: 3, initials: "JR", name: "Jordan Rivera", sport: "Soccer", position: "Forward", age: 14, level: "U15", location: "Mississauga, ON", stats: [{ label: "Goals", val: "18" }, { label: "Assists", val: "11" }, { label: "Views", val: "1.1K" }], color: [theme.orange, "#FFB347"] },
  { id: 4, initials: "AP", name: "Aiden Park", sport: "Hockey", position: "Centre", age: 15, level: "U16", location: "Burlington, ON", stats: [{ label: "Goals", val: "31" }, { label: "Points", val: "44" }, { label: "Views", val: "923" }], color: ["#E11D48", "#FB7185"] },
  { id: 5, initials: "TW", name: "Tiana Webb", sport: "Track", position: "Sprinter", age: 16, level: "U17", location: "Scarborough, ON", stats: [{ label: "100m PB", val: "11.8s" }, { label: "Medals", val: "5" }, { label: "Views", val: "541" }], color: ["#0891B2", "#67E8F9"] },
  { id: 6, initials: "LS", name: "Luca Santini", sport: "Tennis", position: "Singles", age: 14, level: "U15", location: "Oakville, ON", stats: [{ label: "Ranking", val: "#12" }, { label: "Win%", val: "74%" }, { label: "Views", val: "389" }], color: ["#059669", "#6EE7B7"] },
];

const POSTS = [
  {
    id: 1, initials: "MK", name: "Marcus Kim", detail: "🏀 Basketball · PG · Age 16 · Brampton, ON · 2h ago",
    sport: "Basketball", sportEmoji: "🏀",
    body: "Huge game last night against Oakville Central. Dropped a career-high and we took the win to stay undefeated this season! Highlight reel dropping tomorrow. Thanks to everyone who came out 🙏",
    statBlock: [{ label: "Points", val: "34" }, { label: "Assists", val: "11" }, { label: "Rebounds", val: "6" }],
    likes: 142, comments: 28, color: ["#FF6B35", "#F7C59F"], isScout: false,
  },
  {
    id: 2, initials: "SL", name: "Sofia Laurent", detail: "🏊 Swimming · Freestyle · Age 15 · Toronto, ON · 5h ago",
    sport: "Swimming", sportEmoji: "🏊",
    body: "Just got back from the Ontario Regional Championships. Set a new personal best in the 100m freestyle! Super grateful for my coach @CoachTamara who pushed me every session 💪",
    hasMedia: true, mediaLabel: "Race Highlight — 100m Freestyle Final",
    likes: 89, comments: 14, color: ["#7C3AED", "#A78BFA"], isScout: false,
  },
  {
    id: 3, initials: "DT", name: "Coach Dave Thornton", detail: "🎓 U17 Soccer · Oakville FC · Verified Scout · 8h ago",
    sport: "Scout", sportEmoji: "📢",
    body: "OPEN TRYOUT — Oakville FC U17 Elite\n\nWe have 3 spots open for the upcoming season. Looking for midfielders and a goalkeeper. Players born 2009–2010. Tryout is March 15th @ Sheridan College fields.\n\nDM me or click Apply to register your interest!",
    likes: 56, comments: 31, color: [theme.navy, "#4A7AB5"], isScout: true,
  },
];

const SCOUTS = [
  { initials: "DT", name: "Coach Dave T.", role: "Oakville FC · U17 Soccer", color: ["#059669", theme.orange] },
  { initials: "SM", name: "Sarah Mitchell", role: "York Lions · Basketball", color: ["#1D4ED8", "#60A5FA"] },
  { initials: "RJ", name: "Rob Janssen", role: "Swimming Canada · Talent ID", color: ["#7C3AED", "#A78BFA"] },
];

const OPPORTUNITIES = [
  { sport: "⚽ Soccer", title: "Oakville FC U17 — Open Tryout", meta: "📅 March 15 · 📍 Oakville, ON" },
  { sport: "🏀 Basketball", title: "GTA Elite Showcase Camp", meta: "📅 April 2 · 📍 Mississauga, ON" },
  { sport: "🏒 Hockey", title: "AAA Development Skate — U16", meta: "📅 March 22 · 📍 Burlington, ON" },
];

const SPORT_FILTERS = ["All Sports", "⚽ Soccer", "🏀 Basketball", "🏊 Swimming", "🏈 Football", "🎾 Tennis", "🏒 Hockey", "U13", "U15", "U17", "📍 GTA"];

// ─── SMALL COMPONENTS ────────────────────────────────────────────────────────

const Avatar = ({ initials, color, size = 44, fontSize = 20 }) => (
  <div style={{
    width: size, height: size, borderRadius: "50%", flexShrink: 0,
    background: `linear-gradient(135deg, ${color[0]}, ${color[1]})`,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800,
    fontSize, color: "#fff", letterSpacing: "0.5px",
  }}>{initials}</div>
);

const Btn = ({ children, variant = "primary", onClick, style = {}, full = false }) => {
  const [hov, setHov] = useState(false);
  const base = {
    padding: "10px 22px", borderRadius: 8, fontSize: 14, fontWeight: 600,
    border: "none", transition: "all 0.15s", cursor: "pointer", width: full ? "100%" : "auto",
    ...style,
  };
  const styles = {
    primary: { background: hov ? theme.orangeLight : theme.orange, color: "#fff" },
    ghost: { background: "transparent", border: `1.5px solid ${theme.gray200}`, color: hov ? theme.text : theme.gray600 },
    outline: { background: "transparent", border: `1.5px solid ${theme.orange}`, color: theme.orange, ...(hov ? { background: theme.orange, color: "#fff" } : {}) },
    navy: { background: hov ? theme.navyLight : theme.navy, color: "#fff" },
    sm: { background: hov ? theme.orangeLight : theme.orange, color: "#fff", padding: "6px 14px", fontSize: 12 },
  };
  return (
    <button style={{ ...base, ...styles[variant] }} onClick={onClick}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
      {children}
    </button>
  );
};

const Card = ({ children, style = {}, className = "" }) => (
  <div className={className} style={{
    background: theme.white, border: `1px solid ${theme.gray200}`,
    borderRadius: 16, overflow: "hidden", ...style,
  }}>{children}</div>
);

const SportBadge = ({ emoji, sport, isScout }) => (
  <span style={{
    background: isScout ? "#FFF0EB" : theme.gray100,
    color: isScout ? theme.orange : theme.gray600,
    border: `1px solid ${isScout ? "#FFD0BD" : theme.gray200}`,
    fontSize: 11, fontWeight: 600, padding: "4px 12px", borderRadius: 100,
    whiteSpace: "nowrap", flexShrink: 0,
  }}>{emoji} {sport}</span>
);

// ─── NAVBAR ──────────────────────────────────────────────────────────────────

const Navbar = ({ isLoggedIn, page, setPage, openModal, logout }) => (
  <nav style={{
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "0 40px", height: 64,
    background: theme.navy,
    position: "sticky", top: 0, zIndex: 100,
    boxShadow: "0 2px 20px rgba(11,31,58,0.15)",
  }}>
    {/* Logo */}
    <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 26, color: "#fff", letterSpacing: 1, cursor: "pointer" }}
      onClick={() => isLoggedIn && setPage("feed")}>
      PROSPECT<span style={{ color: theme.orange }}>CONNECT</span>
    </div>

    {/* App Nav */}
    {isLoggedIn ? (
      <div style={{ display: "flex", gap: 4 }}>
        {[["feed", "🏠 Feed"], ["discover", "🔍 Discover"], ["profile", "👤 Profile"], ["messages", "💬 Messages"]].map(([p, label]) => (
          <button key={p} onClick={() => setPage(p)} style={{
            background: page === p ? "rgba(255,92,26,0.15)" : "transparent",
            border: "none", color: page === p ? theme.orange : "rgba(255,255,255,0.65)",
            padding: "8px 16px", borderRadius: 8, fontSize: 14, fontWeight: 500,
            cursor: "pointer", transition: "all 0.15s", position: "relative",
          }}>
            {label}
            {p === "messages" && <span style={{ position: "absolute", top: 4, right: 8, background: theme.orange, color: "#fff", fontSize: 9, fontWeight: 700, padding: "1px 5px", borderRadius: 100 }}>3</span>}
          </button>
        ))}
      </div>
    ) : (
      <div style={{ display: "flex", gap: 4 }}>
        {["For Athletes", "For Coaches", "Pricing"].map(l => (
          <button key={l} style={{ background: "transparent", border: "none", color: "rgba(255,255,255,0.65)", padding: "8px 14px", fontSize: 14, cursor: "pointer" }}>{l}</button>
        ))}
      </div>
    )}

    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
      {isLoggedIn ? (
        <Btn variant="ghost" onClick={logout} style={{ color: "rgba(255,255,255,0.7)", borderColor: "rgba(255,255,255,0.2)" }}>Log Out</Btn>
      ) : (
        <>
          <Btn variant="ghost" onClick={() => openModal("login")} style={{ color: "rgba(255,255,255,0.8)", borderColor: "rgba(255,255,255,0.25)" }}>Log In</Btn>
          <Btn variant="primary" onClick={() => openModal("signup")}>Get Started</Btn>
        </>
      )}
    </div>
  </nav>
);

// ─── LANDING PAGE ─────────────────────────────────────────────────────────────

const Landing = ({ openModal }) => (
  <div>
    {/* Hero */}
    <div style={{
      background: theme.navy, minHeight: "calc(100vh - 64px)",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      textAlign: "center", padding: "80px 20px", position: "relative", overflow: "hidden",
    }}>
      {/* BG texture */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.04,
        backgroundImage: "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)",
        backgroundSize: "30px 30px",
      }} />
      <div style={{
        position: "absolute", width: 600, height: 600, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,92,26,0.12) 0%, transparent 70%)",
        top: "50%", left: "50%", transform: "translate(-50%,-50%)",
      }} />

      <div className="fade-up" style={{
        background: "rgba(255,92,26,0.12)", border: "1px solid rgba(255,92,26,0.3)",
        color: theme.orange, padding: "6px 18px", borderRadius: 100,
        fontSize: 11, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase",
        marginBottom: 32,
      }}>🏆 The Network Built for Young Athletes</div>

      <h1 className="fade-up-1" style={{
        fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900,
        fontSize: "clamp(72px, 14vw, 160px)", lineHeight: 0.88,
        color: "#fff", letterSpacing: 2, marginBottom: 32,
      }}>
        GET<br /><span style={{ color: theme.orange }}>DISCOVERED.</span>
      </h1>

      <p className="fade-up-2" style={{
        fontSize: 18, color: "rgba(255,255,255,0.6)", maxWidth: 520,
        lineHeight: 1.65, marginBottom: 44,
      }}>
        The professional network for young athletes. Build your profile, share your highlights, and connect with coaches and scouts who are actively looking for talent.
      </p>

      <div className="fade-up-3" style={{ display: "flex", gap: 12 }}>
        <Btn variant="primary" onClick={() => openModal("signup")} style={{ padding: "14px 36px", fontSize: 16, borderRadius: 10 }}>
          Create Your Profile
        </Btn>
        <Btn variant="ghost" onClick={() => openModal("login")} style={{ padding: "14px 36px", fontSize: 16, borderRadius: 10, color: "rgba(255,255,255,0.8)", borderColor: "rgba(255,255,255,0.25)" }}>
          I'm a Coach / Scout
        </Btn>
      </div>

      <div className="fade-up-4" style={{ display: "flex", gap: 56, marginTop: 80 }}>
        {[["12K+", "Athletes"], ["840+", "Coaches & Scouts"], ["23", "Sports"], ["180+", "Schools"]].map(([n, l]) => (
          <div key={l} style={{ textAlign: "center" }}>
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 52, color: theme.orange, lineHeight: 1 }}>{n}</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginTop: 4 }}>{l}</div>
          </div>
        ))}
      </div>
    </div>

    {/* Features */}
    <div style={{ padding: "100px 40px", background: theme.cream }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", color: theme.orange, marginBottom: 12 }}>// Why ProspectConnect</div>
        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: "clamp(42px, 6vw, 80px)", color: theme.navy, lineHeight: 0.95, marginBottom: 60 }}>
          EVERYTHING A<br />YOUNG ATHLETE NEEDS
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {[
            ["🎯", "Athlete Profiles", "Build a professional profile showcasing your stats, achievements, highlight videos, and academic standing. Your digital recruiting résumé."],
            ["🎬", "Highlight Reels", "Upload and share game footage, training videos, and key moments. Let your play do the talking directly to coaches and scouts."],
            ["🔍", "Scout Discovery", "Coaches and scouts search by sport, position, age, region, and stats. Get found by the right people at the right time."],
            ["📊", "Performance Stats", "Track and display your performance data, personal records, and season stats in a format coaches actually care about."],
            ["💬", "Safe Messaging", "Parent-monitored messaging between athletes and verified coaches. Every conversation is transparent and logged."],
            ["🏅", "Opportunities Board", "Showcases, tryouts, camps, and scholarship opportunities posted by verified organizations — all in one place."],
          ].map(([icon, title, desc]) => (
            <div key={title} style={{
              background: theme.white, border: `1px solid ${theme.gray200}`,
              borderRadius: 16, padding: 32, transition: "all 0.2s", cursor: "default",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = theme.orange; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(255,92,26,0.08)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = theme.gray200; e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ fontSize: 38, marginBottom: 18 }}>{icon}</div>
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 24, color: theme.navy, marginBottom: 10 }}>{title}</div>
              <div style={{ fontSize: 14, color: theme.gray600, lineHeight: 1.65 }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

// ─── LEFT SIDEBAR ─────────────────────────────────────────────────────────────

const LeftSidebar = ({ page, setPage }) => (
  <div style={{ position: "sticky", top: 80, height: "fit-content", display: "flex", flexDirection: "column", gap: 14 }}>
    {/* Profile mini card */}
    <Card>
      <div style={{ height: 72, background: `linear-gradient(135deg, ${theme.navy}, #1a3a6e)`, position: "relative" }}>
        <div style={{
          position: "absolute", inset: 0, opacity: 0.06,
          backgroundImage: "repeating-linear-gradient(-45deg, #fff 0, #fff 1px, transparent 0, transparent 20px)",
          backgroundSize: "20px 20px",
        }} />
        <div style={{
          width: 60, height: 60, borderRadius: "50%",
          background: `linear-gradient(135deg, ${theme.orange}, #FFB347)`,
          border: `3px solid ${theme.white}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 26, color: "#fff",
          position: "absolute", bottom: -30, left: 20,
        }}>JR</div>
      </div>
      <div style={{ padding: "40px 20px 20px" }}>
        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 20, color: theme.navy }}>Jordan Rivera</div>
        <div style={{ color: theme.orange, fontSize: 13, fontWeight: 600, margin: "3px 0 4px" }}>⚽ Soccer · Forward · #9</div>
        <div style={{ color: theme.gray400, fontSize: 12 }}>📍 Mississauga, ON</div>
        <div style={{ display: "flex", borderTop: `1px solid ${theme.gray100}`, marginTop: 16, paddingTop: 14 }}>
          {[["847", "Views"], ["34", "Connects"], ["12", "Scouts"]].map(([n, l]) => (
            <div key={l} style={{ flex: 1, textAlign: "center" }}>
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 22, color: theme.navy }}>{n}</div>
              <div style={{ fontSize: 10, color: theme.gray400, textTransform: "uppercase", letterSpacing: 1 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </Card>

    {/* Nav Menu */}
    <Card style={{ overflow: "visible" }}>
      {[
        ["feed", "🏠", "Feed"],
        ["discover", "🔍", "Discover Athletes"],
        ["profile", "👤", "My Profile"],
        ["messages", "💬", "Messages", 3],
        ["opportunities", "🏅", "Opportunities"],
      ].map(([p, icon, label, badge]) => (
        <div key={p} onClick={() => setPage(p)} style={{
          display: "flex", alignItems: "center", gap: 12,
          padding: "13px 20px",
          borderBottom: `1px solid ${theme.gray100}`,
          background: page === p ? "#FFF0EB" : "transparent",
          color: page === p ? theme.orange : theme.gray600,
          fontWeight: page === p ? 600 : 500,
          fontSize: 14, cursor: "pointer", transition: "all 0.15s",
        }}>
          <span style={{ fontSize: 18, width: 24, textAlign: "center" }}>{icon}</span>
          {label}
          {badge && <span style={{ marginLeft: "auto", background: theme.orange, color: "#fff", fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 100 }}>{badge}</span>}
        </div>
      ))}
    </Card>
  </div>
);

// ─── RIGHT SIDEBAR ────────────────────────────────────────────────────────────

const RightSidebar = () => {
  const [connected, setConnected] = useState({});
  return (
    <div style={{ position: "sticky", top: 80, height: "fit-content", display: "flex", flexDirection: "column", gap: 14 }}>
      {/* Nearby Scouts */}
      <Card style={{ padding: 20 }}>
        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 18, color: theme.navy, marginBottom: 14, letterSpacing: 0.5 }}>NEARBY SCOUTS</div>
        {SCOUTS.map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: i < SCOUTS.length - 1 ? `1px solid ${theme.gray100}` : "none" }}>
            <Avatar initials={s.initials} color={s.color} size={38} fontSize={16} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: theme.navy, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{s.name}</div>
              <div style={{ fontSize: 11, color: theme.gray400 }}>{s.role}</div>
            </div>
            <button onClick={() => setConnected(prev => ({ ...prev, [i]: !prev[i] }))} style={{
              background: connected[i] ? theme.navy : "transparent",
              border: `1.5px solid ${connected[i] ? theme.navy : theme.orange}`,
              color: connected[i] ? "#fff" : theme.orange,
              padding: "5px 12px", borderRadius: 6, fontSize: 12, fontWeight: 600,
              cursor: "pointer", flexShrink: 0, transition: "all 0.15s",
            }}>{connected[i] ? "✓ Connected" : "Connect"}</button>
          </div>
        ))}
      </Card>

      {/* Opportunities */}
      <Card style={{ padding: 20 }}>
        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 18, color: theme.navy, marginBottom: 14, letterSpacing: 0.5 }}>OPPORTUNITIES</div>
        {OPPORTUNITIES.map((o, i) => (
          <div key={i} style={{
            background: theme.gray100, border: `1px solid ${theme.gray200}`,
            borderRadius: 10, padding: 14, marginBottom: i < OPPORTUNITIES.length - 1 ? 10 : 0,
            cursor: "pointer", transition: "all 0.15s",
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = theme.orange; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = theme.gray200; }}>
            <div style={{ fontSize: 10, color: theme.orange, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>{o.sport}</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: theme.navy, marginBottom: 4 }}>{o.title}</div>
            <div style={{ fontSize: 11, color: theme.gray400 }}>{o.meta}</div>
          </div>
        ))}
      </Card>

      {/* Trending */}
      <Card style={{ padding: 20 }}>
        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 18, color: theme.navy, marginBottom: 14, letterSpacing: 0.5 }}>TRENDING</div>
        {[["Soccer", "#OntarioRegionals", "284 posts"], ["Basketball", "#GTAShowcase2025", "196 posts"], ["Swimming", "#PersonalBest", "141 posts"]].map(([sport, tag, count]) => (
          <div key={tag} style={{ padding: "10px 0", borderBottom: `1px solid ${theme.gray100}`, cursor: "pointer" }}>
            <div style={{ fontSize: 10, color: theme.gray400, textTransform: "uppercase", letterSpacing: 1 }}>{sport}</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: theme.navy, margin: "3px 0 2px" }}
              onMouseEnter={e => e.target.style.color = theme.orange}
              onMouseLeave={e => e.target.style.color = theme.navy}>{tag}</div>
            <div style={{ fontSize: 11, color: theme.gray400 }}>{count}</div>
          </div>
        ))}
      </Card>
    </div>
  );
};

// ─── FEED PAGE ────────────────────────────────────────────────────────────────

const PostCard = ({ post }) => {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(post.likes);

  const handleLike = () => {
    setLiked(l => !l);
    setLikes(n => liked ? n - 1 : n + 1);
  };

  return (
    <Card className="fade-up">
      <div style={{ padding: "20px 20px 0", display: "flex", alignItems: "flex-start", gap: 12 }}>
        <Avatar initials={post.initials} color={post.color} size={44} fontSize={20} />
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 600, fontSize: 15, color: theme.navy }}>{post.name}</div>
          <div style={{ fontSize: 12, color: theme.gray400, marginTop: 2 }}>{post.detail}</div>
        </div>
        <SportBadge emoji={post.sportEmoji} sport={post.sport} isScout={post.isScout} />
      </div>

      <div style={{ padding: "14px 20px", fontSize: 14, lineHeight: 1.65, color: theme.gray600, whiteSpace: "pre-line" }}>
        {post.isScout && <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 18, color: theme.navy, marginBottom: 8 }}>🏅 {post.body.split("\n")[0]}</div>}
        {post.isScout ? post.body.split("\n").slice(1).join("\n") : post.body}
      </div>

      {post.statBlock && (
        <div style={{ margin: "0 20px 16px", background: theme.gray100, border: `1px solid ${theme.gray200}`, borderLeft: `3px solid ${theme.orange}`, borderRadius: 10, padding: "14px 16px", display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
          {post.statBlock.map(({ label, val }) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 30, color: theme.navy, lineHeight: 1 }}>{val}</div>
              <div style={{ fontSize: 10, color: theme.gray400, textTransform: "uppercase", letterSpacing: 1, marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>
      )}

      {post.hasMedia && (
        <div style={{ margin: "0 20px 16px", background: theme.gray100, border: `1px solid ${theme.gray200}`, borderRadius: 10, height: 200, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 8, color: theme.gray400, fontSize: 13, cursor: "pointer" }}>
          <div style={{ fontSize: 40 }}>🎬</div>
          <div>{post.mediaLabel}</div>
        </div>
      )}

      <div style={{ display: "flex", gap: 4, padding: "10px 14px 14px", borderTop: `1px solid ${theme.gray100}`, marginTop: 4 }}>
        <button onClick={handleLike} style={{
          display: "flex", alignItems: "center", gap: 6,
          background: liked ? "#FFF0EB" : "transparent",
          border: liked ? `1px solid #FFD0BD` : "1px solid transparent",
          color: liked ? theme.orange : theme.gray400,
          padding: "7px 12px", borderRadius: 8, fontSize: 13, fontWeight: liked ? 600 : 400,
          cursor: "pointer", transition: "all 0.15s",
        }}>🔥 {likes}</button>
        <button style={{ display: "flex", alignItems: "center", gap: 6, background: "transparent", border: "none", color: theme.gray400, padding: "7px 12px", borderRadius: 8, fontSize: 13, cursor: "pointer" }}>
          💬 {post.comments} Comments
        </button>
        <button style={{ display: "flex", alignItems: "center", gap: 6, background: "transparent", border: "none", color: theme.gray400, padding: "7px 12px", borderRadius: 8, fontSize: 13, cursor: "pointer" }}>
          🔗 Share
        </button>
        {post.isScout ? (
          <Btn variant="primary" style={{ marginLeft: "auto", padding: "7px 18px", fontSize: 13 }}>Apply Now →</Btn>
        ) : (
          <button style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6, background: "transparent", border: "none", color: theme.gray400, padding: "7px 12px", borderRadius: 8, fontSize: 13, cursor: "pointer" }}>
            ⭐ Scout Note
          </button>
        )}
      </div>
    </Card>
  );
};

const FeedPage = () => {
  const [composerText, setComposerText] = useState("");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Composer */}
      <Card style={{ padding: 20 }}>
        <div style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 14 }}>
          <div style={{ width: 40, height: 40, borderRadius: "50%", background: `linear-gradient(135deg, ${theme.orange}, #FFB347)`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 18, color: "#fff", flexShrink: 0 }}>JR</div>
          <input
            value={composerText}
            onChange={e => setComposerText(e.target.value)}
            placeholder="Share a highlight, achievement, or update..."
            style={{ flex: 1, background: theme.gray100, border: `1px solid ${theme.gray200}`, borderRadius: 10, padding: "12px 16px", color: theme.text, fontSize: 14, outline: "none", transition: "border-color 0.2s" }}
            onFocus={e => e.target.style.borderColor = theme.orange}
            onBlur={e => e.target.style.borderColor = theme.gray200}
          />
        </div>
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
          {["🎬 Video", "📊 Stats", "🏆 Achievement"].map(l => (
            <button key={l} style={{ background: "transparent", border: `1px solid ${theme.gray200}`, color: theme.gray600, padding: "7px 14px", borderRadius: 7, fontSize: 12, cursor: "pointer" }}>{l}</button>
          ))}
          <Btn variant="primary" style={{ padding: "7px 18px", fontSize: 13 }}>Post</Btn>
        </div>
      </Card>

      {POSTS.map(post => <PostCard key={post.id} post={post} />)}
    </div>
  );
};

// ─── DISCOVER PAGE ────────────────────────────────────────────────────────────

const DiscoverPage = ({ setPage }) => {
  const [activeFilter, setActiveFilter] = useState("All Sports");
  const [search, setSearch] = useState("");

  return (
    <div>
      <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 36, color: theme.navy, letterSpacing: 1, marginBottom: 4 }}>DISCOVER ATHLETES</div>
      <p style={{ color: theme.gray400, fontSize: 14, marginBottom: 20 }}>Find talented youth athletes by sport, position, age, and location.</p>

      <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search by name, sport, position..."
          style={{ flex: 1, background: theme.white, border: `1.5px solid ${theme.gray200}`, color: theme.text, padding: "12px 18px", borderRadius: 10, fontSize: 14, outline: "none", transition: "border-color 0.2s" }}
          onFocus={e => e.target.style.borderColor = theme.orange}
          onBlur={e => e.target.style.borderColor = theme.gray200}
        />
        <Btn variant="navy" style={{ padding: "0 28px", borderRadius: 10, fontSize: 15 }}>Search</Btn>
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
        {SPORT_FILTERS.map(f => (
          <button key={f} onClick={() => setActiveFilter(f)} style={{
            background: activeFilter === f ? theme.orange : theme.white,
            border: `1.5px solid ${activeFilter === f ? theme.orange : theme.gray200}`,
            color: activeFilter === f ? "#fff" : theme.gray600,
            padding: "7px 16px", borderRadius: 100, fontSize: 13, fontWeight: activeFilter === f ? 600 : 400,
            cursor: "pointer", transition: "all 0.15s",
          }}>{f}</button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16 }}>
        {ATHLETES.map(a => (
          <Card key={a.id} style={{ padding: 20, cursor: "pointer", transition: "all 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = theme.orange; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(255,92,26,0.08)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = theme.gray200; e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
            onClick={() => setPage("profile")}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
              <Avatar initials={a.initials} color={a.color} size={52} fontSize={24} />
              <div>
                <div style={{ fontWeight: 600, fontSize: 15, color: theme.navy }}>{a.name}</div>
                <div style={{ fontSize: 12, color: theme.orange, fontWeight: 500, margin: "2px 0" }}>{a.sport} · {a.position}</div>
                <div style={{ fontSize: 12, color: theme.gray400 }}>📍 {a.location} · Age {a.age} · {a.level}</div>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, borderTop: `1px solid ${theme.gray100}`, paddingTop: 14 }}>
              {a.stats.map(({ label, val }) => (
                <div key={label} style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 20, color: theme.navy }}>{val}</div>
                  <div style={{ fontSize: 10, color: theme.gray400, textTransform: "uppercase", letterSpacing: 1 }}>{label}</div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// ─── PROFILE PAGE ─────────────────────────────────────────────────────────────

const ProfilePage = () => (
  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
    <Card>
      <div style={{ height: 180, background: `linear-gradient(135deg, ${theme.navy}, #1a3a6e)`, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.05, backgroundImage: "repeating-linear-gradient(-45deg, #fff 0, #fff 1px, transparent 0, transparent 30px)", backgroundSize: "30px 30px" }} />
        <div style={{
          width: 96, height: 96, borderRadius: "50%",
          background: `linear-gradient(135deg, ${theme.orange}, #FFB347)`,
          border: `4px solid ${theme.white}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 42, color: "#fff",
          position: "absolute", bottom: -48, left: 32,
        }}>JR</div>
      </div>
      <div style={{ padding: "60px 32px 24px" }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 36, color: theme.navy }}>Jordan Rivera</div>
            <div style={{ color: theme.gray600, fontSize: 15, margin: "6px 0 14px" }}>⚽ Soccer Forward · #9 · Mississauga FC U15 · Class of 2027</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {["⚽ Soccer", "Forward", "U15", "Left Foot", "Mississauga, ON", "GPA 3.8"].map(t => (
                <span key={t} style={{ background: "#FFF0EB", border: "1px solid #FFD0BD", color: theme.orange, padding: "4px 14px", borderRadius: 100, fontSize: 12, fontWeight: 600 }}>{t}</span>
              ))}
            </div>
          </div>
          <Btn variant="navy">Edit Profile</Btn>
        </div>
      </div>
      <div style={{ display: "flex", gap: 32, padding: "20px 32px", borderTop: `1px solid ${theme.gray100}`, background: theme.gray100 }}>
        {[["18", "Goals This Season"], ["11", "Assists"], ["1.1K", "Profile Views"], ["12", "Scout Views"], ["34", "Connections"]].map(([n, l]) => (
          <div key={l} style={{ textAlign: "center" }}>
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 30, color: theme.navy }}>{n}</div>
            <div style={{ fontSize: 11, color: theme.gray400, textTransform: "uppercase", letterSpacing: 1, marginTop: 2 }}>{l}</div>
          </div>
        ))}
      </div>
    </Card>

    <Card style={{ padding: 24 }}>
      <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 22, color: theme.navy, marginBottom: 16, letterSpacing: 0.5 }}>🏆 Achievements</div>
      {[
        ["🥇", "Ontario Regional Champions — U15 Division", "Mississauga FC · Fall 2024"],
        ["⭐", "Tournament MVP — GTA Youth Soccer Cup", "August 2024 · 4 goals, 3 assists in tournament"],
        ["🎯", "Top Scorer — Peel Region U15 League", "2024 Season · 18 goals in 20 games"],
      ].map(([icon, title, detail]) => (
        <div key={title} style={{ display: "flex", gap: 14, padding: "14px 0", borderBottom: `1px solid ${theme.gray100}` }}>
          <div style={{ fontSize: 28 }}>{icon}</div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14, color: theme.navy }}>{title}</div>
            <div style={{ fontSize: 12, color: theme.gray400, marginTop: 3 }}>{detail}</div>
          </div>
        </div>
      ))}
    </Card>

    <Card style={{ padding: 24 }}>
      <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 22, color: theme.navy, marginBottom: 16, letterSpacing: 0.5 }}>🎬 Highlight Videos</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 12 }}>
        {["Regional Final Highlights", "GTA Cup MVP Reel", "Training Session — Skills", "Hat-trick vs North York FC"].map(v => (
          <div key={v} style={{ background: theme.gray100, border: `1px solid ${theme.gray200}`, borderRadius: 10, aspectRatio: "16/9", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 8, color: theme.gray400, fontSize: 12, cursor: "pointer", transition: "border-color 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.borderColor = theme.orange}
            onMouseLeave={e => e.currentTarget.style.borderColor = theme.gray200}>
            <div style={{ fontSize: 32 }}>▶️</div>
            <div>{v}</div>
          </div>
        ))}
      </div>
    </Card>

    <Card style={{ padding: 24 }}>
      <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 22, color: theme.navy, marginBottom: 16, letterSpacing: 0.5 }}>📊 Season Stats</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
        {[["20", "Games"], ["18", "Goals"], ["11", "Assists"], ["1.45", "G/Game"]].map(([n, l]) => (
          <div key={l} style={{ textAlign: "center", background: theme.gray100, borderRadius: 12, padding: "18px 12px" }}>
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 40, color: theme.navy, lineHeight: 1 }}>{n}</div>
            <div style={{ fontSize: 11, color: theme.gray400, textTransform: "uppercase", letterSpacing: 1, marginTop: 6 }}>{l}</div>
          </div>
        ))}
      </div>
    </Card>
  </div>
);

// ─── MESSAGES PAGE ────────────────────────────────────────────────────────────

const MessagesPage = () => (
  <div>
    <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 36, color: theme.navy, letterSpacing: 1, marginBottom: 20 }}>MESSAGES</div>
    <Card style={{ padding: 60, textAlign: "center" }}>
      <div style={{ fontSize: 48, marginBottom: 16 }}>💬</div>
      <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 22, color: theme.navy, marginBottom: 8 }}>Your Inbox</div>
      <div style={{ color: theme.gray400, fontSize: 14 }}>Messaging with coaches and scouts — all conversations are parent-monitored for safety.</div>
    </Card>
  </div>
);

// ─── MODAL ────────────────────────────────────────────────────────────────────

const Modal = ({ type, setType, onEnter, onClose }) => {
  const [role, setRole] = useState("Athlete");

  return (
    <div onClick={e => e.target === e.currentTarget && onClose()} style={{
      position: "fixed", inset: 0, background: "rgba(11,31,58,0.7)",
      backdropFilter: "blur(8px)", zIndex: 1000,
      display: "flex", alignItems: "center", justifyContent: "center",
      animation: "fadeIn 0.2s ease",
    }}>
      <div style={{ background: theme.white, borderRadius: 20, padding: 44, width: "100%", maxWidth: 460, position: "relative", animation: "scaleIn 0.25s ease" }}>
        <button onClick={onClose} style={{ position: "absolute", top: 16, right: 20, background: "none", border: "none", fontSize: 22, color: theme.gray400, cursor: "pointer" }}>×</button>

        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 30, color: theme.navy, marginBottom: 6, letterSpacing: 1 }}>
          PROSPECT<span style={{ color: theme.orange }}>CONNECT</span>
        </div>
        <div style={{ color: theme.gray400, fontSize: 14, marginBottom: 28 }}>
          {type === "signup" ? "Create your free profile and get discovered." : "Welcome back. Let's get to work."}
        </div>

        {type === "signup" && (
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, color: theme.gray400, marginBottom: 8 }}>I am a...</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
              {[["🏃", "Athlete"], ["👪", "Parent"], ["🎓", "Coach/Scout"]].map(([icon, r]) => (
                <div key={r} onClick={() => setRole(r)} style={{
                  background: role === r ? theme.orange : theme.gray100,
                  border: `1.5px solid ${role === r ? theme.orange : theme.gray200}`,
                  color: role === r ? "#fff" : theme.gray600,
                  borderRadius: 10, padding: "12px 8px", textAlign: "center",
                  cursor: "pointer", fontSize: 13, fontWeight: 600, transition: "all 0.15s",
                }}>
                  <div style={{ fontSize: 22, marginBottom: 4 }}>{icon}</div>
                  {r}
                </div>
              ))}
            </div>
          </div>
        )}

        {type === "signup" && (
          <div style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, color: theme.gray400, display: "block", marginBottom: 8 }}>Full Name</label>
            <input placeholder="Jordan Rivera" style={{ width: "100%", background: theme.gray100, border: `1.5px solid ${theme.gray200}`, color: theme.text, padding: "12px 16px", borderRadius: 8, fontSize: 14, outline: "none" }} />
          </div>
        )}

        <div style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, color: theme.gray400, display: "block", marginBottom: 8 }}>Email</label>
          <input placeholder="you@email.com" type="email" style={{ width: "100%", background: theme.gray100, border: `1.5px solid ${theme.gray200}`, color: theme.text, padding: "12px 16px", borderRadius: 8, fontSize: 14, outline: "none" }} />
        </div>

        {type === "signup" && (
          <div style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, color: theme.gray400, display: "block", marginBottom: 8 }}>Sport</label>
            <select style={{ width: "100%", background: theme.gray100, border: `1.5px solid ${theme.gray200}`, color: theme.text, padding: "12px 16px", borderRadius: 8, fontSize: 14, outline: "none" }}>
              {["⚽ Soccer", "🏀 Basketball", "🏊 Swimming", "🏈 Football", "🎾 Tennis", "⚾ Baseball", "🏒 Hockey", "Other"].map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        )}

        <div style={{ marginBottom: 20 }}>
          <label style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, color: theme.gray400, display: "block", marginBottom: 8 }}>Password</label>
          <input placeholder="••••••••" type="password" style={{ width: "100%", background: theme.gray100, border: `1.5px solid ${theme.gray200}`, color: theme.text, padding: "12px 16px", borderRadius: 8, fontSize: 14, outline: "none" }} />
        </div>

        <Btn variant="primary" onClick={onEnter} full style={{ padding: "14px", fontSize: 15, borderRadius: 10 }}>
          {type === "signup" ? "Create My Profile →" : "Log In →"}
        </Btn>

        <div style={{ textAlign: "center", marginTop: 20, fontSize: 13, color: theme.gray400 }}>
          {type === "signup" ? "Already have an account? " : "Don't have an account? "}
          <span onClick={() => setType(type === "signup" ? "login" : "signup")} style={{ color: theme.orange, fontWeight: 600, cursor: "pointer" }}>
            {type === "signup" ? "Log in" : "Sign up free"}
          </span>
        </div>
      </div>
    </div>
  );
};

// ─── APP ROOT ─────────────────────────────────────────────────────────────────

export default function ProspectConnect() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [page, setPage] = useState("feed");
  const [modal, setModal] = useState(null); // "signup" | "login" | null
  const [modalType, setModalType] = useState("signup");

  const openModal = (type) => { setModalType(type); setModal(true); };
  const closeModal = () => setModal(false);
  const enterApp = () => { setIsLoggedIn(true); setModal(false); setPage("feed"); };
  const logout = () => { setIsLoggedIn(false); setPage("feed"); };

  return (
    <div>
      <style>{globalStyle}</style>
      <Navbar isLoggedIn={isLoggedIn} page={page} setPage={setPage} openModal={openModal} logout={logout} />

      {isLoggedIn ? (
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "28px 20px", display: "grid", gridTemplateColumns: "270px 1fr 290px", gap: 22 }}>
          <LeftSidebar page={page} setPage={setPage} />
          <main>
            {page === "feed" && <FeedPage />}
            {page === "discover" && <DiscoverPage setPage={setPage} />}
            {page === "profile" && <ProfilePage />}
            {page === "messages" && <MessagesPage />}
            {page === "opportunities" && (
              <div>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 36, color: theme.navy, letterSpacing: 1, marginBottom: 20 }}>OPPORTUNITIES</div>
                <Card style={{ padding: 60, textAlign: "center" }}>
                  <div style={{ fontSize: 48, marginBottom: 16 }}>🏅</div>
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 22, color: theme.navy, marginBottom: 8 }}>Tryouts & Showcases</div>
                  <div style={{ color: theme.gray400, fontSize: 14 }}>Verified opportunities from coaches and organizations across Ontario.</div>
                </Card>
              </div>
            )}
          </main>
          <RightSidebar />
        </div>
      ) : (
        <Landing openModal={openModal} />
      )}

      {modal && (
        <Modal type={modalType} setType={setModalType} onEnter={enterApp} onClose={closeModal} />
      )}
    </div>
  );
}
