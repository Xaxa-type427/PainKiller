import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  CircleHelp,
  Command,
  GraduationCap,
  LayoutGrid,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { ToolCard } from "@/components/tool-card";
import { tools } from "@/lib/tools";

export default function HomePage() {
  const availableCount = tools.filter((tool) => tool.status === "available").length;

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <Link href="/" className="brand">
          <span className="brand-mark"><GraduationCap size={22} /></span>
          <span>eduverse<span className="brand-dot">.</span></span>
        </Link>

        <div className="sidebar-label">WORKSPACE</div>
        <nav className="side-nav" aria-label="Navigasi utama">
          <Link href="/" className="nav-link active"><LayoutGrid size={18} /> Overview</Link>
          <a href="#tools" className="nav-link"><Command size={18} /> Explore tools</a>
          <a href="#learning" className="nav-link"><BookOpen size={18} /> AI learning</a>
        </nav>

        <div className="sidebar-spacer" />
        <div className="sidebar-card">
          <div className="sidebar-card-icon"><Sparkles size={17} /></div>
          <strong>Belajar lebih terarah.</strong>
          <p>Tools sederhana untuk membantu proses belajar, satu langkah setiap hari.</p>
          <a href="#tools">Jelajahi tools <ArrowRight size={14} /></a>
        </div>
        <div className="sidebar-footer">
          <span className="online-dot" /> Platform preview
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="breadcrumb">Workspace <ChevronRight size={14} /> Overview</div>
          <div className="topbar-actions">
            <span className="preview-pill">EARLY PREVIEW</span>
            <button className="icon-button" aria-label="Bantuan" type="button"><CircleHelp size={18} /></button>
            <div className="avatar">E</div>
          </div>
        </header>

        <div className="content-wrap">
          <section className="hero">
            <div className="hero-copy">
              <span className="hero-kicker"><span className="sparkle-dot" /> YOUR LEARNING SPACE</span>
              <h1>Semua yang kamu butuhkan untuk <em>terus berkembang.</em></h1>
              <p>Temukan tools belajar, produktivitas, dan akademik yang dirancang untuk membuat proses belajar lebih mudah.</p>
              <a className="button button-primary" href="#tools">Jelajahi tools <ArrowRight size={16} /></a>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="hero-glow" />
              <div className="hero-symbol"><GraduationCap size={58} strokeWidth={1.15} /></div>
              <div className="float-chip chip-top"><Sparkles size={14} /> Learn smarter</div>
              <div className="float-chip chip-bottom"><BookOpen size={14} /> Keep growing</div>
            </div>
          </section>

          <section className="quick-stats" aria-label="Ringkasan platform">
            <div className="stat-item"><span className="stat-icon"><LayoutGrid size={17} /></span><div><strong>{tools.length}</strong><span>Tools direncanakan</span></div></div>
            <div className="stat-item"><span className="stat-icon violet-stat"><Sparkles size={17} /></span><div><strong>AI-first</strong><span>Learning experience</span></div></div>
            <div className="stat-item"><span className="stat-icon green-stat"><ShieldCheck size={17} /></span><div><strong>Free-first</strong><span>Tools dasar mudah diakses</span></div></div>
          </section>

          <section className="section-block" id="tools">
            <div className="section-heading">
              <div><span className="eyebrow">DISCOVER</span><h2>Tools untuk setiap kebutuhan</h2><p>Mulai dari satu alat kecil. Kembangkan cara belajarmu.</p></div>
              <span className="section-count">{availableCount} aktif · {tools.length - availableCount} dalam pengembangan</span>
            </div>
            <div className="tool-grid">
              {tools.map((tool) => <ToolCard key={tool.slug} tool={tool} />)}
            </div>
          </section>

          <section className="feature-banner" id="learning">
            <div className="feature-icon"><Sparkles size={22} /></div>
            <div className="feature-copy"><span className="eyebrow">COMING INTO FOCUS</span><h2>Belajar bukan sekadar mencari jawaban.</h2><p>EDUVERSE AI dirancang untuk membantu memahami materi, berlatih, dan membangun kemampuan berpikir mandiri.</p></div>
            <span className="feature-tag">AI LEARNING</span>
          </section>

          <footer className="page-footer">
            <span>© 2026 EDUVERSE. Dibuat untuk proses belajar yang lebih baik.</span>
            <span><Search size={13} /> Built for curious minds</span>
          </footer>
        </div>
      </section>
    </main>
  );
}
