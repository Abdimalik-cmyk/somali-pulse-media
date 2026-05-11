import { useState } from "react";

// ============================================================
//  ✏️  EDIT YOUR CONTENT HERE — Change text, links, articles
// ============================================================

const SITE = {
  name: "Somali Pulse Media",
  abbreviation: "SPM",
  tagline: "Xogta · Xaqiiqda · Bulshada",
  taglineEnglish: "News · Truth · Community",
  logo: "./somali_media_pulse_cover.png", // ← put your logo path here
  email: "info@somalipulsemedia.com",
  phone: "+252 61 000 0000",
  location: "Mogadishu, Somalia",
  radioFrequency: "FM 88.0 · Muqdisho",
  social: {
    facebook: "https://facebook.com/somalipulsemedia",
    twitter: "https://twitter.com/somalipulsemedia",
    instagram: "https://instagram.com/somalipulsemedia",
    youtube: "https://youtube.com/somalipulsemedia",
    telegram: "https://t.me/somalipulsemedia",
  },
};

const STATS = [
  { num: "50K+", label: "Daawadeyaasha" },
  { num: "24/7", label: "Live Coverage" },
  { num: "1,200+", label: "Wararkii" },
  { num: "10+", label: "Sano Khibrad" },
];

const TICKER_ITEMS = [
  "Somalia: Xukuumadda oo shaacisay heshiis cusub ee nabadda",
  "Mogadishu: Shirkii Midowga Afrika oo bilowday caasimadda",
  "Puntland: Doorashooyinka degmada oo ku guuleystay nabadgalyada",
  "Kenya: Xiriirka ganacsiga Soomaaliya iyo Kenya oo xoogeystay",
  "Diaspora: Soomaali adduunka ku nool oo taageera dhaqaalaha",
];

const FEATURED_ARTICLE = {
  category: "Siyaasadda",
  title: "Xukuumadda Soomaaliya oo gaadhay heshiis muhiim ah oo xoojinaya nabadda iyo xasilloonida dalka",
  excerpt: "Heshiiskan cusub ayaa lagu sheegay inuu xoojin doono midnimada iyo wadahadallada qaran ee dalka.",
  date: "Maanta",
  author: "Ahmed Hassan",
  time: "8:45 AM",
};

const SECONDARY_ARTICLES = [
  { category: "Dhaqaalaha", title: "Ganacsigu wuxuu ahaanayaa xidid cusub oo kobcinta dalka", date: "Shalay", author: "Faadumo Ali" },
  { category: "Caafimaadka", title: "Xarumaha caafimaadka cusub ee Muqdisho oo la furay", date: "Maanta", author: "Dr. Omar Bile" },
];

const SMALL_ARTICLES = [
  { category: "Waxbarashada", title: "Jaamacadda Muqdisho oo daahfuraysaa barnaamijyo cusub", date: "2 maalmood", author: "Hibo" },
  { category: "Ciyaaraha", title: "Kooxda Soomaaliya oo guuleysatay tartanka caalamiga ah", date: "3 maalmood", author: "Ifrah" },
  { category: "Beesha Caalamka", title: "Diaspora Soomaaliyeed oo kordhinaysa taageerada dalkiisa", date: "4 maalmood", author: "Saado" },
];

const VIDEOS = [
  { icon: "📺", title: "Wariyaha Aroornimo — Maalinta Maanta", duration: "12:34", date: "Maanta 7:00 AM" },
  { icon: "🎙️", title: "Barnaamijka Siyaasadda Soomaaliya", duration: "28:15", date: "Shalay" },
  { icon: "🌍", title: "Xogta Adduunka — Wariyaha Caasimadda", duration: "45:02", date: "2 maalmood" },
  { icon: "💬", title: "Wada-Hadal: Aqoonyahanka & Bulshada", duration: "1:02:18", date: "3 maalmood" },
  { icon: "🎵", title: "Suugaanta Soomaaliyeed — Dhaqanka", duration: "18:44", date: "4 maalmood" },
];

const CATEGORIES = [
  { icon: "🌍", name: "Siyaasadda", count: "240 wararkood", color: "red" },
  { icon: "💼", name: "Dhaqaalaha", count: "185 wararkood", color: "blue" },
  { icon: "🏥", name: "Caafimaad", count: "130 wararkood", color: "red" },
  { icon: "🎓", name: "Waxbarasho", count: "97 wararkood", color: "blue" },
  { icon: "⚽", name: "Ciyaaraha", count: "210 wararkood", color: "blue" },
  { icon: "🎭", name: "Dhaqanka", count: "155 wararkood", color: "red" },
  { icon: "🌐", name: "Caalamka", count: "320 wararkood", color: "red" },
  { icon: "👥", name: "Bulshada", count: "175 wararkood", color: "blue" },
];

const ABOUT_TEXT = `Somali Pulse Media (SPM) waa ilo warbaahinta ugu horeysa ee ku takhasustay wararka Soomaaliyeed. 
Waxaan u adeegnaa bulshada Soomaaliyeed ee adduunka oo dhan — annagoo gaarsiinaya xog run ah, 
xaqiiq qoto dheer, iyo munaasabadaha bulshada.`;

const VALUES = [
  { icon: "📰", title: "Xogta" },
  { icon: "✅", title: "Xaqiiqda" },
  { icon: "🤝", title: "Bulshada" },
];

const FOOTER_LINKS = {
  Qaybaha: ["🌍 Siyaasadda", "💼 Dhaqaalaha", "🏥 Caafimaad", "⚽ Ciyaaraha"],
  Warbaahinta: ["📺 Live TV", "📻 Raadiyaha", "🎙️ Podcast", "📰 e-Paper"],
  Xiriirka: ["Naga Warran", "Shaqo Nala", "Xukuun", "Sirta Gaarka"],
};

// ============================================================
//  🎨  COLORS — Change your brand colors here
// ============================================================
const C = {
  navy:    "#0d1b3e",
  blue:    "#1a3a8f",
  bright:  "#1e6fd9",
  red:     "#c8102e",
  dark:    "#08112a",
  white:   "#ffffff",
  gray:    "#8a92a6",
  light:   "#e8eaf0",
};

// ============================================================
//  COMPONENT — No need to edit below unless you want layout changes
// ============================================================

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;600;700&family=Merriweather:ital,wght@0,400;1,400&family=Source+Sans+3:wght@300;400;600&display=swap');
  *{margin:0;padding:0;box-sizing:border-box;}
  html{scroll-behavior:smooth;}
  body{font-family:'Source Sans 3',sans-serif;background:${C.dark};color:${C.white};overflow-x:hidden;}
  ::-webkit-scrollbar{width:5px;}::-webkit-scrollbar-track{background:${C.navy};}::-webkit-scrollbar-thumb{background:${C.red};border-radius:3px;}
  @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
  @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
  @keyframes spinR{from{transform:rotate(360deg)}to{transform:rotate(0deg)}}
  @keyframes ticker{from{transform:translateX(0)}to{transform:translateX(-50%)}}
  @keyframes pulseGlow{0%,100%{box-shadow:0 0 0 0 rgba(200,16,46,.4)}50%{box-shadow:0 0 0 14px rgba(200,16,46,0)}}
  @keyframes pulseDot{0%,100%{opacity:1}50%{opacity:.4}}
  @keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
  .ring1{position:absolute;inset:-22px;border-radius:50%;border:1px solid rgba(30,111,217,.3);border-top-color:${C.bright};animation:spin 20s linear infinite;}
  .ring2{position:absolute;inset:-46px;border-radius:50%;border:1px solid rgba(200,16,46,.2);border-bottom-color:${C.red};animation:spinR 30s linear infinite;}
  .clip{clip-path:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,10px 100%,0 calc(100% - 10px));}
`;

export default function App() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSend = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  const tickerDup = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <>
      <style>{css}</style>

      {/* ── TOPBAR ── */}
      <div style={{ background: C.red, padding: "6px 0", textAlign: "center", fontSize: 12, fontWeight: 600, letterSpacing: "1.5px", textTransform: "uppercase" }}>
        📡 &nbsp; Wararka Adduunka · Breaking News Around the Horn of Africa &nbsp; 📡
      </div>

      {/* ── NAV ── */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, background: C.navy, borderBottom: `3px solid ${C.red}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 5%" }}>
        <a href="#" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
          <img src={SITE.logo} alt="SPM Logo" style={{ width: 50, height: 50, borderRadius: "50%", border: `2px solid ${C.red}` }} />
          <div style={{ lineHeight: 1.1 }}>
            <div style={{ fontFamily: "Oswald,sans-serif", fontSize: 17, fontWeight: 700, color: C.white, letterSpacing: 2, textTransform: "uppercase" }}>{SITE.name}</div>
            <div style={{ fontSize: 10, color: C.gray, letterSpacing: 1, textTransform: "uppercase" }}>{SITE.tagline}</div>
          </div>
        </a>
        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          {["#news", "#video", "#categories", "#about", "#contact"].map((href, i) => (
            <a key={i} href={href} style={{ fontFamily: "Oswald,sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: "1.5px", textTransform: "uppercase", color: C.light, textDecoration: "none" }}>
              {["Wararka", "Video", "Xogta", "Naga", "Nala Xiriir"][i]}
            </a>
          ))}
          <a href="#video" style={{ background: C.red, color: C.white, padding: "8px 16px", fontFamily: "Oswald,sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: "1.5px", textTransform: "uppercase", textDecoration: "none", borderRadius: 2 }}>
            📻 Live
          </a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={{ position: "relative", minHeight: "88vh", display: "grid", gridTemplateColumns: "1fr 1fr", alignItems: "center", padding: "60px 5% 120px", overflow: "hidden", background: C.dark }}>
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 70% 50%, rgba(26,58,143,.22) 0%, transparent 65%), radial-gradient(ellipse at 10% 80%, rgba(200,16,46,.12) 0%, transparent 50%)` }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(rgba(26,58,143,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(26,58,143,.05) 1px,transparent 1px)`, backgroundSize: "40px 40px" }} />

        <div style={{ position: "relative", zIndex: 2, animation: "fadeUp .8s ease .2s both" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(200,16,46,.12)", border: "1px solid rgba(200,16,46,.35)", borderRadius: 2, padding: "6px 14px", fontSize: 11, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", color: "#e63946", marginBottom: 24 }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#e63946", animation: "pulseDot 1.5s infinite" }} />
            Live Coverage · Warka Maanta
          </div>

          <h1 style={{ fontFamily: "Oswald,sans-serif", fontSize: "clamp(44px,6vw,76px)", fontWeight: 700, lineHeight: 1, textTransform: "uppercase", marginBottom: 20, letterSpacing: -1 }}>
            <span style={{ color: C.bright }}>Somali</span><br />
            <span style={{ color: C.white }}>Pulse</span><br />
            <span style={{ color: C.red }}>Media</span>
          </h1>

          <p style={{ fontFamily: "Merriweather,serif", fontSize: 14, fontStyle: "italic", color: C.gray, marginBottom: 32, lineHeight: 1.85, maxWidth: 440 }}>
            Your trusted source for news, truth, and community across the Somali world and beyond.
          </p>

          <div style={{ display: "flex", gap: 12 }}>
            <a href="#news" className="clip" style={{ background: C.red, color: C.white, padding: "13px 28px", fontFamily: "Oswald,sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", textDecoration: "none" }}>
              Akhri Wararka ›
            </a>
            <a href="#video" className="clip" style={{ background: "transparent", color: C.white, padding: "13px 28px", fontFamily: "Oswald,sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", textDecoration: "none", border: `2px solid rgba(255,255,255,.25)` }}>
              ▶ Watch Live
            </a>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", position: "relative", zIndex: 2 }}>
          <div style={{ position: "relative", display: "inline-flex" }}>
            <div className="ring1" />
            <div className="ring2" />
            <img src={SITE.logo} alt={SITE.name} style={{ width: 320, height: 320, borderRadius: "50%", objectFit: "cover", animation: "float 4s ease-in-out infinite", filter: "drop-shadow(0 0 40px rgba(26,58,143,.5)) drop-shadow(0 0 70px rgba(200,16,46,.25))", position: "relative", zIndex: 1 }} />
          </div>
        </div>

        {/* Stats bar */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 1, background: "rgba(255,255,255,.04)", animation: "fadeUp .9s ease .5s both" }}>
          {STATS.map((s, i) => (
            <div key={i} style={{ padding: "18px 24px", background: "rgba(13,27,62,.85)", backdropFilter: "blur(10px)", textAlign: "center", borderRight: i < 3 ? "1px solid rgba(255,255,255,.06)" : "none" }}>
              <div style={{ fontFamily: "Oswald,sans-serif", fontSize: 26, fontWeight: 700, color: C.bright, lineHeight: 1, marginBottom: 4 }}>{s.num}</div>
              <div style={{ fontSize: 11, color: C.gray, letterSpacing: 1, textTransform: "uppercase" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── TICKER ── */}
      <div style={{ background: C.red, padding: "10px 0", overflow: "hidden", position: "relative" }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, background: C.navy, display: "flex", alignItems: "center", padding: "0 18px", fontFamily: "Oswald,sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: 2, zIndex: 2 }}>🔴 BREAKING</div>
        <div style={{ display: "flex", animation: "ticker 28s linear infinite", width: "max-content", paddingLeft: 160 }}>
          {tickerDup.map((t, i) => (
            <span key={i} style={{ fontSize: 12, fontWeight: 600, whiteSpace: "nowrap", padding: "0 44px" }}>
              {t} {i < tickerDup.length - 1 && <span style={{ opacity: .5, marginLeft: 44, fontSize: 8 }}>◆</span>}
            </span>
          ))}
        </div>
      </div>

      {/* ── NEWS ── */}
      <section id="news" style={{ padding: "80px 5%", background: C.dark }}>
        <SectionHeader eyebrow="Wararka Dambe" title="Warka" titleBlue="Maanta" />

        {/* Featured + 2 secondary */}
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 3, marginBottom: 3 }}>
          <NewsCard data={FEATURED_ARTICLE} featured style={{ gridRow: "span 2" }} />
          <div style={{ display: "grid", gridTemplateRows: "1fr 1fr", gap: 3 }}>
            {SECONDARY_ARTICLES.map((a, i) => <NewsCard key={i} data={a} />)}
          </div>
        </div>

        {/* 3 small */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 3 }}>
          {SMALL_ARTICLES.map((a, i) => <NewsCard key={i} data={a} small />)}
        </div>
      </section>

      {/* ── VIDEO ── */}
      <section id="video" style={{ padding: "80px 5%", background: `linear-gradient(180deg,${C.dark} 0%,#0a1530 100%)` }}>
        <SectionHeader eyebrow="Video & Live" title="Watch" titleBlue="SPM Live" />
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24 }}>
          {/* Main player */}
          <div style={{ position: "relative", background: C.navy, aspectRatio: "16/9", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", border: "1px solid rgba(255,255,255,.06)" }}>
            <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at center,rgba(26,58,143,.35) 0%,${C.navy} 70%)` }} />
            <img src={SITE.logo} alt="SPM" style={{ width: 110, opacity: .25, position: "relative", zIndex: 1 }} />
            <div style={{ position: "absolute", zIndex: 2, width: 66, height: 66, borderRadius: "50%", background: C.red, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", animation: "pulseGlow 2s infinite" }}>
              <svg viewBox="0 0 24 24" style={{ width: 22, fill: C.white, marginLeft: 3 }}><path d="M8 5v14l11-7z" /></svg>
            </div>
            <div style={{ position: "absolute", top: 14, left: 14, background: C.red, fontFamily: "Oswald,sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: 2, padding: "5px 12px", display: "flex", alignItems: "center", gap: 6, zIndex: 3 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: C.white, animation: "pulseDot 1s infinite" }} />
              LIVE NOW
            </div>
          </div>

          {/* Video list */}
          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {VIDEOS.map((v, i) => (
              <div key={i} style={{ display: "flex", gap: 12, alignItems: "center", background: C.navy, padding: 12, cursor: "pointer", borderLeft: "3px solid transparent", transition: "all .2s" }}
                onMouseEnter={e => { e.currentTarget.style.background = "#0f2154"; e.currentTarget.style.borderLeftColor = C.red; }}
                onMouseLeave={e => { e.currentTarget.style.background = C.navy; e.currentTarget.style.borderLeftColor = "transparent"; }}>
                <div style={{ width: 66, height: 46, background: `linear-gradient(135deg,${C.blue},${C.navy})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{v.icon}</div>
                <div>
                  <div style={{ fontFamily: "Oswald,sans-serif", fontSize: 13, fontWeight: 600, color: C.white, lineHeight: 1.3, marginBottom: 3 }}>{v.title}</div>
                  <div style={{ fontSize: 11, color: C.gray }}>▶ {v.duration} · {v.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section id="categories" style={{ padding: "80px 5%", background: C.navy }}>
        <SectionHeader eyebrow="Qaybaha" title="Dooro" titleBlue="Qaybtaada" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 3 }}>
          {CATEGORIES.map((c, i) => (
            <div key={i} style={{ background: C.dark, padding: "28px 22px", cursor: "pointer", borderBottom: "3px solid transparent", transition: "all .25s" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.borderBottomColor = c.color === "red" ? C.red : C.bright; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.borderBottomColor = "transparent"; }}>
              <div style={{ fontSize: 28, marginBottom: 12 }}>{c.icon}</div>
              <div style={{ fontFamily: "Oswald,sans-serif", fontSize: 17, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, color: C.white, marginBottom: 6 }}>{c.name}</div>
              <div style={{ fontSize: 12, color: C.gray }}>{c.count}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center", padding: "100px 5%", background: C.dark }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
          <div style={{ position: "absolute", width: 330, height: 330, borderRadius: "50%", border: "1px dashed rgba(30,111,217,.22)", animation: "spin 25s linear infinite" }} />
          <div style={{ position: "absolute", width: 390, height: 390, borderRadius: "50%", border: "1px dashed rgba(200,16,46,.13)", animation: "spinR 40s linear infinite" }} />
          <img src={SITE.logo} alt={SITE.name} style={{ width: 270, height: 270, borderRadius: "50%", objectFit: "cover", border: `4px solid ${C.bright}`, boxShadow: `0 0 60px rgba(30,111,217,.28), 0 0 110px rgba(200,16,46,.12)`, position: "relative", zIndex: 1 }} />
        </div>

        <div>
          <div style={{ fontFamily: "Oswald,sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: C.red, marginBottom: 10 }}>◆ Naga Warran</div>
          <h2 style={{ fontFamily: "Oswald,sans-serif", fontSize: "clamp(28px,3.5vw,44px)", fontWeight: 700, textTransform: "uppercase", lineHeight: 1.1, marginBottom: 16 }}>
            Codka <span style={{ color: C.bright }}>Bulshada</span>
          </h2>
          <div style={{ width: 50, height: 3, background: `linear-gradient(90deg,${C.red},${C.bright})`, marginBottom: 24 }} />
          <p style={{ fontFamily: "Merriweather,serif", fontSize: 14, lineHeight: 1.9, color: "#b0bace", marginBottom: 28 }}>{ABOUT_TEXT}</p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 32 }}>
            {VALUES.map((v, i) => (
              <div key={i} style={{ background: C.navy, border: "1px solid rgba(255,255,255,.05)", padding: "18px 14px", textAlign: "center", borderTop: `2px solid ${C.red}` }}>
                <div style={{ fontSize: 22, marginBottom: 8 }}>{v.icon}</div>
                <div style={{ fontFamily: "Oswald,sans-serif", fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, color: C.white }}>{v.title}</div>
              </div>
            ))}
          </div>

          <a href="#contact" className="clip" style={{ background: C.red, color: C.white, padding: "13px 28px", fontFamily: "Oswald,sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", textDecoration: "none", display: "inline-block" }}>
            Nala Xiriir ›
          </a>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ padding: "90px 5%", background: C.navy, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -60, top: "50%", transform: "translateY(-50%)", fontFamily: "Oswald,sans-serif", fontSize: 280, fontWeight: 900, color: "rgba(255,255,255,.018)", pointerEvents: "none", userSelect: "none", letterSpacing: -20 }}>SPM</div>
        <SectionHeader eyebrow="Nala Xiriir" title="Noo" titleBlue="Qor" />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, position: "relative", zIndex: 1 }}>
          <form onSubmit={handleSend}>
            {[
              { label: "Magacaaga", key: "name", type: "text", placeholder: "Magacaaga oo buuxa..." },
              { label: "Iimaylkaaga", key: "email", type: "email", placeholder: "email@domain.com" },
            ].map(f => (
              <div key={f.key} style={{ marginBottom: 18 }}>
                <label style={{ display: "block", fontFamily: "Oswald,sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: C.gray, marginBottom: 7 }}>{f.label}</label>
                <input type={f.type} placeholder={f.placeholder} value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                  style={{ width: "100%", background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.1)", borderBottom: `2px solid rgba(255,255,255,.15)`, color: C.white, padding: "11px 14px", fontFamily: "Source Sans 3,sans-serif", fontSize: 14, outline: "none" }} />
              </div>
            ))}
            <div style={{ marginBottom: 22 }}>
              <label style={{ display: "block", fontFamily: "Oswald,sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: C.gray, marginBottom: 7 }}>Fariintaada</label>
              <textarea placeholder="Noo qor fariintaada..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                style={{ width: "100%", height: 120, background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.1)", borderBottom: `2px solid rgba(255,255,255,.15)`, color: C.white, padding: "11px 14px", fontFamily: "Source Sans 3,sans-serif", fontSize: 14, outline: "none", resize: "none" }} />
            </div>
            <button type="submit" className="clip" style={{ width: "100%", background: sent ? "#1a7a2f" : C.red, color: C.white, padding: "15px", fontFamily: "Oswald,sans-serif", fontSize: 14, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", border: "none", cursor: "pointer", transition: "background .3s" }}>
              {sent ? "✓ Fariinta La Diray!" : "Dir Fariinta ›"}
            </button>
          </form>

          <div>
            {[
              { icon: "📍", label: "Cinwaanka", val: SITE.location },
              { icon: "📧", label: "Iimaylka", val: SITE.email },
              { icon: "📞", label: "Taleefoonka", val: SITE.phone },
              { icon: "📻", label: "Raadiyaha", val: SITE.radioFrequency },
            ].map((c, i) => (
              <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start", marginBottom: 26 }}>
                <div style={{ width: 42, height: 42, background: "rgba(200,16,46,.1)", border: "1px solid rgba(200,16,46,.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, flexShrink: 0 }}>{c.icon}</div>
                <div>
                  <div style={{ fontFamily: "Oswald,sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: C.gray, marginBottom: 3 }}>{c.label}</div>
                  <div style={{ fontSize: 14, color: C.white }}>{c.val}</div>
                </div>
              </div>
            ))}

            <div style={{ display: "flex", gap: 8, marginTop: 36 }}>
              {[["📘", SITE.social.facebook], ["🐦", SITE.social.twitter], ["📸", SITE.social.instagram], ["▶", SITE.social.youtube], ["💬", SITE.social.telegram]].map(([icon, url], i) => (
                <a key={i} href={url} style={{ width: 40, height: 40, background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, textDecoration: "none", transition: "background .2s, transform .2s" }}
                  onMouseEnter={e => { e.currentTarget.style.background = C.red; e.currentTarget.style.transform = "translateY(-3px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,.06)"; e.currentTarget.style.transform = ""; }}>
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: C.dark, borderTop: `3px solid ${C.red}`, padding: "50px 5% 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 40 }}>
          <div>
            <img src={SITE.logo} alt={SITE.name} style={{ width: 68, height: 68, borderRadius: "50%", marginBottom: 14, border: "2px solid rgba(255,255,255,.1)" }} />
            <p style={{ fontSize: 13, color: C.gray, lineHeight: 1.7, maxWidth: 250 }}>
              Somali Pulse Media — warbaahinta ugu horeysa ee bulshada Soomaaliyeed. Xogta saxda ah, xaqiiqda qoto dheer.
            </p>
          </div>
          {Object.entries(FOOTER_LINKS).map(([col, links]) => (
            <div key={col}>
              <div style={{ fontFamily: "Oswald,sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: C.white, marginBottom: 16, paddingBottom: 10, borderBottom: "1px solid rgba(255,255,255,.07)" }}>{col}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {links.map((l, i) => (
                  <a key={i} href="#" style={{ fontSize: 13, color: C.gray, textDecoration: "none", transition: "color .2s, paddingLeft .2s" }}
                    onMouseEnter={e => { e.currentTarget.style.color = C.white; e.currentTarget.style.paddingLeft = "6px"; }}
                    onMouseLeave={e => { e.currentTarget.style.color = C.gray; e.currentTarget.style.paddingLeft = "0"; }}>
                    {l}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,.05)", paddingTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 12, color: C.gray }}>© 2025 <span style={{ color: C.red, fontWeight: 600 }}>{SITE.name}</span> — Dhammaan xuquuqaha way xafidan yihiin.</div>
          <div style={{ fontSize: 12, color: C.gray }}>{SITE.tagline}</div>
        </div>
      </footer>
    </>
  );
}

// ── REUSABLE COMPONENTS ──

function SectionHeader({ eyebrow, title, titleBlue }) {
  return (
    <div style={{ marginBottom: 48 }}>
      <div style={{ fontFamily: "Oswald,sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: C.red, marginBottom: 10 }}>◆ {eyebrow}</div>
      <h2 style={{ fontFamily: "Oswald,sans-serif", fontSize: "clamp(28px,4vw,44px)", fontWeight: 700, textTransform: "uppercase", lineHeight: 1.1, color: C.white }}>
        {title} <span style={{ color: C.bright }}>{titleBlue}</span>
      </h2>
      <div style={{ width: 50, height: 3, background: `linear-gradient(90deg,${C.red},${C.bright})`, marginTop: 14 }} />
    </div>
  );
}

function NewsCard({ data, featured, small, style }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div style={{ position: "relative", overflow: "hidden", cursor: "pointer", ...style }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}>
      <div style={{ background: hovered ? "#0f2154" : C.navy, height: "100%", padding: featured ? 28 : small ? 20 : 24, display: "flex", flexDirection: "column", justifyContent: "flex-end", minHeight: featured ? 420 : small ? 190 : 200, position: "relative", transition: "background .3s" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(8,17,42,.96) 0%,rgba(26,58,143,.18) 100%)" }} />
        <span style={{ display: "inline-block", fontFamily: "Oswald,sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: C.red, background: "rgba(200,16,46,.1)", border: "1px solid rgba(200,16,46,.28)", padding: "3px 9px", marginBottom: 10, position: "relative", zIndex: 1 }}>
          {data.category}
        </span>
        <h3 style={{ fontFamily: "Oswald,sans-serif", fontSize: featured ? 24 : small ? 14 : 18, fontWeight: 600, lineHeight: 1.25, marginBottom: 8, color: hovered ? C.bright : C.white, position: "relative", zIndex: 1, transition: "color .3s" }}>
          {data.title}
        </h3>
        {data.excerpt && <p style={{ fontSize: 13, color: C.gray, lineHeight: 1.6, marginBottom: 10, position: "relative", zIndex: 1 }}>{data.excerpt}</p>}
        <div style={{ fontSize: 11, color: C.gray, display: "flex", alignItems: "center", gap: 8, position: "relative", zIndex: 1 }}>
          <span style={{ color: C.red }}>{data.date}</span>
          {data.time && ` · ${data.time}`}
          {data.author && ` · Wariye: ${data.author}`}
        </div>
      </div>
    </div>
  );
}
