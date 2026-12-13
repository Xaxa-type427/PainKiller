import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { AcademicCalculator } from "@/components/academic-calculator";
import { getTool, tools } from "@/lib/tools";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTool(slug);
  return { title: tool?.name ?? "Tool tidak ditemukan" };
}

export default async function ToolPage({ params }: Props) {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) notFound();

  const Icon = tool.icon;
  const isCalculator = tool.slug === "calculator";

  return (
    <main className="tool-page">
      <header className="tool-page-top">
        <Link href="/" className="back-link"><ArrowLeft size={16} /> Kembali ke EDUVERSE</Link>
        <span className="preview-pill">EARLY PREVIEW</span>
      </header>

      <div className="tool-page-content">
        <div className="tool-page-intro">
          <span className={`tool-icon large ${tool.accent}`}><Icon size={26} /></span>
          <span className="eyebrow">{tool.category}</span>
          <h1>{tool.name}</h1>
          <p>{tool.detail}</p>
          <span className={tool.status === "available" ? "status status-live" : "status"}>
            {tool.status === "available" ? "Tersedia untuk dicoba" : "Dalam pengembangan"}
          </span>
        </div>

        {isCalculator ? (
          <AcademicCalculator />
        ) : (
          <section className="workspace-panel coming-panel">
            <div className="coming-mark"><Icon size={25} /></div>
            <span className="eyebrow">SEDANG DISIAPKAN</span>
            <h2>Tool ini sedang dibangun.</h2>
            <p>Kami sedang menyiapkan fungsi inti, pengujian, dan perlindungan data sebelum fitur ini dibuka untuk pengguna.</p>
            <Link href="/" className="button button-primary">Lihat tools lainnya <ArrowUpRight size={16} /></Link>
          </section>
        )}

        <p className="privacy-footnote">EDUVERSE masih dalam tahap awal. Jangan unggah dokumen pribadi atau informasi sensitif ke fitur yang belum dirilis.</p>
      </div>
    </main>
  );
}
