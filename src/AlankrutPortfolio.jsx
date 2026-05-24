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
    <div className="lightbox" onClick={onClose} role="dialog" aria-modal="true" aria-label="Artwork preview">
      <button type="button" className="lightbox-close" onClick={(e) => { e.stopPropagation(); onClose(); }} aria-label="Close">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>
      </button>
      <img src={src} alt="Artwork preview" onClick={(e) => e.stopPropagation()} />
      <p className="lightbox-hint">Tap anywhere to close</p>
    </div>
  );
}

const CONTACT_ITEMS = [
  { label: "Email", value: "alankrutbyishija@gmail.com", href: "mailto:alankrutbyishija@gmail.com", icon: "mail" },
  { label: "Phone", value: "+91 95039 49633", href: "tel:+919503949633", icon: "phone" },
  { label: "Phone", value: "+91 98222 40412", href: "tel:+919822240412", icon: "phone" },
  { label: "Address", value: "A4 303, Kumar Samruddhi, Vishrantwadi, Pune 411015", href: "https://maps.google.com/?q=Kumar+Samruddhi+Vishrantwadi+Pune", icon: "map" },
  { label: "Instagram", value: "@alankrut_by_ishija", href: "https://instagram.com/alankrut_by_ishija", icon: "instagram" },
];

function useHorizontalScrollIndex(ref, itemCount, enabled) {
  const [index, setIndex] = useState(0);
  const [canScrollMore, setCanScrollMore] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || itemCount <= 1) return;

    const update = () => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      setCanScrollMore(maxScroll > 8 && el.scrollLeft < maxScroll - 8);
      const children = el.children;
      if (!children.length) return;
      const scrollCenter = el.scrollLeft + el.clientWidth / 2;
      let closest = 0;
      let minDist = Infinity;
      for (let i = 0; i < children.length; i++) {
        const child = children[i];
        const center = child.offsetLeft + child.offsetWidth / 2;
        const dist = Math.abs(center - scrollCenter);
        if (dist < minDist) {
          minDist = dist;
          closest = i;
        }
      }
      setIndex(closest);
    };

    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [enabled, itemCount]);

  return { index, canScrollMore };
}

function MobileMenu({ open, activeSection, onClose, onNavigate }) {
  if (!open) return null;
  return (
    <>
      <div className="menu-backdrop" onClick={onClose} aria-hidden="true" />
      <aside className="mobile-menu" role="dialog" aria-modal="true" aria-label="Site navigation">
        <div className="mobile-menu-header">
          <span className="mobile-menu-title">Menu</span>
          <button type="button" className="mobile-menu-close" onClick={onClose} aria-label="Close menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <nav className="mobile-menu-nav">
          {SECTIONS.map(s => (
            <button
              key={s}
              type="button"
              className={`mobile-menu-link ${activeSection === s ? "active" : ""}`}
              onClick={() => onNavigate(s)}
            >
              <span>{s === "home" ? "Home" : s.charAt(0).toUpperCase() + s.slice(1)}</span>
              <span className="mobile-menu-arrow" aria-hidden="true">→</span>
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
}

function ContactIcon({ type }) {
  const props = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.75, "aria-hidden": true };
  if (type === "mail") return <svg {...props}><path d="M4 6h16v12H4z"/><path d="m4 7 8 6 8-6"/></svg>;
  if (type === "phone") return <svg {...props}><path d="M5 4h4l2 5-2 1a11 11 0 005 5l1-2 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/></svg>;
  if (type === "map") return <svg {...props}><path d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>;
  return <svg {...props}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="3.5"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>;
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
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const servicesTrackRef = useRef(null);
  const { index: serviceIndex, canScrollMore: servicesCanScroll } = useHorizontalScrollIndex(
    servicesTrackRef,
    services.length,
    isMobile
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const onMq = () => setIsMobile(mq.matches);
    onMq();
    mq.addEventListener("change", onMq);
    return () => mq.removeEventListener("change", onMq);
  }, []);

  useEffect(() => {
    const h = () => {
      setScrollY(window.scrollY);
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const max = scrollHeight - clientHeight;
      setScrollProgress(max > 0 ? (scrollTop / max) * 100 : 0);
    };
    h();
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
  const sectionLabel = activeSection === "home" ? "Home" : activeSection.charAt(0).toUpperCase() + activeSection.slice(1);
  const showMobileBar = isMobile && !menuOpen && activeSection !== "contact";

  return (
    <div className="page-root" style={{ fontFamily: "\'Cormorant Garamond\', serif", color: "#2c2a25", background: "#faf8f4", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&family=Outfit:wght@300;400;500;600&display=swap');
        :root {
          --cream: #faf8f4;
          --sand: #f5f1eb;
          --ink: #2c2a25;
          --muted: #6b6560;
          --accent: #8b7e6a;
          --line: #e8e3db;
          --radius-sm: 8px;
          --radius-md: 12px;
          --radius-lg: 16px;
          --shadow-soft: 0 8px 32px rgba(44,42,37,0.06);
          --shadow-lift: 0 16px 48px rgba(44,42,37,0.1);
          --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
          --nav-h: calc(64px + env(safe-area-inset-top));
        }
        * { margin:0; padding:0; box-sizing:border-box; -webkit-tap-highlight-color: transparent; }
        html { scroll-behavior: smooth; scroll-padding-top: var(--nav-h); }
        body { background: var(--cream); overflow-x: hidden; -webkit-font-smoothing: antialiased; }
        button, a { touch-action: manipulation; }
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
        .gallery-img .overlay span { font-family:'Outfit',sans-serif; font-size:13px; color:#faf8f4; font-weight:400; letter-spacing:0.5px; }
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
        .scroll-progress { position:fixed; top:var(--nav-h); left:0; height:2px; background:linear-gradient(90deg, var(--accent), #c4b8a4); z-index:1001; transition:width 0.12s linear; box-shadow:0 0 12px rgba(139,126,106,0.35); }
        .menu-backdrop { position:fixed; inset:0; background:rgba(44,42,37,0.45); backdrop-filter:blur(8px); -webkit-backdrop-filter:blur(8px); z-index:1090; animation:fadeIn 0.3s var(--ease-out); }
        .mobile-menu { position:fixed; top:0; right:0; bottom:0; width:min(100%, 300px); z-index:1100; background:var(--cream); display:flex; flex-direction:column; padding:max(12px, env(safe-area-inset-top)) max(20px, env(safe-area-inset-right)) max(24px, env(safe-area-inset-bottom)) max(20px, env(safe-area-inset-left)); box-shadow:-8px 0 40px rgba(44,42,37,0.12); animation:menuSlideIn 0.35s var(--ease-out); }
        .mobile-menu-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:24px; padding-bottom:16px; border-bottom:1px solid var(--line); }
        .mobile-menu-title { font-family:'Outfit',sans-serif; font-size:11px; letter-spacing:3px; text-transform:uppercase; color:var(--accent); font-weight:500; }
        .mobile-menu-close { width:48px; height:48px; border:none; background:var(--sand); border-radius:50%; display:flex; align-items:center; justify-content:center; cursor:pointer; color:var(--ink); }
        .mobile-menu-close:active { transform:scale(0.95); }
        .mobile-menu-nav { display:flex; flex-direction:column; gap:8px; flex:1; }
        .mobile-menu-link { display:flex; align-items:center; justify-content:space-between; width:100%; min-height:56px; padding:0 18px; border:1px solid transparent; border-radius:var(--radius-md); background:transparent; font-family:'Outfit',sans-serif; font-size:14px; letter-spacing:2px; text-transform:uppercase; color:var(--muted); font-weight:500; cursor:pointer; text-align:left; transition: background 0.2s, border-color 0.2s, color 0.2s; }
        .mobile-menu-link.active { background:var(--sand); border-color:var(--line); color:var(--ink); }
        .mobile-menu-link:active { background:#ebe6dc; }
        .mobile-menu-arrow { font-size:14px; opacity:0.35; }
        .hamburger { position:relative; z-index:1002; }
        .nav-section-pill { display:none; font-family:'Outfit',sans-serif; font-size:10px; letter-spacing:2px; text-transform:uppercase; color:var(--accent); font-weight:500; padding:6px 12px; border:1px solid var(--line); border-radius:100px; background:rgba(250,248,244,0.8); }
        .eyebrow { font-family:'Outfit',sans-serif; font-size:11px; letter-spacing:3px; text-transform:uppercase; color:var(--accent); font-weight:500; display:flex; align-items:center; justify-content:center; gap:12px; }
        .eyebrow::before, .eyebrow::after { content:""; flex:1; max-width:48px; height:1px; background:linear-gradient(90deg, transparent, var(--line)); }
        .eyebrow::after { background:linear-gradient(90deg, var(--line), transparent); }
        .eyebrow.left { justify-content:flex-start; }
        .eyebrow.left::before { display:none; }
        .hero-logo-wrap { position:relative; display:inline-block; margin-bottom:28px; }
        .hero-logo-wrap::before { content:""; position:absolute; inset:-12px; border-radius:50%; border:1px solid rgba(139,126,106,0.25); animation:ringPulse 3s var(--ease-out) infinite; }
        .hero-logo-wrap img { position:relative; z-index:1; }
        .hero-scroll-cue { display:flex; flex-direction:column; align-items:center; gap:8px; margin-top:8px; }
        .hero-scroll-cue span { font-family:'Outfit',sans-serif; font-size:10px; letter-spacing:2.5px; text-transform:uppercase; color:var(--accent); opacity:0.85; }
        .hero-scroll-cue .cue-line { width:1px; height:32px; background:linear-gradient(var(--accent), transparent); animation:scrollCue 2s var(--ease-out) infinite; }
        .founder-card { box-shadow: var(--shadow-soft); border-left:3px solid var(--accent); }
        .stat-item { background:var(--cream); border:1px solid var(--line); border-radius:var(--radius-md); padding:20px 12px; box-shadow:var(--shadow-soft); }
        .services-track-wrap { position:relative; }
        .services-track { display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:24px; }
        .cat-scroll-wrap { margin-bottom:32px; }
        .swipe-hint { display:none; align-items:center; justify-content:center; gap:8px; margin-bottom:16px; font-family:'Outfit',sans-serif; font-size:11px; letter-spacing:1.5px; text-transform:uppercase; color:var(--accent); }
        .swipe-hint svg { flex-shrink:0; animation:hintNudge 1.5s var(--ease-out) infinite; }
        .scroll-dots { display:none; justify-content:center; gap:8px; margin-top:16px; }
        .scroll-dots button { width:8px; height:8px; padding:0; border:none; border-radius:50%; background:var(--line); transition: background 0.3s, transform 0.3s; cursor:pointer; }
        .scroll-dots button.active { background:var(--accent); transform:scale(1.3); }
        .gallery-count { text-align:center; font-family:'Outfit',sans-serif; font-size:12px; color:var(--muted); margin-top:-24px; margin-bottom:28px; letter-spacing:0.5px; }
        .gallery-grid-inner { display:contents; }
        .gallery-grid.is-filtering .gallery-cell { animation:galleryPop 0.45s var(--ease-out) backwards; }
        .gallery-img { border-radius:var(--radius-md); box-shadow:var(--shadow-soft); transition: transform 0.35s var(--ease-out), box-shadow 0.35s var(--ease-out); }
        .gallery-img:active { transform: scale(0.98); }
        .gallery-img .zoom-badge { position:absolute; top:10px; right:10px; width:28px; height:28px; border-radius:50%; background:rgba(250,248,244,0.92); display:flex; align-items:center; justify-content:center; opacity:0.9; box-shadow:0 2px 8px rgba(0,0,0,0.12); }
        .img-frame { border-radius:var(--radius-md); overflow:hidden; box-shadow:var(--shadow-lift); }
        .img-frame img { display:block; width:100%; }
        .divider-banner { border-radius:0; }
        .contact-actions { display:flex; flex-direction:column; gap:12px; }
        .contact-chip { display:flex; align-items:center; gap:14px; padding:16px 18px; background:rgba(250,248,244,0.06); border:1px solid rgba(250,248,244,0.12); border-radius:var(--radius-md); text-decoration:none; color:inherit; transition: background 0.25s, border-color 0.25s, transform 0.2s; }
        .contact-chip:active { transform:scale(0.98); background:rgba(250,248,244,0.1); border-color:rgba(139,126,106,0.4); }
        .contact-chip-icon { flex-shrink:0; width:44px; height:44px; border-radius:50%; background:rgba(139,126,106,0.2); color:#e8e3db; display:flex; align-items:center; justify-content:center; }
        .contact-chip-text { flex:1; min-width:0; }
        .contact-chip-label { font-family:'Outfit',sans-serif; font-size:10px; letter-spacing:2px; text-transform:uppercase; color:#8b7e6a; font-weight:500; margin-bottom:4px; }
        .contact-chip-value { font-family:'Outfit',sans-serif; font-size:15px; color:#e8e3db; font-weight:300; line-height:1.4; word-break:break-word; }
        .contact-list-desktop { display:none; }
        .lightbox-hint { position:absolute; bottom:max(20px, env(safe-area-inset-bottom)); left:50%; transform:translateX(-50%); font-family:'Outfit',sans-serif; font-size:11px; letter-spacing:1.5px; text-transform:uppercase; color:rgba(250,248,244,0.55); pointer-events:none; }
        .lightbox-close { display:flex; align-items:center; justify-content:center; backdrop-filter:blur(8px); -webkit-backdrop-filter:blur(8px); }
        .mobile-dock { display:none; }
        body.menu-open { overflow:hidden; }
        @keyframes fadeIn { from { opacity:0 } to { opacity:1 } }
        @keyframes ringPulse { 0%, 100% { transform:scale(1); opacity:0.5 } 50% { transform:scale(1.06); opacity:0.9 } }
        @keyframes scrollCue { 0%, 100% { transform:translateY(0); opacity:0.5 } 50% { transform:translateY(8px); opacity:1 } }
        @keyframes drawerLink { from { opacity:0; transform:translateX(-12px) } to { opacity:1; transform:translateX(0) } }
        @keyframes galleryPop { from { opacity:0; transform:scale(0.94) } to { opacity:1; transform:scale(1) } }
        @keyframes dockUp { from { opacity:0; transform:translateY(100%) } to { opacity:1; transform:translateY(0) } }
        @keyframes menuSlideIn { from { transform:translateX(100%) } to { transform:translateX(0) } }
        @keyframes hintNudge { 0%, 100% { transform:translateX(0) } 50% { transform:translateX(5px) } }
        @media (max-width:768px) {
          .hamburger { display:flex; flex-direction:column; align-items:center; justify-content:center; }
          .nav-links.desktop { display:none !important; }
          .nav-section-pill { display:block; position:absolute; left:50%; transform:translateX(-50%); white-space:nowrap; max-width:40%; overflow:hidden; text-overflow:ellipsis; }
          body.menu-open .nav-section-pill { opacity:0; pointer-events:none; }
          .swipe-hint { display:flex; }
          .scroll-dots { display:flex; }
          .services-heading { margin-bottom:28px !important; }
          .services-track-wrap { margin:0 -24px; padding:0 24px; }
          .section-grid, .section-grid.stack-mobile { grid-template-columns:1fr !important; gap:36px; }
          .section-grid .img-col { order:-1; }
          .hero-bg-art { display:none; }
          #home { min-height:100dvh !important; padding-bottom:env(safe-area-inset-bottom); }
          .hero-logo-wrap img { width:100px !important; height:100px !important; margin-bottom:0 !important; }
          .divider-banner { height:200px; margin:0 16px; border-radius:var(--radius-lg); width:calc(100% - 32px); }
          .gallery-grid { grid-template-columns:repeat(2, 1fr); gap:12px; }
          .gallery-cell:first-child { grid-column:1 / -1; }
          .gallery-cell:first-child .gallery-img { aspect-ratio:16/10 !important; }
          .gallery-img { border-radius:var(--radius-md); }
          .gallery-img .overlay { opacity:1; background:linear-gradient(transparent 30%, rgba(44,42,37,0.82)); padding:14px 12px; }
          .gallery-img .overlay span { font-size:11px; line-height:1.35; font-weight:400; }
          .cat-scroll { flex-wrap:wrap; overflow:visible; justify-content:center; padding:0; gap:10px; margin-bottom:0; }
          .cat-btn { min-height:44px; padding:11px 18px; font-size:12px; }
          .cat-btn:active { transform:scale(0.96); }
          .services-track { display:flex; flex-wrap:nowrap; overflow-x:auto; gap:14px; padding:8px 48px 8px 8px; -webkit-overflow-scrolling:touch; scroll-snap-type:x mandatory; scrollbar-width:none; }
          .services-track::-webkit-scrollbar { display:none; }
          .services-track .service-card { flex:0 0 82vw; max-width:320px; scroll-snap-align:start; min-height:220px; opacity:1 !important; transform:none !important; }
          .services-track-wrap::after { content:""; position:absolute; top:40px; right:0; bottom:40px; width:40px; background:linear-gradient(270deg, var(--cream), transparent); pointer-events:none; transition: opacity 0.3s; }
          .services-track-wrap.hide-fade::after { opacity:0; }
          .service-card { padding:28px 22px; border-radius:var(--radius-md); }
          .founder-card { margin-bottom:28px; padding:28px 22px; }
          .stats-row { justify-content:stretch; gap:12px; }
          .stat-item { flex:1; text-align:center; min-width:0; padding:18px 8px; }
          .stat-item div:first-child { font-size:clamp(26px,7vw,34px) !important; }
          .btn-primary { width:100%; max-width:100%; border-radius:var(--radius-sm); box-shadow:var(--shadow-soft); }
          .btn-primary:active { transform:scale(0.98); }
          .mobile-dock { display:flex; position:fixed; bottom:0; left:0; right:0; z-index:900; padding:10px max(16px, env(safe-area-inset-right)) max(10px, env(safe-area-inset-bottom)) max(16px, env(safe-area-inset-left)); gap:10px; background:rgba(250,248,244,0.82); backdrop-filter:blur(16px) saturate(1.2); -webkit-backdrop-filter:blur(16px) saturate(1.2); border-top:1px solid rgba(232,227,219,0.9); animation:dockUp 0.5s var(--ease-out); }
          .mobile-dock button { flex:1; min-height:50px; border-radius:var(--radius-sm); font-family:'Outfit',sans-serif; font-size:11px; letter-spacing:1.5px; text-transform:uppercase; font-weight:500; cursor:pointer; border:none; transition: transform 0.2s; }
          .mobile-dock button:active { transform:scale(0.97); }
          .mobile-dock .dock-primary { background:var(--ink); color:var(--cream); box-shadow:0 4px 20px rgba(44,42,37,0.18); }
          .mobile-dock .dock-secondary { background:transparent; color:var(--ink); border:1px solid var(--line); }
          .page-root { padding-bottom:calc(76px + env(safe-area-inset-bottom)); }
          .contact-list-desktop { display:none !important; }
          .contact-actions { display:flex !important; }
          .contact-chip-value { font-size:14px; }
          #contact { padding-bottom:calc(100px + env(safe-area-inset-bottom)) !important; }
        }
        @media (min-width:769px) {
          .contact-actions { display:none !important; }
          .contact-list-desktop { display:flex !important; flex-direction:column; gap:24px; }
          .mobile-dock, .scroll-progress, .nav-section-pill, .swipe-hint, .scroll-dots { display:none !important; }
          .services-track-wrap::after { display:none; }
          .hero-scroll-cue { display:none; }
        }
        @media (hover: none) {
          .gallery-img .overlay { opacity:1; }
          .gallery-img:hover img { transform:none; }
        }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { animation-duration:0.01ms !important; animation-iteration-count:1 !important; transition-duration:0.01ms !important; }
          .hero-logo-wrap::before { animation:none; }
        }
      `}</style>

      {lightbox && <Lightbox src={lightbox} onClose={() => setLightbox(null)} />}

      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />
      <MobileMenu
        open={menuOpen}
        activeSection={activeSection}
        onClose={() => setMenuOpen(false)}
        onNavigate={scrollTo}
      />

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
        <span className="nav-section-pill" aria-live="polite">{sectionLabel}</span>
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
      </nav>

      {showMobileBar && (
        <div className="mobile-dock">
          <button type="button" className="dock-secondary" onClick={() => scrollTo("contact")}>Contact</button>
          <button type="button" className="dock-primary" onClick={() => scrollTo("portfolio")}>View Portfolio</button>
        </div>
      )}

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
            <div className="hero-logo-wrap">
              <img src={IMG_LOGO} alt="Alankrut Studio" style={{ width:120, height:120, borderRadius:"50%", boxShadow:"0 8px 40px rgba(0,0,0,0.1)" }} />
            </div>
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
        <div className="hero-scroll-cue" style={{ position:"absolute", bottom:32, left:"50%", transform:"translateX(-50%)", zIndex:2 }}>
          <span>Explore</span>
          <div className="cue-line" />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding:"clamp(80px,12vw,140px) clamp(24px,5vw,80px)", maxWidth:720, margin:"0 auto" }}>
        <FadeIn>
          <div className="eyebrow" style={{ marginBottom:20 }}>About the Studio</div>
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
          transform: isMobile ? "none" : `translateY(${scrollY * 0.1}px)`,
          transition: isMobile ? "none" : "transform 0.1s linear"
        }} />
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(rgba(250,248,244,0.3), rgba(250,248,244,0.3))" }} />
      </div>

      {/* SERVICES */}
      <section id="services" style={{ padding:"clamp(80px,12vw,140px) clamp(24px,5vw,80px)", maxWidth:1200, margin:"0 auto" }}>
        <FadeIn>
          <div className="services-heading" style={{ textAlign:"center", marginBottom:64 }}>
            <div className="eyebrow" style={{ marginBottom:20 }}>What We Offer</div>
            <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(32px,4vw,48px)", fontWeight:300, lineHeight:1.2 }}>
              Our <span style={{ fontStyle:"italic", fontWeight:600 }}>Services</span>
            </h2>
          </div>
        </FadeIn>
        <p className="swipe-hint" aria-hidden={!isMobile}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h12M13 8l4 4-4 4"/></svg>
          Swipe to see all services
        </p>
        <div className={`services-track-wrap ${!servicesCanScroll ? "hide-fade" : ""}`}>
          <div className="services-track" ref={servicesTrackRef}>
            {services.map((s) => (
              <div key={s.num} className="service-card">
                <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:48, fontWeight:300, color:"#e8e3db", lineHeight:1, marginBottom:16 }}>{s.num}</div>
                <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:24, fontWeight:600, marginBottom:12 }}>{s.title}</h3>
                <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:14, lineHeight:1.7, color:"#6b6560", fontWeight:300 }}>{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="scroll-dots" aria-hidden={!isMobile}>
            {services.map((s, i) => (
              <button
                key={s.num}
                type="button"
                className={serviceIndex === i ? "active" : ""}
                aria-label={`Go to service ${i + 1}: ${s.title}`}
                onClick={() => servicesTrackRef.current?.children[i]?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" })}
              />
            ))}
          </div>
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
            <div className="img-col img-frame">
              <img src={IMG_TEXTURE_WALL_INSTALL} alt="Texture Wall Installation" />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" style={{ padding:"clamp(80px,12vw,140px) clamp(24px,5vw,80px)", background:"#f5f1eb" }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <FadeIn>
            <div style={{ textAlign:"center", marginBottom:48 }}>
              <div className="eyebrow" style={{ marginBottom:20 }}>Our Work</div>
              <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(32px,4vw,48px)", fontWeight:300, lineHeight:1.2 }}>
                Portfolio <span style={{ fontStyle:"italic", fontWeight:600 }}>Gallery</span>
              </h2>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="cat-scroll-wrap">
              <div className="cat-scroll">
                {categories.map(c => (
                  <button key={c.id} type="button" className={`cat-btn ${activeCat===c.id?"active":""}`} onClick={() => setActiveCat(c.id)}>{c.label}</button>
                ))}
              </div>
            </div>
          </FadeIn>
          <p className="gallery-count">{filtered.length} {filtered.length === 1 ? "work" : "works"}</p>
          <div className={`gallery-grid ${activeCat ? "is-filtering" : ""}`} key={activeCat}>
            {filtered.map((item, i) => (
              <div key={item.title + i} className="gallery-cell" style={{ animationDelay: `${Math.min(i * 0.04, 0.4)}s` }}>
                <div className="gallery-img" onClick={() => setLightbox(item.src)}
                  style={{ aspectRatio: i % 5 === 0 ? "3/4" : i % 3 === 0 ? "4/3" : "1/1" }}>
                  <img src={item.src} alt={item.title} loading="lazy" decoding="async" />
                  <span className="zoom-badge" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2c2a25" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.5-4.5M11 8v6M8 11h6"/></svg>
                  </span>
                  <div className="overlay">
                    <span>{item.title}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOM KEY HOLDERS */}
      <section style={{ padding:"clamp(80px,12vw,120px) clamp(24px,5vw,80px)", maxWidth:1200, margin:"0 auto" }}>
        <div className="section-grid stack-mobile">
          <FadeIn>
            <div className="img-col img-frame">
              <img src={IMG_KEY_HOLDER} alt="Custom Key Holders" />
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
                <div className="contact-list-desktop">
                  {CONTACT_ITEMS.map(c => (
                    <div key={c.label + c.value}>
                      <div style={{ fontFamily:"'Outfit',sans-serif", fontSize:10, letterSpacing:2, textTransform:"uppercase", color:"#8b7e6a", fontWeight:500, marginBottom:4 }}>{c.label}</div>
                      <a className="contact-link" href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}>{c.value}</a>
                    </div>
                  ))}
                </div>
                <div className="contact-actions">
                  {CONTACT_ITEMS.map(c => (
                    <a key={c.label + c.value} className="contact-chip" href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}>
                      <span className="contact-chip-icon"><ContactIcon type={c.icon} /></span>
                      <span className="contact-chip-text">
                        <span className="contact-chip-label">{c.label}</span>
                        <span className="contact-chip-value">{c.value}</span>
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="img-col img-frame" style={{ position:"relative" }}>
                <img src={IMG_LIVING_ROOM_BLUE} alt="Interior with Artwork" style={{ opacity:0.95 }} />
                <div style={{ position:"absolute", inset:0, borderRadius:"inherit", border:"1px solid rgba(250,248,244,0.1)", pointerEvents:"none" }} />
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