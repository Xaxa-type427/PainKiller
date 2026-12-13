export type ToolStatus = "available" | "building";

export type ToolIconName =
  | "BrainCircuit"
  | "Calculator"
  | "CalendarDays"
  | "FileText"
  | "Files"
  | "Sparkles";

export type Tool = {
  slug: string;
  name: string;
  description: string;
  category: string;
  status: ToolStatus;
  icon: ToolIconName;
  accent: string;
  detail: string;
};

export const tools: Tool[] = [
  {
    slug: "ai-tutor",
    name: "AI Tutor",
    description: "Belajar konsep sulit dengan penjelasan yang menyesuaikan tingkat pendidikanmu.",
    category: "AI Learning",
    status: "building",
    icon: "BrainCircuit",
    accent: "violet",
    detail: "Tutor belajar interaktif yang membantu memahami konsep, memberi petunjuk bertahap, dan menyesuaikan penjelasan dengan jenjang pendidikan.",
  },
  {
    slug: "summarizer",
    name: "AI Summarizer",
    description: "Ubah materi panjang menjadi rangkuman yang lebih mudah dipelajari.",
    category: "AI Learning",
    status: "building",
    icon: "FileText",
    accent: "blue",
    detail: "Rangkuman materi dengan struktur, istilah penting, dan poin yang perlu dipahami. Integrasi AI akan diaktifkan setelah gateway dan batas penggunaan siap.",
  },
  {
    slug: "quiz-maker",
    name: "AI Quiz Maker",
    description: "Buat latihan soal dari topik atau materi yang sedang kamu pelajari.",
    category: "AI Learning",
    status: "building",
    icon: "Sparkles",
    accent: "amber",
    detail: "Pembuat latihan soal dengan tingkat kesulitan dan pembahasan. Dirancang untuk latihan dan evaluasi pemahaman, bukan menyalin jawaban ujian.",
  },
  {
    slug: "calculator",
    name: "Academic Calculator",
    description: "Hitung rata-rata, nilai akhir, persentase, dan kebutuhan nilai.",
    category: "Academic Tools",
    status: "available",
    icon: "Calculator",
    accent: "green",
    detail: "Kalkulator akademik sederhana. Perhitungan dilakukan di perangkat dan hasilnya tidak dikirim ke server.",
  },
  {
    slug: "pdf-toolkit",
    name: "PDF Toolkit",
    description: "Kelola dokumen belajar dengan alat PDF yang praktis.",
    category: "Document Tools",
    status: "building",
    icon: "Files",
    accent: "rose",
    detail: "Paket alat dokumen untuk menggabungkan, memisahkan, mengompres, dan mengubah gambar menjadi PDF. Pemrosesan lokal akan diprioritaskan.",
  },
  {
    slug: "planner",
    name: "Student Planner",
    description: "Catat tugas, atur deadline, dan rencanakan waktu belajar.",
    category: "Productivity",
    status: "building",
    icon: "CalendarDays",
    accent: "cyan",
    detail: "Perencana tugas dan belajar. Sinkronisasi akun akan ditambahkan setelah autentikasi tersedia; prototipe awal akan menyimpan data lokal.",
  },
];

export function getTool(slug: string) {
  return tools.find((tool) => tool.slug === slug);
}
