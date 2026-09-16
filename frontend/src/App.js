import { useState } from "react";
import "@/App.css";
import axios from "axios";
import { ArrowRight, CalendarDays, Check, CakeSlice, Camera, ChefHat, Heart, Menu, Music2, Sparkles, Users, X } from "lucide-react";
import { Toaster, toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;
// Formspree endpoint (set this in Vercel as REACT_APP_FORMSPREE_URL)
const FORMSPREE_URL = process.env.REACT_APP_FORMSPREE_URL || "";

const whatsappNumber = "919518067879";
const images = {
  hero: "https://images.unsplash.com/photo-1629604037230-520e8273a468?auto=format&fit=crop&w=1600&q=85",
  cake: "https://images.unsplash.com/photo-1464349153735-7db50ed83c84?auto=format&fit=crop&w=900&q=85",
  bakery: "https://images.unsplash.com/photo-1577998474517-7eeeed4e448a?auto=format&fit=crop&w=900&q=85",
  music: "https://images.unsplash.com/photo-1614999098814-23c48ffa512d?auto=format&fit=crop&w=900&q=85",
  gathering: "https://images.pexels.com/photos/18343399/pexels-photo-18343399.jpeg?auto=compress&cs=tinysrgb&w=900",
  anniversary: "https://images.pexels.com/photos/32333371/pexels-photo-32333371.jpeg?auto=compress&cs=tinysrgb&w=900",
};

const categories = [
  ["Birthday", "Cake, décor & a little magic", "🎂", images.cake],
  ["Anniversary", "Thoughtful moments for two", "💌", images.anniversary],
  ["Get together", "Good food, better company", "🥂", images.gathering],
  ["Just because", "Any excuse is a good one", "✨", images.music],
];
const services = [[CakeSlice, "Homemade cakes", "Baked in small batches, made especially for your people."], [Sparkles, "Thoughtful décor", "From a simple corner to a full room transformation."], [ChefHat, "Food & catering", "Comforting menus and crowd-pleasers, served with care."], [Music2, "Live music", "Acoustic evenings, singers, DJs and the perfect soundtrack."]];
const testimonials = [
  ["“The whole evening felt so easy. The cake was beautiful, the food was delicious, and we actually got to enjoy our guests.”", "Sample review · The Sharma family", "S"],
  ["“Treatisonus understood exactly what we wanted — intimate, warm and not overdone. Such a lovely touch for our anniversary.”", "Sample review · Priya & Arjun", "P"],
  ["“Our living room looked completely different in the best way. The children loved it and every detail felt personal.”", "Sample review · The Reddy family", "R"],
];

const Home = () => {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState("Birthday");
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", celebration: "Birthday", date: "", guests: "", notes: "" });
  const whatsapp = (text) => window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank");
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const referralCode = "ICONIA500";
  const copyReferral = async () => {
    try { await navigator.clipboard.writeText(referralCode); setCopied(true); toast.success("Referral code copied!"); setTimeout(() => setCopied(false), 2200); }
    catch { toast.error(`Share code ${referralCode} with your friend.`); }
  };
  const shareReferral = () => whatsapp(`A little celebration idea for you 🎉 Try Treatisonus for cakes, décor, catering and music in Iconia. Use my referral code ${referralCode} for ₹500 off your next celebration: ${window.location.origin}`);
  const submit = async (e) => {
    e.preventDefault();
    try {
      if (FORMSPREE_URL) {
        await axios.post(FORMSPREE_URL, form, { headers: { Accept: 'application/json' } });
      } else {
        // Fallback: try backend if configured
        await axios.post(`${API}/enquiries`, form);
      }

      toast.success("Thanks! We’ll be in touch shortly.");
      setQuoteOpen(false);
      setForm({ name: "", phone: "", celebration: selected, date: "", guests: "", notes: "" });
    }
    catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please WhatsApp us directly.");
    }
  };

  return (<>
    <Toaster position="top-center" richColors />
    <div className="site-shell">
      <nav className="nav wrap" data-testid="site-navigation"><a className="brand" href="#top" data-testid="brand-link"><span className="brand-mark">t</span><span>Treatisonus<small>celebrations, made personal</small></span></a><div className={`nav-links ${menuOpen ? "is-open" : ""}`}><a href="#celebrations" data-testid="nav-celebrations">Celebrations</a><a href="#services" data-testid="nav-services">What we do</a><a href="#story" data-testid="nav-story">Our story</a><button className="nav-cta" onClick={() => setQuoteOpen(true)} data-testid="nav-quote-button">Plan a celebration <ArrowRight size={15}/></button></div><button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Open menu" data-testid="mobile-menu-button">{menuOpen ? <X/> : <Menu/>}</button></nav>
      <main id="top">
        <section className="hero wrap"><div className="hero-copy reveal"><p className="eyebrow"><span className="eyebrow-dot"/>Made with love in SMR Vinay Iconia</p><h1>Make room<br/><em>for joy.</em></h1><p className="hero-sub">Beautiful celebrations, brought to life by four friends who believe the best moments are the ones shared close to home.</p><div className="hero-actions"><button className="button button-dark" onClick={() => whatsapp("Hi Treatisonus! I'd like to plan a celebration.")} data-testid="hero-whatsapp-button">Plan on WhatsApp <ArrowRight size={17}/></button><button className="text-button" onClick={() => setQuoteOpen(true)} data-testid="hero-quote-button">Get a custom quote <span>↗</span></button></div><div className="hero-note"><div className="avatar-stack"><span>R</span><span>A</span><span>S</span><span>+</span></div><span>Loved by our neighbours<br/><strong>and counting...</strong></span></div></div><div className="hero-image-wrap reveal delay-1"><img src={images.hero} alt="Friends enjoying a rooftop celebration" data-testid="hero-image"/><div className="image-caption"><span>Celebrations feel better<br/>when they feel like you.</span><Heart size={19} fill="currentColor"/></div><div className="hero-stamp">made<br/>for<br/><b>moments</b></div></div></section>
        <section className="celebrate-section" id="celebrations"><div className="wrap"><div className="section-heading"><div><p className="eyebrow">Start with a feeling</p><h2>What are you<br/><em>celebrating?</em></h2></div><p className="section-intro">Tell us the occasion. We’ll help you make it feel unmistakably yours.</p></div><div className="category-grid">{categories.map(([title, desc, emoji, img], i) => <button className={`category-card ${selected === title ? "active" : ""}`} key={title} onClick={() => {setSelected(title); setForm({...form, celebration: title});}} data-testid={`category-${title.toLowerCase().replace(" ", "-")}-card`}><img src={img} alt=""/><div className="category-overlay"/><span className="category-emoji">{emoji}</span><span className="category-title">{title}</span><span className="category-desc">{desc}</span><span className="category-arrow">{selected === title ? <Check size={16}/> : <ArrowRight size={16}/>}</span></button>)}</div></div></section>
        <section className="services-section wrap" id="services"><div className="section-heading"><div><p className="eyebrow">The good stuff</p><h2>Everything you need<br/><em>to gather well.</em></h2></div><p className="section-intro">No five different phone calls. No last-minute chaos. Just one friendly team for the whole celebration.</p></div><div className="service-grid">{services.map(([Icon, title, desc]) => <div className="service-card" key={title}><div className="service-icon"><Icon size={22}/></div><h3>{title}</h3><p>{desc}</p><span className="service-link">Explore <ArrowRight size={15}/></span></div>)}</div></section>
        <section className="packages-section"><div className="wrap"><div className="section-heading light"><div><p className="eyebrow">A little help choosing</p><h2>Pick a mood.<br/><em>We’ll make it happen.</em></h2></div><p className="section-intro">Every celebration is different. Start with a package, then make it yours with our help.</p></div><div className="package-grid"><div className="package-card"><span className="package-number">01</span><h3>Little celebration</h3><p>For the small wins, cosy corners and 5–10 of your favourite people.</p><div className="package-list"><span><Check/>Homemade cake</span><span><Check/>Simple décor</span><span><Check/>Snacks & drinks</span></div><button onClick={() => setQuoteOpen(true)} data-testid="little-celebration-quote-button">Get a custom quote <ArrowRight size={15}/></button></div><div className="package-card featured"><span className="package-number">02</span><span className="popular">Most loved</span><h3>The classic</h3><p>The whole feeling, beautifully tied together for 10–25 guests.</p><div className="package-list"><span><Check/>Custom cake</span><span><Check/>Premium décor</span><span><Check/>Catering & music</span></div><button onClick={() => setQuoteOpen(true)} data-testid="classic-celebration-quote-button">Get a custom quote <ArrowRight size={15}/></button></div><div className="package-card"><span className="package-number">03</span><h3>The big one</h3><p>For the milestones worth making a little more noise about.</p><div className="package-list"><span><Check/>Designer cake</span><span><Check/>Full celebration setup</span><span><Check/>Music, photos & more</span></div><button onClick={() => setQuoteOpen(true)} data-testid="big-celebration-quote-button">Let’s customise <ArrowRight size={15}/></button></div></div></div></section>
        <section className="gallery-section wrap"><div className="section-heading"><div><p className="eyebrow">A peek at the feeling</p><h2>See what we<br/><em>love to create.</em></h2></div><p className="section-intro">A few little glimpses of the celebrations we’re dreaming up. Yours could be next.</p></div><div className="gallery-grid"><img src={images.bakery} alt="Homemade celebration cake" data-testid="gallery-bakery-image"/><img src={images.gathering} alt="Friends gathering together" data-testid="gallery-gathering-image"/><img src={images.music} alt="Live acoustic music" data-testid="gallery-music-image"/><img src={images.anniversary} alt="Anniversary celebration" data-testid="gallery-anniversary-image"/></div></section>
        <section className="proof-section"><div className="wrap"><div className="section-heading"><div><p className="eyebrow">Kind words, for now</p><h2>Little notes from<br/><em>our neighbours.</em></h2></div><p className="section-intro">These are sample reviews while we gather our first approved stories from Iconia families.</p></div><div className="testimonial-grid">{testimonials.map(([quote, author, initial]) => <article className="testimonial-card" key={author} data-testid="sample-testimonial-card"><span className="sample-label">SAMPLE — REPLACE WITH APPROVED REVIEW</span><div className="quote-mark">“</div><p>{quote}</p><div className="testimonial-author"><span>{initial}</span><small>{author}</small></div></article>)}</div></div></section>
        <section className="week-section wrap"><div className="week-image"><img src={images.gathering} alt="Friends celebrating together" data-testid="celebration-week-image"/><span className="week-badge">celebration<br/><b>of the week</b></span></div><div className="week-copy"><p className="eyebrow"><Camera size={13}/> A new tradition</p><h2>Every week,<br/><em>one good story.</em></h2><p>With permission, we’ll spotlight one Iconia celebration — the little details, the big smiles and the people who made it special.</p><p className="week-note"><Users size={16}/> Want to be featured? Tell us about your next celebration.</p><button className="text-button" onClick={() => whatsapp("Hi Treatisonus! I'd love to be considered for Celebration of the Week.")} data-testid="celebration-week-whatsapp-button">Nominate a celebration <ArrowRight size={15}/></button></div></section>
        <section className="story-section wrap" id="story"><div className="story-image"><img src={images.cake} alt="A beautiful birthday cake" data-testid="story-image"/><div className="story-tag">4 friends<br/><b>1 big idea</b></div></div><div className="story-copy"><p className="eyebrow">A note from us</p><h2>Four friends.<br/><em>One big idea.</em></h2><p>We live right here in Iconia. We know the joy of a full home, the chaos before guests arrive, and how much the little details mean.</p><p>So we started Treatisonus to make celebrating easier — with homemade bakes, thoughtful touches and a team you can actually call by name.</p><button className="text-button" onClick={() => whatsapp("Hi Treatisonus! Tell me more about your story and services.")} data-testid="story-whatsapp-button">Say hello on WhatsApp <ArrowRight size={16}/></button></div></section>
        <section className="referral-section"><div className="wrap referral-inner"><div><p className="eyebrow">Good things travel</p><h2>Bring a friend.<br/><em>Get ₹500 off.</em></h2><p>Share a little celebration with someone you love. They get a warm welcome, and you get ₹500 off your next Treatisonus celebration.</p></div><div className="referral-card"><span className="referral-card-label">YOUR FRIEND CODE</span><strong data-testid="referral-code">{referralCode}</strong><div className="referral-actions"><button onClick={copyReferral} data-testid="copy-referral-code-button">{copied ? <Check size={15}/> : null}{copied ? "Copied" : "Copy code"}</button><button onClick={shareReferral} data-testid="share-referral-button">Share on WhatsApp <ArrowRight size={15}/></button></div></div></div></section>
        <section className="final-cta"><div className="wrap final-inner"><Sparkles size={27}/><p className="eyebrow">Your next chapter</p><h2>So, what are we<br/><em>celebrating?</em></h2><p>Tell us the occasion. We’ll bring the feeling.</p><div className="hero-actions"><button className="button button-light" onClick={() => whatsapp(`Hi Treatisonus! I'd like to plan a ${selected.toLowerCase()} celebration.`)} data-testid="final-whatsapp-button">Start on WhatsApp <ArrowRight size={17}/></button><button className="text-button light-button" onClick={() => setQuoteOpen(true)} data-testid="final-quote-button">Or get a custom quote <span>↗</span></button></div></div></section>
      </main><footer className="footer wrap"><a className="brand" href="#top"><span className="brand-mark">t</span><span>Treatisonus<small>celebrations, made personal</small></span></a><span>Made with warmth in Hyderabad · © 2024</span><span>Instagram · WhatsApp</span></footer>
      <button className="floating-wa" onClick={() => whatsapp("Hi Treatisonus! I'd like to plan a celebration.")} aria-label="Chat on WhatsApp" data-testid="floating-whatsapp-button"><span className="wa-ping"/><span>Chat with us</span><ArrowRight size={17}/></button>
      {quoteOpen && <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && setQuoteOpen(false)}><div className="quote-modal" role="dialog" aria-modal="true" data-testid="quote-modal"><button className="modal-close" onClick={() => setQuoteOpen(false)} aria-label="Close quote form" data-testid="quote-modal-close"><X/></button><p className="eyebrow">Let’s make a plan</p><h2>Tell us a little<br/><em>about your day.</em></h2><form onSubmit={submit}><input name="name" value={form.name} onChange={update} placeholder="Your name" required data-testid="quote-name-input"/><input name="phone" value={form.phone} onChange={update} placeholder="Phone / WhatsApp number" required data-testid="quote-phone-input"/><div className="form-row"><select name="celebration" value={form.celebration} onChange={update} data-testid="quote-celebration-select">{categories.map(([title]) => <option key={title}>{title}</option>)}</select><input name="date" type="date" value={form.date} onChange={update} required data-testid="quote-date-input"/></div><div className="form-row"><input name="guests" value={form.guests} onChange={update} placeholder="Number of guests" required data-testid="quote-guests-input"/><input name="notes" value={form.notes} onChange={update} placeholder="Any special wishes?" data-testid="quote-notes-input"/></div><button className="button button-dark form-submit" type="submit" data-testid="quote-submit-button">Send enquiry <ArrowRight size={17}/></button></form><p className="form-footnote"><CalendarDays size={14}/> We’ll reply within one working day</p></div></div>}
    </div>
  </>
  );
};

function App() { return <Home />; }

export default App;
