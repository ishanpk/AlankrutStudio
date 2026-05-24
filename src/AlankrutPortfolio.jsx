import { useState, useEffect, useRef } from "react";
import {
  IMG_ARTIST_LILY,
  IMG_BOAT_PAINTING,
  IMG_KEY_HOLDER,
  IMG_LIVING_ROOM_BLUE,
  IMG_LIVING_ROOM_FINAL,
  IMG_LOGO,
  IMG_LOTUS_ARTIST,
  IMG_LOTUS_CANVAS,
  IMG_MIXED_MEDIA_1,
  IMG_MIXED_MEDIA_1_ROOM,
  IMG_MUGHAL_MOTIF,
  IMG_RAINY_DAY_PAINTING,
  IMG_TEA_PAINTING,
  IMG_TEXTURE_ART_1,
  IMG_TEXTURE_ART_1_INSTALLED,
  IMG_TEXTURE_WALL_INSTALL,
  IMG_WATERCOLOR_BOAT_SUNSET,
  IMG_WATERCOLOR_BRIDGE,
  IMG_WATERCOLOR_FLOWERS,
  IMG_WATERCOLOR_HOUSE,
  IMG_WATERCOLOR_MOUNTAIN,
  IMG_WATERCOLOR_SERVICES,
  IMG_WATERCOLOR_STAIRS,
  IMG_WATERCOLOR_TEMPLE
} from "./images.js";

const SECTIONS = ["home","about","services","portfolio","contact"];

function useOnScreen(ref, threshold = 0.15) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref, threshold]);
  return visible;
}

function FadeIn({ children, delay = 0, className = "" }) {
  const ref = useRef();
  const visible = useOnScreen(ref);
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(40px)",
      transition: `opacity 0.8s cubic-bezier(0.22,1,0.36,1) ${delay}s, transform 0.8s cubic-bezier(0.22,1,0.36,1) ${delay}s`
    }}>{children}</div>
  );
}

function Lightbox({ src, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const h = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", h);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", h);
    };
  }, [onClose]);
  return (
    <div className="lightbox" onClick={onClose} role="dialog" aria-modal="true">
      <button type="button" className="lightbox-close" onClick={(e) => { e.stopPropagation(); onClose(); }} aria-label="Close">
        ×
      </button>
      <img src={src} alt="Artwork preview" onClick={(e) => e.stopPropagation()} />
    </div>
  );
}

const galleryItems = [
  { src: IMG_TEXTURE_ART_1, title: "Texture Art on Canvas", cat: "texture" },
  { src: IMG_TEXTURE_ART_1_INSTALLED, title: "Texture Art — Installed", cat: "texture" },
  { src: IMG_MIXED_MEDIA_1, title: "Mixed Media — Earthscape", cat: "mixed" },
  { src: IMG_MIXED_MEDIA_1_ROOM, title: "Mixed Media — In Situ", cat: "mixed" },
  { src: IMG_LOTUS_CANVAS, title: "Lotus — Mixed Media", cat: "mixed" },
  { src: IMG_LOTUS_ARTIST, title: "Lotus — With the Artist", cat: "mixed" },
  { src: IMG_LIVING_ROOM_BLUE, title: "Blue Waves — Living Room", cat: "canvas" },
  { src: IMG_RAINY_DAY_PAINTING, title: "Rainy Day — Canvas", cat: "canvas" },
  { src: IMG_KEY_HOLDER, title: "Customized Key Holders", cat: "decor" },
  { src: IMG_TEXTURE_WALL_INSTALL, title: "Bespoke Texture Install", cat: "texture" },
  { src: IMG_MUGHAL_MOTIF, title: "Mughal Floral Motif", cat: "mixed" },
  { src: IMG_ARTIST_LILY, title: "Water Lilies — Canvas", cat: "canvas" },
  { src: IMG_BOAT_PAINTING, title: "Tropical Shore — Watercolor", cat: "watercolor" },
  { src: IMG_TEA_PAINTING, title: "Lemon Tea — Still Life", cat: "watercolor" },
  { src: IMG_WATERCOLOR_HOUSE, title: "Countryside Cottage", cat: "watercolor" },
  { src: IMG_WATERCOLOR_TEMPLE, title: "Heritage Architecture", cat: "watercolor" },
  { src: IMG_WATERCOLOR_FLOWERS, title: "Bougainvillea", cat: "watercolor" },
  { src: IMG_WATERCOLOR_BRIDGE, title: "Sunset Bridge & Boat", cat: "watercolor" },
  { src: IMG_WATERCOLOR_BOAT_SUNSET, title: "Sunset on the Water", cat: "watercolor" },
  { src: IMG_WATERCOLOR_MOUNTAIN, title: "Mountain Reflection", cat: "watercolor" },
];

const categories = [
  { id: "all", label: "All Works" },
  { id: "texture", label: "Texture Art" },
  { id: "mixed", label: "Mixed Media" },
  { id: "canvas", label: "Canvas" },
  { id: "watercolor", label: "Watercolor" },
  { id: "decor", label: "Decor" },
];

const services = [
  { num: "01", title: "Canvas Paintings", desc: "Original paintings on canvas tailored to your space, from abstract expressions to realistic portrayals that become the soul of your room." },
  { num: "02", title: "Texture Art on Canvas", desc: "Layered, tactile artwork using palette knives and mixed textures that add dimension and depth to your walls." },
  { num: "03", title: "Mixed Media on Canvas & MDF", desc: "Combining paint, metallic foils, clay, and found materials to create richly layered, one-of-a-kind pieces." },
  { num: "04", title: "Watercolor on Paper", desc: "Delicate, luminous watercolor paintings — landscapes, florals, and still life — capturing light and emotion." },
  { num: "05", title: "Interior Styling", desc: "Complete art consultation and placement guidance to ensure every piece harmonizes with your home\'s architecture and palette." },
];

export default function AlankrutPortfolio() {
  const [activeSection, setActiveSection] = useState("home");
  const [activeCat, setActiveCat] = useState("all");
  const [lightbox, setLightbox] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const h = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) setActiveSection(e.target.id);
      });
    }, { threshold: 0.3 });
    SECTIONS.forEach(id => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const filtered = activeCat === "all" ? galleryItems : galleryItems.filter(i => i.cat === activeCat);

  return (
    <div className="page-root" style={{ fontFamily: "\'Cormorant Garamond\', serif", color: "#2c2a25", background: "#faf8f4", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&family=Outfit:wght@300;400;500;600&display=swap');
        * { margin:0; padding:0; box-sizing:border-box; }
        html { scroll-behavior: smooth; }
        body { background: #faf8f4; overflow-x: hidden; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #faf8f4; }
        ::-webkit-scrollbar-thumb { background: #b5ad9e; border-radius: 3px; }
        @keyframes lbIn { from { opacity:0 } to { opacity:1 } }
        @keyframes heroLine { from { width:0 } to { width:80px } }
        @keyframes fadeUp { from { opacity:0; transform:translateY(30px) } to { opacity:1; transform:translateY(0) } }
        @keyframes grain {
          0%, 100% { transform: translate(0,0) }
          10% { transform: translate(-5%,-10%) }
          30% { transform: translate(3%,-15%) }
          50% { transform: translate(-15%,6%) }
          70% { transform: translate(9%,4%) }
          90% { transform: translate(-3%,10%) }
        }
        .grain::before {
          content: "";
          position: absolute;
          inset: -50%;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
          animation: grain 8s steps(10) infinite;
          pointer-events: none;
          z-index: 1;
        }
        .nav-link { cursor:pointer; position:relative; padding:4px 0; letter-spacing:1.5px; font-size:11px; text-transform:uppercase; font-family:'Outfit',sans-serif; font-weight:500; color:#6b6560; transition:color 0.3s; }
        .nav-link:hover, .nav-link.active { color:#2c2a25; }
        .nav-link.active::after { content:""; position:absolute; bottom:-2px; left:0; right:0; height:1.5px; background:#8b7e6a; }
        .gallery-img { cursor:zoom-in; overflow:hidden; border-radius:4px; position:relative; }
        .gallery-img img { transition: transform 0.6s cubic-bezier(0.22,1,0.36,1); width:100%; height:100%; object-fit:cover; display:block; }
        .gallery-img:hover img { transform: scale(1.05); }
        .gallery-img .overlay { position:absolute; inset:0; background:linear-gradient(transparent 50%,rgba(44,42,37,0.7)); opacity:0; transition:opacity 0.4s; display:flex; align-items:flex-end; padding:16px; }
        .gallery-img:hover .overlay { opacity:1; }
        .cat-btn { cursor:pointer; padding:8px 20px; border:1px solid #d4cfc7; border-radius:100px; background:transparent; font-family:'Outfit',sans-serif; font-size:13px; font-weight:400; color:#6b6560; transition:all 0.3s; letter-spacing:0.5px; }
        .cat-btn:hover { border-color:#8b7e6a; color:#2c2a25; }
        .cat-btn.active { background:#2c2a25; color:#faf8f4; border-color:#2c2a25; }
        .service-card { padding:40px 32px; border:1px solid #e8e3db; border-radius:8px; background:#faf8f4; transition:all 0.4s cubic-bezier(0.22,1,0.36,1); position:relative; overflow:hidden; }
        .service-card:hover { border-color:#8b7e6a; transform:translateY(-4px); box-shadow:0 20px 60px rgba(139,126,106,0.1); }
        .service-card::before { content:""; position:absolute; top:0; left:0; width:3px; height:0; background:#8b7e6a; transition:height 0.4s; }
        .service-card:hover::before { height:100%; }
        .hamburger { display:none; cursor:pointer; background:none; border:none; padding:12px; min-width:48px; min-height:48px; -webkit-tap-highlight-color:transparent; }
        .site-nav { padding-left:max(16px, env(safe-area-inset-left)); padding-right:max(16px, env(safe-area-inset-right)); }
        .section-grid { display:grid; grid-template-columns:1fr 1fr; gap:clamp(32px,5vw,80px); align-items:center; }
        .section-grid.stack-mobile { }
        .founder-card { border:1px solid #e8e3db; border-radius:8px; padding:clamp(24px,4vw,40px); background:linear-gradient(145deg, #fff 0%, #f5f1eb 100%); margin-bottom:32px; }
        .founder-name { font-family:'Cormorant Garamond',serif; font-size:clamp(28px,5vw,40px); font-weight:600; color:#2c2a25; line-height:1.15; margin-bottom:6px; }
        .founder-role { font-family:'Outfit',sans-serif; font-size:12px; letter-spacing:2px; text-transform:uppercase; color:#8b7e6a; font-weight:500; margin-bottom:20px; }
        .founder-detail { display:flex; flex-wrap:wrap; gap:12px 24px; margin-top:24px; padding-top:24px; border-top:1px solid #e8e3db; }
        .founder-tag { font-family:'Outfit',sans-serif; font-size:12px; color:#6b6560; background:#faf8f4; border:1px solid #e8e3db; padding:8px 14px; border-radius:100px; }
        .stats-row { display:flex; gap:clamp(20px,5vw,40px); flex-wrap:wrap; }
        .stat-item { min-width:80px; }
        .gallery-grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(280px, 1fr)); gap:16px; }
        .cat-scroll { display:flex; flex-wrap:wrap; gap:8px; justify-content:center; margin-bottom:48px; }
        .divider-banner { height:400px; overflow:hidden; position:relative; }
        .hero-bg-art { position:absolute; top:10%; right:5%; width:45%; max-width:600px; opacity:0.18; }
        .btn-primary { margin-top:40px; padding:14px 40px; border:1px solid #2c2a25; background:transparent; font-family:'Outfit',sans-serif; font-size:12px; letter-spacing:2px; text-transform:uppercase; color:#2c2a25; cursor:pointer; border-radius:0; transition:all 0.4s; font-weight:500; min-height:48px; }
        .btn-primary:hover { background:#2c2a25; color:#faf8f4; }
        .contact-link { font-family:'Outfit',sans-serif; font-size:15px; color:#e8e3db; font-weight:300; text-decoration:none; display:inline-block; padding:4px 0; word-break:break-word; }
        .contact-link:active { color:#faf8f4; }
        .lightbox { position:fixed; inset:0; z-index:9999; background:rgba(0,0,0,0.94); display:flex; align-items:center; justify-content:center; cursor:zoom-out; animation:lbIn 0.3s ease; padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left); }
        .lightbox img { max-width:min(94vw, 100%); max-height:85vh; object-fit:contain; border-radius:4px; box-shadow:0 20px 80px rgba(0,0,0,0.5); }
        .lightbox-close { position:absolute; top:max(12px, env(safe-area-inset-top)); right:max(12px, env(safe-area-inset-right)); width:48px; height:48px; border:none; background:rgba(250,248,244,0.15); color:#faf8f4; font-size:28px; line-height:1; border-radius:50%; cursor:pointer; z-index:1; }
        .mobile-cta { display:none; }
        body.menu-open { overflow:hidden; }
        @media (max-width:768px) {
          .hamburger { display:flex; flex-direction:column; align-items:center; justify-content:center; }
          .nav-links.desktop { display:none !important; }
          .nav-links.mobile-drawer { display:none !important; }
          .nav-links.mobile-drawer.open { display:flex !important; position:fixed; top:64px; left:0; right:0; bottom:0; background:#faf8f4; flex-direction:column; align-items:stretch; padding:24px max(16px, env(safe-area-inset-right)) 32px max(16px, env(safe-area-inset-left)); gap:4px; border-bottom:1px solid #e8e3db; z-index:999; overflow-y:auto; }
          .nav-links.mobile-drawer.open .nav-link { font-size:14px; padding:16px 12px; min-height:48px; display:flex; align-items:center; justify-content:center; border-radius:6px; }
          .nav-links.mobile-drawer.open .nav-link:active { background:#f0ece4; }
          .section-grid, .section-grid.stack-mobile { grid-template-columns:1fr !important; gap:32px; }
          .section-grid .img-col { order:-1; }
          .hero-bg-art { display:none; }
          .divider-banner { height:220px; }
          .gallery-grid { grid-template-columns:repeat(2, 1fr); gap:10px; }
          .gallery-img .overlay { opacity:1; background:linear-gradient(transparent 35%, rgba(44,42,37,0.8)); padding:12px; }
          .gallery-img .overlay span { font-size:11px; line-height:1.3; }
          .cat-scroll { flex-wrap:nowrap; overflow-x:auto; justify-content:flex-start; -webkit-overflow-scrolling:touch; scrollbar-width:none; margin-left:-24px; margin-right:-24px; padding-left:24px; padding-right:24px; margin-bottom:32px; }
          .cat-scroll::-webkit-scrollbar { display:none; }
          .cat-btn { flex-shrink:0; min-height:44px; padding:10px 18px; font-size:12px; }
          .service-card { padding:28px 20px; }
          .founder-card { margin-bottom:28px; }
          .stats-row { justify-content:space-between; gap:16px; }
          .stat-item { flex:1; text-align:center; min-width:0; }
          .stat-item div:first-child { font-size:clamp(28px,8vw,36px) !important; }
          .btn-primary { width:100%; max-width:320px; }
          .mobile-cta { display:flex; position:fixed; bottom:0; left:0; right:0; z-index:900; padding:12px max(16px, env(safe-area-inset-right)) max(12px, env(safe-area-inset-bottom)) max(16px, env(safe-area-inset-left)); background:linear-gradient(transparent, rgba(250,248,244,0.95) 24%); pointer-events:none; }
          .mobile-cta button { pointer-events:auto; width:100%; min-height:48px; border:none; background:#2c2a25; color:#faf8f4; font-family:'Outfit',sans-serif; font-size:12px; letter-spacing:2px; text-transform:uppercase; font-weight:500; border-radius:6px; box-shadow:0 4px 24px rgba(44,42,37,0.2); cursor:pointer; }
          .page-root { padding-bottom:72px; }
          .contact-link { font-size:16px; line-height:1.5; }
        }
        @media (hover: none) {
          .gallery-img .overlay { opacity:1; background:linear-gradient(transparent 40%, rgba(44,42,37,0.75)); }
        }
      `}</style>

      {lightbox && <Lightbox src={lightbox} onClose={() => setLightbox(null)} />}

      {/* NAV */}
      <nav className="site-nav" style={{
        position:"fixed", top:0, left:0, right:0, zIndex:1000,
        background: scrollY > 50 || menuOpen ? "rgba(250,248,244,0.98)" : "transparent",
        backdropFilter: scrollY > 50 || menuOpen ? "blur(20px)" : "none",
        borderBottom: scrollY > 50 || menuOpen ? "1px solid #e8e3db" : "1px solid transparent",
        transition: "all 0.4s",
        paddingTop: "env(safe-area-inset-top)",
        height: "calc(64px + env(safe-area-inset-top))",
        display: "flex", alignItems: "center", justifyContent: "space-between"
      }}>
        <div style={{ display:"flex", alignItems:"center", gap:12, cursor:"pointer" }} onClick={() => scrollTo("home")}>
          <img src={IMG_LOGO} alt="Alankrut Studio" style={{ height:40, borderRadius:"50%" }} />
          <div>
            <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:20, fontWeight:600, lineHeight:1, color:"#2c2a25" }}>Alankrut</div>
            <div style={{ fontFamily:"'Outfit',sans-serif", fontSize:9, letterSpacing:3, textTransform:"uppercase", color:"#8b7e6a", fontWeight:500 }}>Studio</div>
          </div>
        </div>
        <div className="nav-links desktop" style={{ display:"flex", gap:32, alignItems:"center" }}>
          {SECTIONS.map(s => (
            <span key={s} className={`nav-link ${activeSection===s?"active":""}`} onClick={() => scrollTo(s)}>
              {s === "home" ? "Home" : s.charAt(0).toUpperCase()+s.slice(1)}
            </span>
          ))}
        </div>
        <button type="button" className="hamburger" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <div style={{width:24,height:2,background:"#2c2a25",transition:"all 0.3s",transform:menuOpen?"rotate(45deg) translateY(4px)":"none"}}/>
          <div style={{width:24,height:2,background:"#2c2a25",margin:"5px 0",opacity:menuOpen?0:1,transition:"all 0.3s"}}/>
          <div style={{width:24,height:2,background:"#2c2a25",transition:"all 0.3s",transform:menuOpen?"rotate(-45deg) translateY(-4px)":"none"}}/>
        </button>
        <div className={`nav-links mobile-drawer ${menuOpen?"open":""}`}>
          {SECTIONS.map(s => (
            <span key={s} className={`nav-link ${activeSection===s?"active":""}`} onClick={() => scrollTo(s)}>
              {s === "home" ? "Home" : s.charAt(0).toUpperCase()+s.slice(1)}
            </span>
          ))}
        </div>
      </nav>

      <div className="mobile-cta">
        <button type="button" onClick={() => scrollTo("portfolio")}>View Portfolio</button>
      </div>

      {/* HERO */}
      <section id="home" className="grain" style={{
        position:"relative", minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center",
        background:"linear-gradient(170deg, #f0ece4 0%, #e8e0d3 40%, #d5cdbf 100%)",
        overflow:"hidden"
      }}>
        <div className="hero-bg-art">
          <img src={IMG_TEXTURE_ART_1} alt="" style={{ width:"100%", borderRadius:12, filter:"saturate(0.3)" }} />
        </div>
        <div style={{ position:"relative", zIndex:2, textAlign:"center", padding:"0 24px", maxWidth:800 }}>
          <FadeIn>
            <img src={IMG_LOGO} alt="Alankrut Studio" style={{ width:120, height:120, borderRadius:"50%", marginBottom:32, boxShadow:"0 8px 40px rgba(0,0,0,0.1)" }} />
          </FadeIn>
          <FadeIn delay={0.15}>
            <h1 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(42px,7vw,80px)", fontWeight:300, lineHeight:1.1, letterSpacing:"-1px", color:"#2c2a25" }}>
              Alankrut <span style={{ fontStyle:"italic", fontWeight:600 }}>Studio</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div style={{ width:80, height:1.5, background:"#8b7e6a", margin:"28px auto", animation:"heroLine 1s ease 0.8s both" }} />
          </FadeIn>
          <FadeIn delay={0.4}>
            <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:"clamp(14px,1.8vw,17px)", fontWeight:300, color:"#6b6560", letterSpacing:2, textTransform:"uppercase", maxWidth:500, margin:"0 auto" }}>
              Where Art Meets Elegance
            </p>
          </FadeIn>
          <FadeIn delay={0.55}>
            <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(16px,2vw,20px)", fontWeight:300, color:"#8b7e6a", marginTop:20, fontStyle:"italic", maxWidth:480, margin:"20px auto 0" }}>
              Bespoke texture paintings & customized artwork for your home
            </p>
          </FadeIn>
          <FadeIn delay={0.7}>
            <button type="button" className="btn-primary" onClick={() => scrollTo("portfolio")}>View Portfolio</button>
          </FadeIn>
        </div>
        <div style={{ position:"absolute", bottom:40, left:"50%", transform:"translateX(-50%)", zIndex:2 }}>
          <div style={{ width:1, height:40, background:"#8b7e6a", margin:"0 auto", opacity:0.5, animation:"fadeUp 2s ease infinite" }} />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding:"clamp(80px,12vw,140px) clamp(24px,5vw,80px)", maxWidth:720, margin:"0 auto" }}>
        <FadeIn>
          <div style={{ fontFamily:"'Outfit',sans-serif", fontSize:11, letterSpacing:3, textTransform:"uppercase", color:"#8b7e6a", fontWeight:500, marginBottom:16, textAlign:"center" }}>About the Studio</div>
          <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(32px,4vw,48px)", fontWeight:300, lineHeight:1.2, marginBottom:32, textAlign:"center" }}>
            Elevating Your Home's<br/><span style={{ fontStyle:"italic", fontWeight:600 }}>Interior with Art</span>
          </h2>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div className="founder-card">
            <div className="founder-name">Girija Joshi</div>
            <div className="founder-role">Founder &amp; Principal Artist · Alankrut Studio</div>
            <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:"clamp(15px,2.5vw,16px)", lineHeight:1.85, color:"#6b6560", fontWeight:300, marginBottom:16 }}>
              Girija Joshi founded Alankrut Studio with a singular vision: to create customized paintings that perfectly complement each home's interior — art that feels personal, not mass-produced.
            </p>
            <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:"clamp(15px,2.5vw,16px)", lineHeight:1.85, color:"#6b6560", fontWeight:300, marginBottom:0 }}>
              An architect by training and artist at heart, Girija brings together spatial understanding and layered texture work — from canvas and mixed media to watercolor and bespoke wall installations — so every piece harmonizes with how you live.
            </p>
            <div className="founder-detail">
              <span className="founder-tag">Pune, India</span>
              <span className="founder-tag">Texture &amp; Mixed Media</span>
              <span className="founder-tag">Custom Commissions</span>
            </div>
          </div>
        </FadeIn>
        <FadeIn delay={0.2}>
          <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:"clamp(15px,2.5vw,16px)", lineHeight:1.85, color:"#6b6560", fontWeight:300, marginBottom:32, textAlign:"center" }}>
            Many dream of unique artwork but settle for off-the-shelf pieces. Our mission is to bridge that gap — crafting texture paintings and decor that elevate your home's aesthetic while fitting comfortably within your budget.
          </p>
          <div className="stats-row" style={{ justifyContent:"center" }}>
            {[["2+","Years"],["50+","Artworks"],["30+","Happy Homes"]].map(([n,l]) => (
              <div key={l} className="stat-item">
                <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:36, fontWeight:600, color:"#2c2a25" }}>{n}</div>
                <div style={{ fontFamily:"'Outfit',sans-serif", fontSize:11, letterSpacing:1.5, textTransform:"uppercase", color:"#8b7e6a", fontWeight:500 }}>{l}</div>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* DIVIDER IMAGE */}
      <div className="divider-banner">
        <img src={IMG_LIVING_ROOM_FINAL} alt="" style={{
          width:"100%", height:"100%", objectFit:"cover",
          transform: `translateY(${scrollY * 0.1}px)`, transition:"transform 0.1s linear"
        }} />
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(rgba(250,248,244,0.3), rgba(250,248,244,0.3))" }} />
      </div>

      {/* SERVICES */}
      <section id="services" style={{ padding:"clamp(80px,12vw,140px) clamp(24px,5vw,80px)", maxWidth:1200, margin:"0 auto" }}>
        <FadeIn>
          <div style={{ textAlign:"center", marginBottom:64 }}>
            <div style={{ fontFamily:"'Outfit',sans-serif", fontSize:11, letterSpacing:3, textTransform:"uppercase", color:"#8b7e6a", fontWeight:500, marginBottom:16 }}>What We Offer</div>
            <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(32px,4vw,48px)", fontWeight:300, lineHeight:1.2 }}>
              Our <span style={{ fontStyle:"italic", fontWeight:600 }}>Services</span>
            </h2>
          </div>
        </FadeIn>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(280px, 1fr))", gap:24 }}>
          {services.map((s, i) => (
            <FadeIn key={s.num} delay={i * 0.1}>
              <div className="service-card">
                <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:48, fontWeight:300, color:"#e8e3db", lineHeight:1, marginBottom:16 }}>{s.num}</div>
                <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:24, fontWeight:600, marginBottom:12 }}>{s.title}</h3>
                <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:14, lineHeight:1.7, color:"#6b6560", fontWeight:300 }}>{s.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* FEATURED PIECE */}
      <section style={{ padding:"0 clamp(24px,5vw,80px) clamp(80px,12vw,120px)", maxWidth:1200, margin:"0 auto" }}>
        <div className="section-grid stack-mobile">
          <FadeIn delay={0.1}>
            <div>
              <div style={{ fontFamily:"'Outfit',sans-serif", fontSize:11, letterSpacing:3, textTransform:"uppercase", color:"#8b7e6a", fontWeight:500, marginBottom:16 }}>Featured</div>
              <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(28px,3.5vw,42px)", fontWeight:300, lineHeight:1.2, marginBottom:20 }}>
                A Statement of Texture,<br/>Movement & <span style={{ fontStyle:"italic", fontWeight:600 }}>Timeless Elegance</span>
              </h2>
              <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:15, lineHeight:1.8, color:"#6b6560", fontWeight:300, marginBottom:16 }}>
                Crafted with layered artistry and earthy tones, this bespoke texture artwork transforms a simple wall into a luxurious visual experience.
              </p>
              <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:15, lineHeight:1.8, color:"#6b6560", fontWeight:300 }}>
                Designed for spaces that appreciate sophistication, depth, and modern artistic expression. Where art meets architecture.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.25}>
            <div className="img-col">
              <img src={IMG_TEXTURE_WALL_INSTALL} alt="Texture Wall Installation" style={{ width:"100%", borderRadius:6, boxShadow:"0 20px 60px rgba(0,0,0,0.08)" }} />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" style={{ padding:"clamp(80px,12vw,140px) clamp(24px,5vw,80px)", background:"#f5f1eb" }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <FadeIn>
            <div style={{ textAlign:"center", marginBottom:48 }}>
              <div style={{ fontFamily:"'Outfit',sans-serif", fontSize:11, letterSpacing:3, textTransform:"uppercase", color:"#8b7e6a", fontWeight:500, marginBottom:16 }}>Our Work</div>
              <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(32px,4vw,48px)", fontWeight:300, lineHeight:1.2 }}>
                Portfolio <span style={{ fontStyle:"italic", fontWeight:600 }}>Gallery</span>
              </h2>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="cat-scroll">
              {categories.map(c => (
                <button key={c.id} type="button" className={`cat-btn ${activeCat===c.id?"active":""}`} onClick={() => setActiveCat(c.id)}>{c.label}</button>
              ))}
            </div>
          </FadeIn>
          <div className="gallery-grid">
            {filtered.map((item, i) => (
              <FadeIn key={item.title + i} delay={i * 0.05}>
                <div className="gallery-img" onClick={() => setLightbox(item.src)}
                  style={{ aspectRatio: i % 5 === 0 ? "3/4" : i % 3 === 0 ? "4/3" : "1/1" }}>
                  <img src={item.src} alt={item.title} loading="lazy" />
                  <div className="overlay">
                    <span style={{ fontFamily:"'Outfit',sans-serif", fontSize:13, color:"#faf8f4", fontWeight:400, letterSpacing:0.5 }}>{item.title}</span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOM KEY HOLDERS */}
      <section style={{ padding:"clamp(80px,12vw,120px) clamp(24px,5vw,80px)", maxWidth:1200, margin:"0 auto" }}>
        <div className="section-grid stack-mobile">
          <FadeIn>
            <div className="img-col">
              <img src={IMG_KEY_HOLDER} alt="Custom Key Holders" style={{ width:"100%", borderRadius:6, boxShadow:"0 20px 60px rgba(0,0,0,0.08)" }} />
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div>
              <div style={{ fontFamily:"'Outfit',sans-serif", fontSize:11, letterSpacing:3, textTransform:"uppercase", color:"#8b7e6a", fontWeight:500, marginBottom:16 }}>Bespoke Decor</div>
              <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(28px,3.5vw,42px)", fontWeight:300, lineHeight:1.2, marginBottom:20 }}>
                Turn an Everyday Corner Into an<br/><span style={{ fontStyle:"italic", fontWeight:600 }}>Artistic Statement</span>
              </h2>
              <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:15, lineHeight:1.8, color:"#6b6560", fontWeight:300 }}>
                Customized key holders where textures, elegance, and utility come together to create something uniquely yours. Because even the smallest details make a home feel special.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding:"clamp(80px,12vw,140px) clamp(24px,5vw,80px)", background:"#2c2a25", color:"#faf8f4" }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div className="section-grid stack-mobile">
            <FadeIn>
              <div>
                <div style={{ fontFamily:"'Outfit',sans-serif", fontSize:11, letterSpacing:3, textTransform:"uppercase", color:"#b5ad9e", fontWeight:500, marginBottom:16 }}>Get in Touch</div>
                <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(32px,4vw,48px)", fontWeight:300, lineHeight:1.2, marginBottom:24 }}>
                  Let's Create Something<br/><span style={{ fontStyle:"italic", fontWeight:600 }}>Beautiful Together</span>
                </h2>
                <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:15, lineHeight:1.8, color:"#b5ad9e", fontWeight:300, marginBottom:40 }}>
                  Looking for art that speaks to your style and transforms your space? Reach out to bring a touch of personalized artistry into your home.
                </p>
                <div style={{ display:"flex", flexDirection:"column", gap:24 }}>
                  {[
                    { label:"Email", value:"alankrutbyishija@gmail.com", href:"mailto:alankrutbyishija@gmail.com" },
                    { label:"Phone", value:"+91 95039 49633", href:"tel:+919503949633" },
                    { label:"Phone", value:"+91 98222 40412", href:"tel:+919822240412" },
                    { label:"Address", value:"A4 303, Kumar Samruddhi, Vishrantwadi, Pune 411015", href:"https://maps.google.com/?q=Kumar+Samruddhi+Vishrantwadi+Pune" },
                    { label:"Instagram", value:"@alankrut_by_ishija", href:"https://instagram.com/alankrut_by_ishija" },
                  ].map(c => (
                    <div key={c.label + c.value}>
                      <div style={{ fontFamily:"'Outfit',sans-serif", fontSize:10, letterSpacing:2, textTransform:"uppercase", color:"#8b7e6a", fontWeight:500, marginBottom:4 }}>{c.label}</div>
                      <a className="contact-link" href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}>{c.value}</a>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="img-col" style={{ position:"relative" }}>
                <img src={IMG_LIVING_ROOM_BLUE} alt="Interior with Artwork" style={{ width:"100%", borderRadius:6, opacity:0.9 }} />
                <div style={{ position:"absolute", inset:0, borderRadius:6, border:"1px solid rgba(250,248,244,0.1)" }} />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding:"32px clamp(24px,5vw,80px)", background:"#252320", textAlign:"center" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:12, marginBottom:12 }}>
          <img src={IMG_LOGO} alt="" style={{ height:28, borderRadius:"50%", opacity:0.8 }} />
          <span style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:18, color:"#b5ad9e", fontWeight:500 }}>Alankrut Studio</span>
        </div>
        <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:12, color:"#6b6560", fontWeight:300, letterSpacing:0.5 }}>
          Where Art Meets Elegance — Pune, India
        </p>
      </footer>
    </div>
  );
}