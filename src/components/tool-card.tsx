"use client";

import Link from "next/link";
import type { Tool } from "@/lib/tools";
import { ArrowUpRight } from "lucide-react";

export function ToolCard({ tool }: { tool: Tool }) {
  const Icon = tool.icon;

  return (
    <Link href={`/tools/${tool.slug}`} className="tool-card group">
      <div className="tool-card-top">
        <span className={`tool-icon ${tool.accent}`}>
          <Icon size={21} strokeWidth={1.8} />
        </span>
        <span className={tool.status === "available" ? "status status-live" : "status"}>
          {tool.status === "available" ? "Tersedia" : "Segera hadir"}
        </span>
      </div>
      <div className="tool-card-copy">
        <span className="eyebrow">{tool.category}</span>
        <h3>{tool.name}</h3>
        <p>{tool.description}</p>
      </div>
      <div className="tool-card-footer">
        <span>{tool.status === "available" ? "Buka tools" : "Lihat detail"}</span>
        <ArrowUpRight size={17} className="card-arrow" />
      </div>
    </Link>
  );
}
