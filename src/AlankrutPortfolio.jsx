import { useState, useEffect, useRef } from "react";
import {
  IMG_ABOUT_STUDIO,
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
    const h = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);
  return (
    <div onClick={onClose} style={{
      position:"fixed",inset:0,zIndex:9999,background:"rgba(0,0,0,0.92)",
      display:"flex",alignItems:"center",justifyContent:"center",cursor:"zoom-out",
      animation:"lbIn 0.3s ease"
    }}>
      <img src={src} alt="" style={{maxWidth:"90vw",maxHeight:"90vh",objectFit:"contain",borderRadius:4,boxShadow:"0 20px 80px rgba(0,0,0,0.5)"}}/>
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
    <div style={{ fontFamily: "\'Cormorant Garamond\', serif", color: "#2c2a25", background: "#faf8f4", minHeight: "100vh", overflowX: "hidden" }}>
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
        .hamburger { display:none; cursor:pointer; background:none; border:none; padding:8px; }
        @media (max-width:768px) {
          .hamburger { display:block; }
          .nav-links { display:none !important; }
          .nav-links.open { display:flex !important; position:fixed; top:64px; left:0; right:0; background:#faf8f4; flex-direction:column; align-items:center; padding:32px; gap:24px; border-bottom:1px solid #e8e3db; z-index:100; }
        }
      `}</style>

      {lightbox && <Lightbox src={lightbox} onClose={() => setLightbox(null)} />}

      {/* NAV */}
      <nav style={{
        position:"fixed", top:0, left:0, right:0, zIndex:1000,
        background: scrollY > 50 ? "rgba(250,248,244,0.95)" : "transparent",
        backdropFilter: scrollY > 50 ? "blur(20px)" : "none",
        borderBottom: scrollY > 50 ? "1px solid #e8e3db" : "1px solid transparent",
        transition: "all 0.4s",
        padding: "0 40px",
        height: 64,
        display: "flex", alignItems: "center", justifyContent: "space-between"
      }}>
        <div style={{ display:"flex", alignItems:"center", gap:12, cursor:"pointer" }} onClick={() => scrollTo("home")}>
          <img src={IMG_LOGO} alt="Alankrut Studio" style={{ height:40, borderRadius:"50%" }} />
          <div>
            <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:20, fontWeight:600, lineHeight:1, color:"#2c2a25" }}>Alankrut</div>
            <div style={{ fontFamily:"'Outfit',sans-serif", fontSize:9, letterSpacing:3, textTransform:"uppercase", color:"#8b7e6a", fontWeight:500 }}>Studio</div>
          </div>
        </div>
        <div className="nav-links" style={{ display:"flex", gap:32, alignItems:"center" }}>
          {SECTIONS.map(s => (
            <span key={s} className={`nav-link ${activeSection===s?"active":""}`} onClick={() => scrollTo(s)}>
              {s === "home" ? "Home" : s.charAt(0).toUpperCase()+s.slice(1)}
            </span>
          ))}
        </div>
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <div style={{width:24,height:2,background:"#2c2a25",transition:"all 0.3s",transform:menuOpen?"rotate(45deg) translateY(4px)":"none"}}/>
          <div style={{width:24,height:2,background:"#2c2a25",margin:"5px 0",opacity:menuOpen?0:1,transition:"all 0.3s"}}/>
          <div style={{width:24,height:2,background:"#2c2a25",transition:"all 0.3s",transform:menuOpen?"rotate(-45deg) translateY(-4px)":"none"}}/>
        </button>
        <div className={`nav-links ${menuOpen?"open":""}`} style={{ display: menuOpen ? "flex" : undefined }}>
          {menuOpen && SECTIONS.map(s => (
            <span key={s} className="nav-link" onClick={() => scrollTo(s)}>
              {s === "home" ? "Home" : s.charAt(0).toUpperCase()+s.slice(1)}
            </span>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className="grain" style={{
        position:"relative", minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center",
        background:"linear-gradient(170deg, #f0ece4 0%, #e8e0d3 40%, #d5cdbf 100%)",
        overflow:"hidden"
      }}>
        <div style={{ position:"absolute", top:"10%", right:"5%", width:"45%", maxWidth:600, opacity:0.18 }}>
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
            <button onClick={() => scrollTo("portfolio")} style={{
              marginTop:40, padding:"14px 40px", border:"1px solid #2c2a25", background:"transparent",
              fontFamily:"'Outfit',sans-serif", fontSize:12, letterSpacing:2, textTransform:"uppercase",
              color:"#2c2a25", cursor:"pointer", borderRadius:0, transition:"all 0.4s", fontWeight:500
            }}
            onMouseEnter={e => { e.target.style.background="#2c2a25"; e.target.style.color="#faf8f4"; }}
            onMouseLeave={e => { e.target.style.background="transparent"; e.target.style.color="#2c2a25"; }}
            >View Portfolio</button>
          </FadeIn>
        </div>
        <div style={{ position:"absolute", bottom:40, left:"50%", transform:"translateX(-50%)", zIndex:2 }}>
          <div style={{ width:1, height:40, background:"#8b7e6a", margin:"0 auto", opacity:0.5, animation:"fadeUp 2s ease infinite" }} />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding:"clamp(80px,12vw,140px) clamp(24px,5vw,80px)", maxWidth:1200, margin:"0 auto" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"clamp(32px,5vw,80px)", alignItems:"center" }}>
          <FadeIn>
            <div style={{ position:"relative" }}>
              <img src={IMG_ABOUT_STUDIO} alt="About Alankrut Studio" style={{ width:"100%", borderRadius:6, boxShadow:"0 20px 60px rgba(0,0,0,0.08)" }} />
              <div style={{ position:"absolute", bottom:-20, right:-20, width:120, height:120, border:"1px solid #d4cfc7", borderRadius:6, zIndex:-1 }} />
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div>
              <div style={{ fontFamily:"'Outfit',sans-serif", fontSize:11, letterSpacing:3, textTransform:"uppercase", color:"#8b7e6a", fontWeight:500, marginBottom:16 }}>About the Studio</div>
              <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(32px,4vw,48px)", fontWeight:300, lineHeight:1.2, marginBottom:24 }}>
                Elevating Your Home's<br/><span style={{ fontStyle:"italic", fontWeight:600 }}>Interior with Art</span>
              </h2>
              <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:15, lineHeight:1.8, color:"#6b6560", fontWeight:300, marginBottom:16 }}>
                Welcome to Alankrut Studio — founded by Ar. Girija two years ago with a singular vision: to create customized paintings that perfectly complement your home's interior.
              </p>
              <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:15, lineHeight:1.8, color:"#6b6560", fontWeight:300, marginBottom:24 }}>
                Many dream of unique, personalized artwork but settle for mass-produced pieces. Our mission is to bridge this gap by crafting texture paintings that enhance your home's aesthetic while fitting comfortably within your budget.
              </p>
              <div style={{ display:"flex", gap:40 }}>
                {[["2+","Years"],["50+","Artworks"],["30+","Happy Homes"]].map(([n,l]) => (
                  <div key={l}>
                    <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:36, fontWeight:600, color:"#2c2a25" }}>{n}</div>
                    <div style={{ fontFamily:"'Outfit',sans-serif", fontSize:11, letterSpacing:1.5, textTransform:"uppercase", color:"#8b7e6a", fontWeight:500 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* DIVIDER IMAGE */}
      <div style={{ height:400, overflow:"hidden", position:"relative" }}>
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
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"clamp(32px,5vw,80px)", alignItems:"center" }}>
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
            <img src={IMG_TEXTURE_WALL_INSTALL} alt="Texture Wall Installation" style={{ width:"100%", borderRadius:6, boxShadow:"0 20px 60px rgba(0,0,0,0.08)" }} />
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
            <div style={{ display:"flex", flexWrap:"wrap", gap:8, justifyContent:"center", marginBottom:48 }}>
              {categories.map(c => (
                <button key={c.id} className={`cat-btn ${activeCat===c.id?"active":""}`} onClick={() => setActiveCat(c.id)}>{c.label}</button>
              ))}
            </div>
          </FadeIn>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))", gap:16 }}>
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
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"clamp(32px,5vw,80px)", alignItems:"center" }}>
          <FadeIn>
            <img src={IMG_KEY_HOLDER} alt="Custom Key Holders" style={{ width:"100%", borderRadius:6, boxShadow:"0 20px 60px rgba(0,0,0,0.08)" }} />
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
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"clamp(40px,6vw,100px)", alignItems:"start" }}>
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
                    { label:"Email", value:"alankrutbyishija@gmail.com" },
                    { label:"Phone", value:"+91 9503949633 / 9822240412" },
                    { label:"Address", value:"A4 303, Kumar Samruddhi, Vishrantwadi, Pune 411015" },
                    { label:"Instagram", value:"@alankrut_by_ishija" },
                  ].map(c => (
                    <div key={c.label}>
                      <div style={{ fontFamily:"'Outfit',sans-serif", fontSize:10, letterSpacing:2, textTransform:"uppercase", color:"#8b7e6a", fontWeight:500, marginBottom:4 }}>{c.label}</div>
                      <div style={{ fontFamily:"'Outfit',sans-serif", fontSize:15, color:"#e8e3db", fontWeight:300 }}>{c.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div style={{ position:"relative" }}>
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