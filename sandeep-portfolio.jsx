import { useState, useEffect, useRef } from "react";

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,300&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }
  
  :root {
    --cyan: #00f5d4;
    --gold: #ffd60a;
    --purple: #9b5de5;
    --bg: #050b14;
    --bg2: #080f1e;
    --surface: rgba(255,255,255,0.04);
    --border: rgba(0,245,212,0.12);
    --text: #e2e8f0;
    --muted: #64748b;
  }

  html { scroll-behavior: smooth; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: var(--bg);
    color: var(--text);
    overflow-x: hidden;
  }

  h1,h2,h3,h4 { font-family: 'Syne', sans-serif; }

  /* Scrollbar */
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--cyan); border-radius: 2px; }

  /* Scroll progress */
  .scroll-progress {
    position: fixed; top: 0; left: 0; height: 3px;
    background: linear-gradient(90deg, var(--cyan), var(--purple), var(--gold));
    z-index: 9999; transition: width 0.1s;
  }

  /* Navbar */
  .navbar {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    padding: 16px 40px;
    display: flex; align-items: center; justify-content: space-between;
    transition: all 0.3s;
  }
  .navbar.scrolled {
    background: rgba(5,11,20,0.92);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid var(--border);
  }
  .nav-logo {
    font-family: 'Syne', sans-serif;
    font-size: 22px; font-weight: 800;
    background: linear-gradient(135deg, var(--cyan), var(--purple));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  }
  .nav-links { display: flex; gap: 32px; list-style: none; }
  .nav-links a {
    color: var(--muted); text-decoration: none; font-size: 14px; font-weight: 500;
    transition: color 0.2s; letter-spacing: 0.5px;
  }
  .nav-links a:hover { color: var(--cyan); }
  .nav-cta {
    background: linear-gradient(135deg, var(--cyan), var(--purple));
    color: #000; border: none; padding: 10px 22px;
    border-radius: 100px; font-family: 'Syne', sans-serif;
    font-size: 13px; font-weight: 700; cursor: pointer;
    transition: transform 0.2s, box-shadow 0.2s;
    letter-spacing: 0.5px;
  }
  .nav-cta:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,245,212,0.3); }

  /* Hero */
  .hero {
    min-height: 100vh;
    display: flex; align-items: center;
    position: relative; overflow: hidden;
    padding: 100px 40px 60px;
  }
  .hero-blob {
    position: absolute; border-radius: 50%;
    filter: blur(100px); opacity: 0.15; pointer-events: none;
    animation: floatBlob 8s ease-in-out infinite;
  }
  @keyframes floatBlob {
    0%,100% { transform: translate(0,0) scale(1); }
    33% { transform: translate(30px,-20px) scale(1.05); }
    66% { transform: translate(-20px,15px) scale(0.97); }
  }
  .hero-grid {
    position: absolute; inset: 0; opacity: 0.03;
    background-image: linear-gradient(var(--cyan) 1px, transparent 1px),
      linear-gradient(90deg, var(--cyan) 1px, transparent 1px);
    background-size: 60px 60px;
  }
  .hero-badge {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(0,245,212,0.08); border: 1px solid var(--border);
    padding: 8px 16px; border-radius: 100px;
    font-size: 13px; color: var(--cyan); font-weight: 500; margin-bottom: 24px;
    animation: fadeUp 0.6s ease both;
  }
  .hero-badge::before {
    content: ''; width: 7px; height: 7px; border-radius: 50%;
    background: var(--cyan); box-shadow: 0 0 8px var(--cyan);
    animation: pulse 2s infinite;
  }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
  .hero-title {
    font-size: clamp(42px, 6vw, 80px);
    font-weight: 800; line-height: 1.05;
    margin-bottom: 20px;
    animation: fadeUp 0.7s 0.1s ease both;
  }
  .hero-title .accent { 
    background: linear-gradient(135deg, var(--cyan) 0%, var(--purple) 50%, var(--gold) 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  }
  .hero-sub {
    font-size: 18px; color: var(--muted); line-height: 1.7;
    max-width: 580px; margin-bottom: 40px;
    animation: fadeUp 0.7s 0.2s ease both;
  }
  .hero-ctas {
    display: flex; flex-wrap: wrap; gap: 14px;
    animation: fadeUp 0.7s 0.3s ease both;
  }
  .btn-primary {
    background: linear-gradient(135deg, var(--cyan), var(--purple));
    color: #000; border: none; padding: 14px 30px;
    border-radius: 100px; font-family: 'Syne', sans-serif;
    font-size: 15px; font-weight: 700; cursor: pointer;
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .btn-primary:hover { transform: translateY(-3px); box-shadow: 0 12px 30px rgba(0,245,212,0.35); }
  .btn-outline {
    background: transparent; color: var(--text);
    border: 1px solid var(--border); padding: 14px 30px;
    border-radius: 100px; font-family: 'Syne', sans-serif;
    font-size: 15px; font-weight: 600; cursor: pointer;
    transition: all 0.2s;
  }
  .btn-outline:hover { border-color: var(--cyan); color: var(--cyan); background: rgba(0,245,212,0.05); }
  .hero-right {
    position: relative; flex-shrink: 0;
    animation: fadeLeft 0.9s 0.2s ease both;
  }
  .hero-avatar {
    width: 320px; height: 320px; border-radius: 30px;
    background: linear-gradient(135deg, rgba(0,245,212,0.15), rgba(155,93,229,0.15));
    border: 1px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    font-size: 120px; position: relative; overflow: hidden;
    backdrop-filter: blur(20px);
  }
  .hero-stats {
    display: grid; grid-template-columns: repeat(3, 1fr);
    gap: 12px; margin-top: 48px;
    animation: fadeUp 0.7s 0.4s ease both;
  }
  .stat-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 16px; padding: 20px 16px; text-align: center;
    backdrop-filter: blur(10px);
    transition: transform 0.2s, border-color 0.2s;
  }
  .stat-card:hover { transform: translateY(-4px); border-color: var(--cyan); }
  .stat-num {
    font-family: 'Syne', sans-serif; font-size: 28px; font-weight: 800;
    background: linear-gradient(135deg, var(--cyan), var(--purple));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  }
  .stat-label { font-size: 12px; color: var(--muted); margin-top: 4px; font-weight: 500; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeLeft {
    from { opacity: 0; transform: translateX(30px); }
    to { opacity: 1; transform: translateX(0); }
  }

  /* Section */
  section { padding: 100px 40px; max-width: 1200px; margin: 0 auto; }
  .section-tag {
    display: inline-block;
    font-size: 12px; font-weight: 700; letter-spacing: 2px;
    color: var(--cyan); text-transform: uppercase;
    margin-bottom: 12px;
  }
  .section-title {
    font-size: clamp(32px, 4vw, 52px); font-weight: 800;
    margin-bottom: 16px; line-height: 1.1;
  }
  .section-sub { color: var(--muted); font-size: 17px; max-width: 540px; line-height: 1.7; }

  /* Glass card */
  .glass {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 20px;
    backdrop-filter: blur(10px);
    transition: transform 0.25s, border-color 0.25s, box-shadow 0.25s;
  }
  .glass:hover {
    transform: translateY(-6px);
    border-color: rgba(0,245,212,0.3);
    box-shadow: 0 20px 60px rgba(0,0,0,0.4);
  }

  /* Skills */
  .skills-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px; margin-top: 50px; }
  .skill-category { padding: 28px; }
  .skill-cat-icon { font-size: 28px; margin-bottom: 12px; }
  .skill-cat-title { font-family: 'Syne', sans-serif; font-size: 17px; font-weight: 700; margin-bottom: 18px; }
  .skill-bar-wrap { margin-bottom: 14px; }
  .skill-bar-label { display: flex; justify-content: space-between; font-size: 13px; color: var(--muted); margin-bottom: 6px; }
  .skill-bar-label span:last-child { color: var(--cyan); font-weight: 600; }
  .skill-bar-bg { background: rgba(255,255,255,0.06); border-radius: 100px; height: 5px; overflow: hidden; }
  .skill-bar-fill {
    height: 100%; border-radius: 100px;
    background: linear-gradient(90deg, var(--cyan), var(--purple));
    transition: width 1.5s cubic-bezier(0.4,0,0.2,1);
  }

  /* Timeline */
  .timeline { position: relative; margin-top: 60px; padding-left: 30px; }
  .timeline::before {
    content: ''; position: absolute; left: 0; top: 0; bottom: 0;
    width: 1px; background: linear-gradient(180deg, var(--cyan), var(--purple), transparent);
  }
  .timeline-item { position: relative; margin-bottom: 40px; }
  .timeline-dot {
    position: absolute; left: -35px; top: 20px;
    width: 12px; height: 12px; border-radius: 50%;
    background: var(--cyan); box-shadow: 0 0 12px var(--cyan);
    border: 2px solid var(--bg);
  }
  .tl-card { padding: 24px 28px; }
  .tl-header { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 8px; }
  .tl-role { font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 700; }
  .tl-company {
    font-size: 13px; font-weight: 600; letter-spacing: 0.5px;
    color: var(--cyan); background: rgba(0,245,212,0.08);
    border: 1px solid var(--border); padding: 3px 12px; border-radius: 100px;
  }
  .tl-meta { display: flex; gap: 16px; font-size: 13px; color: var(--muted); margin-bottom: 14px; }
  .tl-badge {
    background: rgba(155,93,229,0.1); border: 1px solid rgba(155,93,229,0.2);
    color: var(--purple); padding: 2px 10px; border-radius: 100px; font-size: 11px; font-weight: 600;
  }
  .tl-bullets { list-style: none; }
  .tl-bullets li {
    font-size: 14px; color: var(--muted); line-height: 1.6; padding-left: 16px;
    position: relative; margin-bottom: 6px;
  }
  .tl-bullets li::before { content: '→'; position: absolute; left: 0; color: var(--cyan); }

  /* Projects */
  .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px; margin-top: 50px; }
  .project-card { padding: 28px; position: relative; overflow: hidden; }
  .project-card::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
    background: linear-gradient(90deg, var(--cyan), var(--purple));
  }
  .project-num { font-family: 'Syne', sans-serif; font-size: 48px; font-weight: 800; opacity: 0.06; line-height: 1; margin-bottom: 8px; }
  .project-tag { font-size: 11px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: var(--cyan); margin-bottom: 10px; }
  .project-title { font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 700; margin-bottom: 12px; }
  .project-problem { font-size: 13px; color: var(--muted); line-height: 1.6; margin-bottom: 16px; }
  .project-results { display: flex; flex-wrap: wrap; gap: 8px; }
  .result-pill {
    font-size: 12px; font-weight: 700; padding: 4px 12px; border-radius: 100px;
    background: rgba(0,245,212,0.08); border: 1px solid rgba(0,245,212,0.2); color: var(--cyan);
  }

  /* Achievements */
  .ach-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px; margin-top: 50px; }
  .ach-card { padding: 28px; text-align: center; }
  .ach-icon { font-size: 40px; margin-bottom: 14px; }
  .ach-title { font-family: 'Syne', sans-serif; font-size: 16px; font-weight: 700; margin-bottom: 8px; }
  .ach-desc { font-size: 13px; color: var(--muted); line-height: 1.6; }

  /* Contact */
  .contact-wrap { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; margin-top: 60px; align-items: start; }
  .contact-info { }
  .contact-item {
    display: flex; align-items: center; gap: 16px;
    padding: 18px 22px; border-radius: 14px;
    background: var(--surface); border: 1px solid var(--border);
    margin-bottom: 14px; transition: all 0.2s;
  }
  .contact-item:hover { border-color: var(--cyan); transform: translateX(4px); }
  .contact-icon { font-size: 22px; width: 44px; height: 44px; border-radius: 12px; display: flex; align-items: center; justify-content: center; background: rgba(0,245,212,0.08); flex-shrink: 0; }
  .contact-detail-label { font-size: 11px; color: var(--muted); font-weight: 600; letter-spacing: 1px; text-transform: uppercase; }
  .contact-detail-val { font-size: 15px; font-weight: 500; margin-top: 2px; }
  .contact-form { }
  .form-group { margin-bottom: 16px; }
  .form-input {
    width: 100%; background: var(--surface); border: 1px solid var(--border);
    border-radius: 12px; padding: 14px 18px; color: var(--text);
    font-family: 'DM Sans', sans-serif; font-size: 15px;
    outline: none; transition: border-color 0.2s;
  }
  .form-input:focus { border-color: var(--cyan); }
  .form-input::placeholder { color: var(--muted); }
  textarea.form-input { resize: vertical; min-height: 120px; }

  /* Footer */
  .footer {
    border-top: 1px solid var(--border);
    text-align: center; padding: 40px;
    color: var(--muted); font-size: 14px;
  }
  .footer span { color: var(--cyan); }

  /* Mobile nav hamburger */
  .hamburger { display: none; background: none; border: none; cursor: pointer; color: var(--text); font-size: 22px; }
  .mobile-menu {
    display: none; position: fixed; top: 70px; left: 0; right: 0;
    background: rgba(5,11,20,0.97); backdrop-filter: blur(20px);
    border-bottom: 1px solid var(--border); padding: 20px 40px;
    z-index: 99; flex-direction: column; gap: 16px;
  }
  .mobile-menu.open { display: flex; }
  .mobile-menu a { color: var(--text); text-decoration: none; font-size: 16px; font-weight: 500; padding: 8px 0; border-bottom: 1px solid var(--border); }

  /* Fade in on scroll */
  .fade-in { opacity: 0; transform: translateY(30px); transition: opacity 0.7s ease, transform 0.7s ease; }
  .fade-in.visible { opacity: 1; transform: translateY(0); }

  @media (max-width: 900px) {
    .nav-links { display: none; }
    .hamburger { display: block; }
    .hero { flex-direction: column; padding: 100px 24px 60px; }
    .hero-right { display: none; }
    .hero-stats { grid-template-columns: repeat(3, 1fr); }
    section { padding: 70px 24px; }
    .navbar { padding: 16px 24px; }
    .contact-wrap { grid-template-columns: 1fr; }
    .timeline { padding-left: 20px; }
    .timeline-dot { left: -25px; }
  }
  @media (max-width: 600px) {
    .hero-stats { grid-template-columns: 1fr 1fr; }
    .hero-ctas { flex-direction: column; }
    .btn-primary, .btn-outline { width: 100%; text-align: center; }
  }
`;

const skillCategories = [
  {
    icon: "📈",
    title: "Growth & Performance",
    color: "#00f5d4",
    skills: [
      { name: "SEO / SEM", level: 90 },
      { name: "Google Ads", level: 85 },
      { name: "Meta Ads", level: 82 },
      { name: "A/B Testing", level: 80 },
    ],
  },
  {
    icon: "🤖",
    title: "AI & Automation",
    color: "#9b5de5",
    skills: [
      { name: "LLM Workflow Automation", level: 85 },
      { name: "Marketing Automation", level: 88 },
      { name: "CRM Integration", level: 80 },
      { name: "Python (Basic)", level: 70 },
    ],
  },
  {
    icon: "📊",
    title: "Analytics & Content",
    color: "#ffd60a",
    skills: [
      { name: "Google Analytics", level: 88 },
      { name: "Email Marketing", level: 85 },
      { name: "Content Strategy", level: 90 },
      { name: "Funnel Optimization", level: 82 },
    ],
  },
  {
    icon: "🛠",
    title: "Tools & Platforms",
    color: "#00f5d4",
    skills: [
      { name: "SEMrush / Ahrefs", level: 78 },
      { name: "Meta Business Suite", level: 85 },
      { name: "HubSpot / CRM", level: 80 },
      { name: "Canva / Design Tools", level: 82 },
    ],
  },
];

const experiences = [
  {
    role: "Marketing Manager",
    company: "Motion Vault Corporation",
    period: "2026 – Present",
    type: "Full-Time",
    bullets: [
      "Engineered end-to-end performance marketing funnels reaching 50,000+ users/month, lifting qualified lead volume by 25%.",
      "Automated KPI tracking dashboards using Python + CRM integrations, accelerating data-driven decisions by 40%.",
      "Led cross-functional teams across 4 product lines, reducing campaign go-live time by 20%.",
      "Scaled paid campaigns with A/B tested creatives, achieving 30% reduction in CAC over 6 months.",
    ],
  },
  {
    role: "Marketing Officer",
    company: "Recilens Corporation",
    period: "2025 – Present",
    type: "Full-Time",
    bullets: [
      "Drove B2B & B2C client acquisition by 30% through multichannel outreach — growing active accounts from 40 to 55+.",
      "Optimised CRM communication workflows, increasing client retention by 20% and cutting response time by 35%.",
      "Converted 8 of 10 enterprise prospects in Q1, contributing to ₹12L+ revenue uplift.",
    ],
  },
  {
    role: "Digital Marketing & Communication Executive",
    company: "Inquora Intech",
    period: "2026",
    type: "Part-Time",
    bullets: [
      "Boosted organic traffic by 45% by optimising on-page & technical SEO across 15+ web properties.",
      "Ranked 20+ target keywords on Google Page 1 within 90 days.",
      "Grew organic monthly sessions from 5,000 to 9,000+ within two quarters.",
    ],
  },
  {
    role: "Social Media Marketer",
    company: "E-Status",
    period: "2026",
    type: "Part-Time",
    bullets: [
      "Scaled brand following by 35% in 6 months with data-informed content calendars.",
      "Orchestrated 10+ influencer collaborations generating 100,000+ combined impressions.",
      "Managed ₹2L+ ad spend, achieving 4.2x ROAS and reducing CPM by 18%.",
    ],
  },
  {
    role: "Marketing Executive",
    company: "ThinkEdges",
    period: "2026",
    type: "Internship",
    bullets: [
      "Generated 200+ qualified leads in 60 days via targeted lead-gen funnels.",
      "Contributed to ₹5L+ in closed deals through 5 high-conversion pitch decks.",
    ],
  },
];

const projects = [
  {
    num: "01",
    tag: "SEO Case Study",
    title: "300% Organic Traffic Growth",
    problem: "Client had stagnant organic reach and poor search visibility. Engineered a full-funnel SEO + content strategy.",
    results: ["+300% Traffic", "20+ Page 1 Rankings", "90 Days"],
  },
  {
    num: "02",
    tag: "Paid Ads",
    title: "5x ROAS Performance Campaign",
    problem: "Scaled paid digital campaigns with A/B tested creatives and precision audience segmentation across Meta + Google.",
    results: ["5x ROAS", "4.2x Meta ROAS", "30% CAC ↓"],
  },
  {
    num: "03",
    tag: "Lead Generation",
    title: "200+ Leads in 60 Days",
    problem: "Built high-conversion lead-gen funnels with tailored collateral — pitch decks, case studies, and landing pages.",
    results: ["200+ Leads", "60 Days", "₹5L+ Revenue"],
  },
  {
    num: "04",
    tag: "AI Automation",
    title: "LLM-Powered Marketing Pipeline",
    problem: "Engineered no-code/low-code automation using Zapier, Make, and GPT integrations to scale content production.",
    results: ["-30% Manual Work", "5+ Clients", "Scalable System"],
  },
];

const achievements = [
  { icon: "🏆", title: "National Drone Competition — 1st Place", desc: "Outperformed 50+ teams nationally. Awarded ₹7,000 cash prize + trophy for precision drone engineering." },
  { icon: "⭐", title: "Google Digital Garage Certified", desc: "Fundamentals of Digital Marketing — certified by Google, demonstrating mastery across core digital channels." },
  { icon: "🚀", title: "M.Tech in Computer Science", desc: "Currently pursuing M.Tech (CSE) at Erode Sengunthar Engineering College — bridging tech and marketing." },
  { icon: "📢", title: "₹12L+ Revenue Impact", desc: "Direct contribution to revenue generation through enterprise sales conversions and performance campaigns." },
  { icon: "🤖", title: "AI Automation Systems", desc: "Built LLM-based marketing pipelines for 5+ clients, reducing manual task time by 30% using no-code tools." },
  { icon: "✍️", title: "Author — Nodikan Nigazhundha Natkal", desc: "Original Tamil/English bilingual content project showcasing brand storytelling and cross-cultural communication." },
];



function useCountUp(target, duration = 2000, trigger = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let start = null;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [trigger, target, duration]);
  return count;
}

function StatCard({ num, label, suffix = "+" }) {
  const ref = useRef(null);
  const [triggered, setTriggered] = useState(false);
  const count = useCountUp(num, 1800, triggered);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setTriggered(true); }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div className="stat-card" ref={ref}>
      <div className="stat-num">{count}{suffix}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

function SkillBar({ name, level, animate }) {
  return (
    <div className="skill-bar-wrap">
      <div className="skill-bar-label"><span>{name}</span><span>{level}%</span></div>
      <div className="skill-bar-bg">
        <div className="skill-bar-fill" style={{ width: animate ? `${level}%` : "0%" }} />
      </div>
    </div>
  );
}

function FadeSection({ children, style }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={`fade-in${visible ? " visible" : ""}`} style={style}>
      {children}
    </div>
  );
}

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [skillAnimate, setSkillAnimate] = useState(false);
  const skillRef = useRef(null);
  const [formState, setFormState] = useState({ name: "", email: "", msg: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const el = document.documentElement;
      setScrollPct((window.scrollY / (el.scrollHeight - el.clientHeight)) * 100);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!skillRef.current) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setSkillAnimate(true); }, { threshold: 0.2 });
    obs.observe(skillRef.current);
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <>
      <style>{STYLES}</style>
      <div className="scroll-progress" style={{ width: `${scrollPct}%` }} />

      {/* Navbar */}
      <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
        <div className="nav-logo">SK.</div>
        <ul className="nav-links">
          {["about", "skills", "experience", "projects", "achievements", "contact"].map(s => (
            <li key={s}><a href={`#${s}`} onClick={e => { e.preventDefault(); scrollTo(s); }}>{s.charAt(0).toUpperCase() + s.slice(1)}</a></li>
          ))}
        </ul>
        <button className="nav-cta" onClick={() => scrollTo("contact")}>Let's Talk</button>
        <button className="hamburger" onClick={() => setMobileOpen(o => !o)}>☰</button>
      </nav>
      <div className={`mobile-menu${mobileOpen ? " open" : ""}`}>
        {["about", "skills", "experience", "projects", "achievements", "contact"].map(s => (
          <a key={s} href={`#${s}`} onClick={e => { e.preventDefault(); scrollTo(s); }}>{s.charAt(0).toUpperCase() + s.slice(1)}</a>
        ))}
      </div>

      {/* Hero */}
      <div className="hero" style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", gap: "60px", alignItems: "center" }}>
        <div className="hero-blob" style={{ width: 600, height: 600, background: "radial-gradient(#00f5d4, transparent 70%)", top: -100, left: -200 }} />
        <div className="hero-blob" style={{ width: 400, height: 400, background: "radial-gradient(#9b5de5, transparent 70%)", bottom: 0, right: 100, animationDelay: "3s" }} />
        <div className="hero-grid" />
        <div style={{ flex: 1, position: "relative", zIndex: 1 }}>
          <div className="hero-badge">Available for Opportunities</div>
          <h1 className="hero-title">
            I Build <span className="accent">Growth Engines</span><br />for Brands 🚀
          </h1>
          <p className="hero-sub">
            Digital Marketing Strategist & SEO Analyst with 1+ year driving data-powered brand growth across startups and corporates. From traffic to conversion — I make numbers move.
          </p>
          <div className="hero-ctas">
            <button className="btn-primary" onClick={() => scrollTo("projects")}>View Projects</button>
            <button className="btn-outline" onClick={() => scrollTo("experience")}>My Experience</button>
            <button className="btn-outline" onClick={() => scrollTo("contact")}>📥 Download Resume</button>
          </div>
          <div className="hero-stats">
            <StatCard num={10} label="Brands Served" />
            <StatCard num={40} label="Avg. Traffic Lift" suffix="%" />
            <StatCard num={12} label="Revenue Impact (₹L)" />
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-avatar">
            <span style={{ filter: "drop-shadow(0 0 30px rgba(0,245,212,0.4))" }}>💼</span>
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 30% 30%, rgba(0,245,212,0.08), transparent 60%)" }} />
          </div>
          <div style={{ position: "absolute", top: -20, right: -20, background: "rgba(0,245,212,0.08)", border: "1px solid rgba(0,245,212,0.2)", borderRadius: 16, padding: "12px 18px", backdropFilter: "blur(10px)" }}>
            <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 700, letterSpacing: 1, textTransform: "uppercase" }}>Top Skill</div>
            <div style={{ fontFamily: "Syne", fontWeight: 700, color: "var(--cyan)", marginTop: 2 }}>SEO Strategy</div>
          </div>
          <div style={{ position: "absolute", bottom: -20, left: -20, background: "rgba(155,93,229,0.1)", border: "1px solid rgba(155,93,229,0.2)", borderRadius: 16, padding: "12px 18px", backdropFilter: "blur(10px)" }}>
            <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 700, letterSpacing: 1, textTransform: "uppercase" }}>Location</div>
            <div style={{ fontFamily: "Syne", fontWeight: 700, color: "var(--purple)", marginTop: 2 }}>India 🇮🇳</div>
          </div>
        </div>
      </div>

      {/* About */}
      <section id="about" style={{ borderTop: "1px solid var(--border)" }}>
        <FadeSection>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "center" }}>
            <div>
              <div className="section-tag">About Me</div>
              <h2 className="section-title">Turning Data Into <span style={{ background: "linear-gradient(135deg, var(--cyan), var(--purple))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Brand Velocity</span></h2>
              <p style={{ color: "var(--muted)", fontSize: 16, lineHeight: 1.8, marginBottom: 20 }}>
                I'm Sandeep Kumar — a Digital Marketing Strategist and SEO Analyst with roots in Computer Science (M.Tech, ongoing) and a track record of engineering growth across startups and mid-size companies in India.
              </p>
              <p style={{ color: "var(--muted)", fontSize: 16, lineHeight: 1.8, marginBottom: 20 }}>
                My journey started at the intersection of technology and communication — building embedded systems, winning national drone competitions, and discovering that <strong style={{ color: "var(--text)" }}>data-driven storytelling</strong> is the most powerful growth lever a brand has.
              </p>
              <p style={{ color: "var(--muted)", fontSize: 16, lineHeight: 1.8, marginBottom: 28 }}>
                Today I lead marketing strategy, SEO campaigns, and AI-powered automation workflows for clients across B2B and B2C segments — with a single mission: <strong style={{ color: "var(--cyan)" }}>make your brand impossible to ignore.</strong>
              </p>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                {["SEO Strategist", "Performance Marketer", "AI Automation", "Brand Builder"].map(tag => (
                  <span key={tag} style={{ background: "rgba(0,245,212,0.07)", border: "1px solid var(--border)", color: "var(--cyan)", padding: "6px 14px", borderRadius: 100, fontSize: 13, fontWeight: 600 }}>{tag}</span>
                ))}
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[
                { label: "Organic Reach Increase", val: "40%", icon: "📈" },
                { label: "Lead Volume Lift", val: "25%", icon: "🎯" },
                { label: "Social Audience Scaled", val: "35%", icon: "👥" },
                { label: "Revenue Contributed", val: "₹12L+", icon: "💰" },
              ].map(item => (
                <div key={item.label} className="glass" style={{ padding: "24px", textAlign: "center" }}>
                  <div style={{ fontSize: 32, marginBottom: 8 }}>{item.icon}</div>
                  <div style={{ fontFamily: "Syne", fontSize: 26, fontWeight: 800, background: "linear-gradient(135deg, var(--cyan), var(--purple))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{item.val}</div>
                  <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 4, lineHeight: 1.4 }}>{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </FadeSection>
      </section>

      {/* Skills */}
      <div style={{ background: "rgba(0,245,212,0.02)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <section id="skills" ref={skillRef}>
          <FadeSection>
            <div className="section-tag">Technical Expertise</div>
            <h2 className="section-title">Skills & <span style={{ background: "linear-gradient(135deg, var(--cyan), var(--purple))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Proficiencies</span></h2>
            <p className="section-sub">A blend of creative strategy and analytical execution — from SEO to AI automation.</p>
          </FadeSection>
          <div className="skills-grid">
            {skillCategories.map((cat, i) => (
              <FadeSection key={cat.title} style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="glass skill-category">
                  <div className="skill-cat-icon">{cat.icon}</div>
                  <div className="skill-cat-title" style={{ color: cat.color }}>{cat.title}</div>
                  {cat.skills.map(s => <SkillBar key={s.name} name={s.name} level={s.level} animate={skillAnimate} />)}
                </div>
              </FadeSection>
            ))}
          </div>
        </section>
      </div>

      {/* Experience */}
      <section id="experience">
        <FadeSection>
          <div className="section-tag">Work History</div>
          <h2 className="section-title">Professional <span style={{ background: "linear-gradient(135deg, var(--cyan), var(--purple))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Journey</span></h2>
          <p className="section-sub">Results-led roles across marketing, growth, and automation — each one moving the needle.</p>
        </FadeSection>
        <div className="timeline">
          {experiences.map((exp, i) => (
            <FadeSection key={i} style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="timeline-item">
                <div className="timeline-dot" />
                <div className="glass tl-card">
                  <div className="tl-header">
                    <span className="tl-role">{exp.role}</span>
                    <span className="tl-company">{exp.company}</span>
                  </div>
                  <div className="tl-meta">
                    <span>📅 {exp.period}</span>
                    <span className="tl-badge">{exp.type}</span>
                  </div>
                  <ul className="tl-bullets">
                    {exp.bullets.map((b, j) => <li key={j}>{b}</li>)}
                  </ul>
                </div>
              </div>
            </FadeSection>
          ))}
        </div>
      </section>

      {/* Projects */}
      <div style={{ background: "rgba(155,93,229,0.03)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <section id="projects">
          <FadeSection>
            <div className="section-tag">Case Studies</div>
            <h2 className="section-title">Featured <span style={{ background: "linear-gradient(135deg, var(--cyan), var(--purple))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Projects</span></h2>
            <p className="section-sub">Problem → Strategy → Results. Real campaigns, real metrics.</p>
          </FadeSection>
          <div className="projects-grid">
            {projects.map((p, i) => (
              <FadeSection key={i} style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="glass project-card">
                  <div className="project-num">{p.num}</div>
                  <div className="project-tag">{p.tag}</div>
                  <div className="project-title">{p.title}</div>
                  <div className="project-problem">{p.problem}</div>
                  <div className="project-results">
                    {p.results.map(r => <span key={r} className="result-pill">{r}</span>)}
                  </div>
                </div>
              </FadeSection>
            ))}
          </div>
        </section>
      </div>

      {/* Achievements */}
      <section id="achievements">
        <FadeSection>
          <div className="section-tag">Wins & Recognition</div>
          <h2 className="section-title">Achievements & <span style={{ background: "linear-gradient(135deg, var(--cyan), var(--gold))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Milestones</span></h2>
          <p className="section-sub">From national competitions to certifications — moments that define the journey.</p>
        </FadeSection>
        <div className="ach-grid">
          {achievements.map((a, i) => (
            <FadeSection key={i} style={{ transitionDelay: `${i * 0.08}s` }}>
              <div className="glass ach-card">
                <div className="ach-icon">{a.icon}</div>
                <div className="ach-title">{a.title}</div>
                <div className="ach-desc">{a.desc}</div>
              </div>
            </FadeSection>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact">
        <FadeSection>
          <div className="section-tag">Get In Touch</div>
          <h2 className="section-title">Let's Build Something <span style={{ background: "linear-gradient(135deg, var(--cyan), var(--purple))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Remarkable</span></h2>
          <p className="section-sub">Open to full-time roles, freelance projects, and strategic collaborations.</p>
        </FadeSection>
        <div className="contact-wrap">
          <div className="contact-info">
            {[
              { icon: "📧", label: "Email", val: "sandeep07cs@gmail.com" },
              { icon: "📍", label: "Location", val: "Cuddalore, Tamil Nadu, India" },
              { icon: "💼", label: "LinkedIn", val: "linkedin.com/in/sandeep-kumar-8876a9366" },
              { icon: "🎓", label: "Education", val: "M.Tech CSE — Erode Sengunthar Engineering College" },
            ].map(item => (
              <div key={item.label} className="contact-item">
                <div className="contact-icon">{item.icon}</div>
                <div>
                  <div className="contact-detail-label">{item.label}</div>
                  <div className="contact-detail-val">{item.val}</div>
                </div>
              </div>
            ))}
            <div style={{ marginTop: 24 }}>
              <button className="btn-primary" style={{ width: "100%", display: "block", textAlign: "center" }}>
                📥 Download Resume (PDF)
              </button>
            </div>
          </div>
          <div className="contact-form">
            {submitted ? (
              <div className="glass" style={{ padding: 40, textAlign: "center" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
                <div style={{ fontFamily: "Syne", fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Message Sent!</div>
                <div style={{ color: "var(--muted)" }}>Thanks for reaching out. I'll respond within 24 hours.</div>
              </div>
            ) : (
              <div className="glass" style={{ padding: 32 }}>
                <h3 style={{ fontFamily: "Syne", fontSize: 20, fontWeight: 700, marginBottom: 24 }}>Send a Message</h3>
                <div className="form-group">
                  <input className="form-input" placeholder="Your Name" value={formState.name} onChange={e => setFormState(s => ({ ...s, name: e.target.value }))} />
                </div>
                <div className="form-group">
                  <input className="form-input" type="email" placeholder="Email Address" value={formState.email} onChange={e => setFormState(s => ({ ...s, email: e.target.value }))} />
                </div>
                <div className="form-group">
                  <textarea className="form-input" placeholder="Tell me about your project or opportunity..." value={formState.msg} onChange={e => setFormState(s => ({ ...s, msg: e.target.value }))} />
                </div>
                <button className="btn-primary" style={{ width: "100%" }} onClick={() => { if (formState.name && formState.email && formState.msg) setSubmitted(true); }}>
                  Send Message →
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div style={{ marginBottom: 12 }}>
          <span className="nav-logo" style={{ fontFamily: "Syne", fontSize: 20, fontWeight: 800, background: "linear-gradient(135deg, #00f5d4, #9b5de5)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Sandeep Kumar</span>
        </div>
        <div>Digital Marketing Strategist · SEO Analyst · Performance Marketer</div>
        <div style={{ marginTop: 10 }}>Cuddalore, Tamil Nadu, India · sandeep07cs@gmail.com</div>
        <div style={{ marginTop: 16 }}>© 2026 Sandeep Kumar. Crafted with <span>♥</span> and a lot of <span>data.</span></div>
      </footer>
    </>
  );
}
