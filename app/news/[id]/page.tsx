"use client";

import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, CalendarDays, User, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

// Data mock (idealnya ini di-fetch dari API/Database)
const newsItems = [
  {
    id: 1,
    title: "Peresmian PLTS Atap Terbesar Di Indonesia",
    category: "news",
    date: "30 Apr 2026",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200",
    excerpt: "Sebagai produsen ubin keramik dan kaca yang telah berpengalaman selama lebih dari 30 tahun, PT Mulia kini membuka fasilitas...",
    source: "MULIA",
    trending: true,
  },
  {
    id: 2,
    title: "Kartini's Day MK 2026: Fun, Fabulous & Fearless Women",
    category: "worklife",
    date: "21 Apr 2026",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200",
    excerpt: "Perayaan hari Kartini tahun ini menghadirkan berbagai acara menarik untuk menginspirasi dan memberdayakan wanita...",
    source: "HR MULIA",
    trending: false,
  },
  {
    id: 3,
    title: "Hemat Energy: Program Efisiensi Listrik 2026",
    category: "sustainability",
    date: "09 Apr 2026",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200",
    excerpt: "Program hemat energi kami telah berhasil mengurangi konsumsi listrik sebesar 20% dalam kuartal pertama tahun ini...",
    source: "OPERATIONS",
    trending: true,
  },
  {
    id: 4,
    title: "Ngobrass \"Timeless Beauty: Menua dengan Kulit yang Sehat\"",
    category: "worklife",
    date: "05 Apr 2026",
    image: "https://mymulia.com/public/upload/work_life/1778561281_ea5371b1aedf69ee2b61.png",
    excerpt: "Hai Srikandi Mulia, Seiring bertambahnya usia, kulit kita mengalami berbagai perubahan alami. Namun, menjadi dewasa bukan berarti kehilangan pancaran kesehatan kulit kita...",
    source: "HR",
    trending: false,
  },
  {
    id: 5,
    title: "[Cyber Security] Waspada: Ancaman Email Palsu Berkedok",
    category: "news",
    date: "05 Apr 2026",
    image: "https://mymulia.com/public/upload/news/1779265180_a61430ff2f369ccc6ea1.png",
    excerpt: "Pernah menerima email bertuliskan \"Google Confidential Mode\"? Hati-hati. Di balik tampilan yang terlihat resmi, bisa jadi itu adalah upaya phishing...",
    source: "Tjian Ming",
    trending: false,
  },
];

export default function FullArticlePage() {
  const params = useParams();
  const router = useRouter();
  
  // Mengambil ID dari URL dan mencari data artikel yang cocok
  const articleId = Number(params.id);
  const article = newsItems.find((item) => item.id === articleId);

  // Jika ID tidak ditemukan di data
  if (!article) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Artikel tidak ditemukan</h2>
        <Button onClick={() => router.back()} className="bg-emerald-600 hover:bg-emerald-700">
          <ArrowLeft className="w-4 h-4 mr-2" /> Kembali
        </Button>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-slate-50 pb-20"
    >
      {/* Navbar / Tombol Back */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6">
        <Button 
          variant="ghost" 
          onClick={() => router.back()}
          className="text-slate-600 hover:text-emerald-600 hover:bg-emerald-50 -ml-4"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Kembali ke Beranda
        </Button>
      </div>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Artikel */}
        <header className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-white bg-emerald-600 rounded-full">
              {article.category}
            </span>
            {article.trending && (
              <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 rounded-full">
                Trending
              </span>
            )}
          </div>
          
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm text-slate-500 border-b border-slate-200 pb-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold">
                {article.source.charAt(0)}
              </div>
              <span className="font-semibold text-slate-700">{article.source}</span>
            </div>
            <div className="flex items-center gap-2">
              <CalendarDays className="w-4 h-4" />
              <span>{article.date}</span>
            </div>
          </div>
        </header>

        {/* Gambar Utama Artikel */}
        <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden mb-10 shadow-md">
          {/* Menggunakan elemen img biasa untuk kemudahan copy-paste URL external. 
              Jika menggunakan next/image, pastikan domain terdaftar di next.config.js */}
          <img 
            src={article.image} 
            alt={article.title}
            className="object-cover w-full h-full"
          />
        </div>

        {/* Isi Konten Artikel */}
        <article className="prose prose-slate prose-lg max-w-none prose-headings:text-emerald-800 prose-a:text-emerald-600">
          <p className="text-xl font-medium text-slate-600 leading-relaxed mb-6">
            {article.excerpt}
          </p>
          
          {/* Dummy text untuk mensimulasikan artikel panjang */}
          <p>
            Perkembangan terbaru ini merupakan langkah strategis perusahaan dalam menghadapi tantangan global dan mendukung keberlanjutan. Dalam beberapa tahun terakhir, komitmen terhadap inovasi telah menjadi fokus utama untuk memastikan kualitas dan efisiensi tetap terjaga dengan standar tertinggi.
          </p>
          <p>
            Menurut perwakilan manajemen, inisiatif ini tidak hanya akan memberikan dampak positif bagi operasional internal, tetapi juga akan memberikan nilai tambah bagi seluruh pemangku kepentingan. "Kami percaya bahwa dengan kolaborasi yang kuat dan visi yang jelas, kita dapat mencapai target yang telah ditetapkan bersama," ungkapnya.
          </p>
          <h3>Langkah Selanjutnya</h3>
          <p>
            Ke depannya, berbagai program lanjutan akan segera diluncurkan untuk memperkuat pondasi yang telah dibangun. Seluruh tim diharapkan dapat berpartisipasi aktif dan memberikan kontribusi terbaiknya demi kesuksesan bersama di masa depan.
          </p>
        </article>

      </main>
    </motion.div>
  );
}