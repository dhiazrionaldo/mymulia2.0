'use client';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Search, Bell, Heart, Share2, Eye, MessageCircle, Send, LogOut, Scale, Newspaper, Leaf, GalleryHorizontal, Users, ShieldCheck, Globe, Book, BookOpen, UtensilsCrossedIcon } from 'lucide-react';
import Image from 'next/image';
import logo from '@/public/mulia.png';
import { Button } from '@/components/ui/button';
import { Sidebar } from '@/components/dashboard/sidebar';
import { Header } from '@/components/dashboard/header';
import Link from 'next/link';
import { CanteenMenu } from "@/components/dashboard/sections/canteen-menu";

export default function MuliaPortal() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeView, setActiveView] = useState('home');
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{ type: 'user' | 'ai'; text: string }>>([
    { type: 'ai', text: 'Halo! Ada yang bisa saya bantu? Tanyakan tentang berita, SOP, atau informasi perusahaan.' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [categoryOpen, setCategoryOpen] = useState(true);

  const newsItems = [
    {
      id: 1,
      title: 'Peresmian PLTS Atap Terbesar Di Indonesia',
      category: 'news',
      date: '30 Apr 2026',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
      excerpt: 'Sebagai produsen ubin keramik dan kaca yang telah berpengalaman selama lebih dari 30 tahun, PT Mulia kini membuka fasilitas...',
      source: 'MULIA',
      trending: true,
    },
    {
      id: 2,
      title: "Kartini's Day MK 2026: Fun, Fabulous & Fearless Women",
      category: 'worklife',
      date: '21 Apr 2026',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
      excerpt: 'Perayaan hari Kartini tahun ini menghadirkan berbagai acara menarik untuk menginspirasi dan memberdayakan wanita...',
      source: 'HR MULIA',
      trending: false,
    },
    {
      id: 3,
      title: 'Hemat Energy: Program Efisiensi Listrik 2026',
      category: 'sustainability',
      date: '09 Apr 2026',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
      excerpt: 'Program hemat energi kami telah berhasil mengurangi konsumsi listrik sebesar 20% dalam kuartal pertama tahun ini...',
      source: 'OPERATIONS',
      trending: true,
    },
    {
      id: 4,
      title: 'Ngobrass "Timeless Beauty: Menua dengan Kulit yang Sehat"',
      category: 'worklife',
      date: '05 Apr 2026',
      image: 'https://mymulia.com/public/upload/work_life/1778561281_ea5371b1aedf69ee2b61.png',
      excerpt: `Hai Srikandi Mulia, Seiring bertambahnya usia, kulit kita mengalami berbagai perubahan alami. Namun, menjadi dewasa bukan berarti kehilangan pancaran kesehatan kulit kita. Pertanyaannya, sudahkah kita memberikan perawatan yang tepat sesuai dengan kebutuhan kulit saat ini? Kami mengundang Srikandi Mulia untuk hadir dalam Ngobrass di bulan Mei yang bertema, "Timeless Beauty: Menua dengan Kulit yang Sehat". ....`,
      source: 'HR',
      trending: false,
    },
    {
      id: 5,
      title: '[Cyber Security] Waspada: Ancaman Email Palsu Berkedok',
      category: 'news',
      date: '05 Apr 2026',
      image: 'https://mymulia.com/public/upload/news/1779265180_a61430ff2f369ccc6ea1.png',
      excerpt: `Pernah menerima email bertuliskan "Google Confidential Mode"? Hati-hati. Di balik tampilan yang terlihat resmi, bisa jadi itu adalah upaya phishing untuk mencuri akses akun dan informasi penting perusahaan. Kenali ciri-cirinya sebelum Anda mengklik.`,
      source: 'Tjian Ming',
      trending: false,
    },
  ];

  const peraturanItems = [
    {
      id: 1,
      title: 'EGM',
      category: 'EGM',
      image: 'https://img.magnific.com/free-photo/empty-business-workplace-equipped-with-modern-tech-tools-serve-enterprise_482257-118685.jpg?semt=ais_hybrid&w=740&q=80',
      excerpt: `- Kebijakan\n- Pedoman`,
      source: 'EGM',
      trending: false,
    },
    {
      id: 2,
      title: "HUMAN RESOURCE DEVELOPMENT",
      category: 'HR',
      image: 'https://plus.unsplash.com/premium_photo-1733328013343-e5ee77acaf05?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aHVtYW4lMjByZXNvdXJjZXN8ZW58MHx8MHx8fDA%3D',
      excerpt: `- Kebijakan\n- Pedoman`,
      source: 'Human Resource Development',
      trending: false,
    },
    {
      id: 3,
      title: 'IR & GA',
      category: 'IRGA',
      image: 'https://www.shutterstock.com/image-photo/businessmen-using-digital-tablet-marketing-600nw-2583534585.jpg',
      excerpt: `- Kebijakan\n- Pedoman`,
      source: 'Industrial Relation & General Affair',
      trending: true,
    },
    {
      id: 4,
      title: 'IT',
      category: 'IT',
      image: 'https://c4.wallpaperflare.com/wallpaper/632/34/549/technology-monitor-alpha-coders-binary-wallpaper-preview.jpg',
      excerpt: `- Kebijakan\n- Pedoman`,
      source: 'Information & Technology',
      trending: false,
    },
  ];

  const categories = [
    { id: 'all', label: 'Semua Berita', icon: <GalleryHorizontal size={16} /> },
    { id: 'worklife', label: 'Work-Life Balance', icon: <Scale size={16} /> },
    { id: 'sustainability', label: 'Sustainability', icon: <Leaf size={16} /> },
    { id: 'news', label: 'Berita', icon: <Newspaper size={16} /> },
    { id: 'hr', label: 'HR & Talent', icon: <Users size={16} /> },
  ];

  const navigationItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'archive', label: 'Company News Archive', icon: '📚' },
  ];

  const navigationAppItems = [
    { id: 'sop', label: 'Peraturan Perusahaan', icon: <ShieldCheck size={16} /> },
    { id: 'application', label: 'Applications', icon: <BookOpen size={16} /> },
    { id: 'user_manual', label: 'User Manual', icon: <Book size={16} /> },
    { id: 'portal', label: 'Portal', icon: <Globe size={16} /> },
  ];

  const trendingNews = [
    { id: 1, title: 'Peresmian PLTS Atap Terbesar', source: 'MULIA', views: '2.4K', category: 'sustainability' },
    { id: 2, title: 'Standar Keselamatan Kerja Terbaru', source: 'HSE', views: '1.8K', category: 'safety' },
    { id: 3, title: 'Program Efisiensi Listrik 2026', source: 'OPERATIONS', views: '1.2K', category: 'sustainability' },
  ];

  const filteredNews = activeCategory === 'all'
    ? newsItems
    : newsItems.filter(item => item.category.toLowerCase() === activeCategory);

  const featured = filteredNews[0] ?? newsItems[0];

  const handleSendMessage = () => {
    if (chatInput.trim()) {
      setChatMessages([...chatMessages, { type: 'user', text: chatInput }]);
      setChatInput('');
      setTimeout(() => {
        setChatMessages(prev => [...prev, {
          type: 'ai',
          text: 'Terima kasih atas pertanyaannya. Saya sedang memproses informasi terkait topik tersebut dari database perusahaan.'
        }]);
      }, 600);
    }
  };

  // Reusable archive card
  const ArchiveCard = ({ article, idx }: { article: typeof newsItems[0], idx: number }) => (
    <motion.div
      key={article.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.1 }}
      className="bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow hover:shadow-lg transition-all group cursor-pointer"
    >
      <div className="relative h-36 sm:h-44 lg:h-56 bg-gradient-to-br from-slate-200 to-slate-300 overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
        />
        <div className="absolute top-3 left-3">
          <span className="inline-block bg-emerald-600 text-white px-2 py-0.5 sm:px-3 sm:py-1 rounded-lg text-[10px] sm:text-xs font-semibold shadow-lg">
            {article.category}
          </span>
        </div>
      </div>
      <div className="p-3 sm:p-4 lg:p-6">
        <h3 className="text-sm sm:text-base lg:text-lg font-bold text-slate-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">
          {article.title}
        </h3>
        <p className="text-slate-600 text-xs sm:text-sm mb-3 line-clamp-2">{article.excerpt}</p>
        <div className="flex items-center justify-between pt-3 border-t border-slate-200">
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 font-bold text-[10px]">{article.source.charAt(0)}</div>
            <span className="text-[10px] sm:text-xs font-semibold text-slate-600">{article.source}</span>
          </div>
          {'date' in article && <span className="text-[10px] sm:text-xs text-slate-500">{(article as any).date}</span>}
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* LEFT SIDEBAR */}
      <Sidebar
        sidebarOpen={sidebarOpen}
        activeView={activeView}
        setActiveView={setActiveView}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        categoryOpen={categoryOpen}
        setCategoryOpen={setCategoryOpen}
        categories={categories}
        navigationItems={navigationItems}
        navigationAppItems={navigationAppItems}
      />

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col overflow-hidden relative min-w-0">
        {/* Background */}
        <div
          style={{
            backgroundImage: "url('https://static.vecteezy.com/system/resources/thumbnails/033/081/514/small/free-green-geometric-abstract-background-free-vector.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.26,
            backgroundAttachment: 'fixed',
          }}
          className="absolute inset-0 pointer-events-none z-0"
        />

        {/* HEADER */}
        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        {/* CONTENT AREA */}
        <main className="flex-1 overflow-auto relative z-10">

          {/* HOME VIEW */}
          {activeView === 'home' && (
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-6 lg:gap-8 p-3 sm:p-5 lg:p-8">

              {/* LEFT COLUMN - VALUES & WHISTLE BLOWER */}
              <div className="lg:col-span-1 grid grid-cols-2 lg:grid-cols-1 gap-4 h-fit">
                {/* MULIA VALUES */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="flex flex-col bg-white rounded-xl lg:rounded-2xl shadow-lg p-3 sm:p-4 lg:p-6 h-fit col-span-2 sm:col-span-1"
                >
                  <div className="flex items-center gap-2 sm:gap-4 mb-3 sm:mb-6">
                    {/* Pastikan variabel 'logo' sudah diimport dengan benar */}
                    <Image src={logo} alt="MULIA Logo" width={36} height={36} className="flex-shrink-0" />
                    <h3 className="text-sm sm:text-base lg:text-xl font-bold text-slate-900">MULIA VALUES</h3>
                  </div>
                  
                  <div className="space-y-2 sm:space-y-4">
                    {[
                      { letter: 'M', label: 'MOTIVATION', color: 'bg-orange-500', textColor: 'text-orange-400', desc: <><strong>Berpikir positif</strong> dan <strong>bersemangat</strong> dalam mewujudkan cita-cita</>, perilaku_kunci: ['Bertindak tuntas dalam meraih target', 'Berpikir/bertindak positif', 'Berinisiatif untuk kemajuan'] },
                      { letter: 'U', label: 'UNITY', color: 'bg-yellow-500', textColor: 'text-yellow-400', desc: <><strong>Bekerja sama, menghargai satu sama lain,</strong> dan <strong>berkontribusi</strong> untuk mewujudkan tujuan</>, perilaku_kunci: ['Berpikir terbuka', 'Menghargai perbedaan', 'Mendukung kesetaraan'] },
                      { letter: 'L', label: 'LEADERSHIP', color: 'bg-green-500', textColor: 'text-green-400', desc: <><strong>Mengarahkan tim</strong> serta menjadi <strong>teladan</strong> untuk mencapai kinerja terbaik</>, perilaku_kunci: ['Menginspirasi keteladanan', 'Memberikan arahan dan bimbingan', 'Mendorong perubahan positif'] },
                      { letter: 'I', label: 'INTEGRITY', color: 'bg-slate-500', textColor: 'text-slate-400', desc: <>Berperilaku <strong>jujur,</strong> <strong>berkomitmen</strong> serta <strong>dapat dipercaya</strong></>, perilaku_kunci: ['Beretika dan berakhlak', 'Menjunjung tinggi kebenaran', 'Menjalankan yang dikatakan'] },
                      // Catatan: Deskripsi A sebelumnya sama dengan I. Saya biarkan sesuai kode Anda.
                      { letter: 'A', label: 'ACCOUNTABILITY', color: 'bg-blue-500', textColor: 'text-blue-400', desc: <>Berperilaku <strong>jujur,</strong> <strong>berkomitmen</strong> serta <strong>dapat dipercaya</strong></>, perilaku_kunci: ['Bertanggung jawab atas pencapaian', 'Bekerja cerdas untuk mencari solusi', 'Berprestasi untuk tujuan perusahaan'] },
                    ].map((v) => (
                      <Dialog key={v.letter}>
                        {/* asChild digunakan karena kita me-render <div> sebagai tombol trigger, bukan <button> */}
                        <DialogTrigger asChild>
                          {/* Tambahkan text-left agar text tidak ke tengah bawaan default button/trigger */}
                          <div className="pb-2 sm:pb-4 border-b border-slate-200 last:border-0 hover:bg-slate-50 p-2 rounded-lg transition-colors cursor-pointer text-left w-full">
                            <div className="flex flex-row items-center gap-2 mb-1">
                              <div className={`w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-lg ${v.color} text-white text-base sm:text-xl font-bold shadow-sm flex-shrink-0`}>
                                {v.letter}
                              </div>
                              <h4 className={`text-xs sm:text-sm font-bold ${v.textColor}`}>{v.label}</h4>
                            </div>
                            <p className="text-[10px] sm:text-xs text-slate-500">{v.desc}</p>
                          </div>
                        </DialogTrigger>

                        <DialogContent className="sm:max-w-[425px]">
                          <DialogHeader>
                            <div className="flex items-center gap-3 mb-2 mt-2">
                              <div className={`w-12 h-12 flex items-center justify-center rounded-xl ${v.color} text-white text-2xl font-bold shadow-md`}>
                                {v.letter}
                              </div>
                              <DialogTitle className={`text-xl sm:text-2xl font-bold ${v.textColor}`}>
                                <div className="grid grid-row-2">
                                  <span>{v.label}</span>
                                  <span>Perilaku Kunci</span>
                                </div>
                              </DialogTitle>
                            </div>
                            <DialogDescription className="text-sm sm:text-base text-slate-600 mt-4 leading-relaxed text-left">
                             
                              {v.perilaku_kunci.map((perilaku, idx) => (
                                <div key={idx} className="flex items-start gap-2 mt-4">
                                  <span className={`w-6 h-6 flex-shrink-0 rounded-full ${v.color} text-white flex items-center justify-center text-xs font-bold`}>{idx + 1}</span>
                                  <p className="text-sm text-slate-700">{perilaku}</p>
                                </div>
                              ))}
                              {/* Anda bisa menambahkan detail tambahan atau paragraf penjelasan yang lebih panjang untuk Pop-up di sini */}
                            </DialogDescription>
                          </DialogHeader>
                        </DialogContent>
                      </Dialog>
                    ))}
                  </div>
                </motion.div>
                {/* <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="flex flex-col bg-white rounded-xl lg:rounded-2xl shadow-lg p-3 sm:p-4 lg:p-6 h-fit col-span-2 sm:col-span-1"
                >
                  <div className="flex items-center gap-2 sm:gap-4 mb-3 sm:mb-6">
                    <Image src={logo} alt="MULIA Logo" width={36} height={36} className="flex-shrink-0" />
                    <h3 className="text-sm sm:text-base lg:text-xl font-bold text-slate-900">MULIA VALUES</h3>
                  </div>
                  <div className="space-y-2 sm:space-y-4">
                    {[
                      { letter: 'M', label: 'MOTIVATION', color: 'bg-orange-500', textColor: 'text-orange-400', desc: <><strong>Berpikir positif</strong> dan <strong>bersemangat</strong> dalam mewujudkan cita-cita</> },
                      { letter: 'U', label: 'UNITY', color: 'bg-yellow-500', textColor: 'text-yellow-400', desc: <><strong>Bekerja sama, menghargai satu sama lain,</strong> dan <strong>berkontribusi</strong> untuk mewujudkan tujuan</> },
                      { letter: 'L', label: 'LEADERSHIP', color: 'bg-green-500', textColor: 'text-green-400', desc: <><strong>Mengarahkan tim</strong> serta menjadi <strong>teladan</strong> untuk mencapai kinerja terbaik</> },
                      { letter: 'I', label: 'INTEGRITY', color: 'bg-slate-500', textColor: 'text-slate-400', desc: <>Berperilaku <strong>jujur,</strong> <strong>berkomitmen</strong> serta <strong>dapat dipercaya</strong></> },
                      { letter: 'A', label: 'ACCOUNTABILITY', color: 'bg-blue-500', textColor: 'text-blue-400', desc: <>Berperilaku <strong>jujur,</strong> <strong>berkomitmen</strong> serta <strong>dapat dipercaya</strong></> },
                    ].map((v) => (
                      <div key={v.letter} className="pb-2 sm:pb-4 border-b border-slate-200 last:border-0 hover:bg-slate-50 p-2 rounded-lg transition-colors cursor-pointer">
                        <div className="flex flex-row items-center gap-2 mb-1">
                          <div className={`w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-lg ${v.color} text-white text-base sm:text-xl font-bold shadow-sm flex-shrink-0`}>
                            {v.letter}
                          </div>
                          <h4 className={`text-xs sm:text-sm font-bold ${v.textColor}`}>{v.label}</h4>
                        </div>
                        <p className="text-[10px] sm:text-xs text-slate-500">{v.desc}</p>
                      </div>
                    ))}
                  </div>
                </motion.div> */}

                {/* WHISTLE BLOWER */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="flex flex-col bg-white rounded-xl lg:rounded-2xl shadow-lg p-3 sm:p-4 lg:p-6 col-span-2 sm:col-span-1"
                >
                  <div className="flex items-center gap-2 sm:gap-4 mb-3 sm:mb-6">
                    <Image src={logo} alt="MULIA Logo" width={36} height={36} className="flex-shrink-0" />
                    <h3 className="text-sm sm:text-base lg:text-xl font-bold text-slate-900">Whistle Blower</h3>
                  </div>
                  <div className="relative w-full h-32 sm:h-40">
                    <Image
                      src='https://mymulia.com/public/upload/news/1740021819_3e8e393a889949f56216.jpg'
                      alt='Whistle'
                      fill
                      className="object-cover rounded-xl"
                    />
                  </div>
                </motion.div>
              </div>

              {/* CENTER: FEATURED & ARTICLES */}
              <div className="lg:col-span-3 space-y-4 sm:space-y-6 lg:space-y-8">
                {/* FEATURED ARTICLE */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
                >
                  <div className="relative h-48 sm:h-64 lg:h-96 overflow-hidden bg-gradient-to-br from-slate-200 to-slate-300">
                    <img
                      src={featured.image}
                      alt={featured.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex flex-col justify-end p-4 sm:p-6 lg:p-8">
                      <span className="inline-block w-fit bg-emerald-600 text-white px-2 py-1 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold mb-2 sm:mb-4 shadow-lg">
                        {featured.category}
                      </span>
                      <h2 className="text-lg sm:text-2xl lg:text-4xl font-bold text-white mb-2 sm:mb-4 leading-tight">{featured.title}</h2>
                      <div className="flex items-center gap-2 sm:gap-4">
                        <div className="w-8 h-8 sm:w-12 sm:h-12 bg-white/25 backdrop-blur rounded-full flex items-center justify-center text-white font-bold shadow-lg text-sm">M</div>
                        <div className="text-white">
                          <p className="font-semibold text-xs sm:text-sm">{featured.source}</p>
                          <p className="text-white/80 text-[10px] sm:text-xs">{featured.date}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 sm:p-6 lg:p-8">
                      <p className="text-slate-600 text-xs sm:text-sm lg:text-base leading-relaxed mb-4 sm:mb-6 line-clamp-3">
                        {featured.excerpt}
                      </p>
                      
                      {/* Bungkus dengan komponen Link dan arahkan ke id artikel */}
                      <Link href={`/news/${featured.id}`}>
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 sm:px-8 py-2 sm:py-3 rounded-xl transition-colors inline-block shadow-md hover:shadow-lg text-xs sm:text-sm cursor-pointer"
                        >
                          Read Full Article &rarr;
                        </motion.div>
                      </Link>
                    </div>
                </motion.div>

                {/* ARTICLES GRID */}
                <div className="space-y-3 sm:space-y-4">
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-slate-900">Recent Articles</h3>
                  
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ staggerChildren: 0.1 }}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 lg:gap-6"
                    >
                      {filteredNews.slice(1).map((article, idx) => (
                        <Link href={`/news/${article.id}`}>
                        <motion.div
                          key={article.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow hover:shadow-lg transition-all group cursor-pointer"
                        >
                          <div className="relative h-36 sm:h-48 bg-gradient-to-br from-slate-200 to-slate-300 overflow-hidden">
                            <img
                              src={article.image}
                              alt={article.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                            />
                          </div>
                          <div className="p-3 sm:p-4 lg:p-6">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-[10px] sm:text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 sm:px-3 sm:py-1 rounded-lg">
                                {article.category}
                              </span>
                              <span className="text-[10px] sm:text-xs text-slate-500">{article.date}</span>
                            </div>
                            <h3 className="text-sm sm:text-base lg:text-lg font-bold text-slate-900 mb-2 line-clamp-2">{article.title}</h3>
                            <p className="text-slate-600 text-[10px] sm:text-sm mb-3 line-clamp-2">{article.excerpt}</p>
                            <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                              <p className="text-[10px] sm:text-xs font-semibold text-slate-500">{article.source}</p>
                              <div className="flex gap-2 sm:gap-3">
                                <button className="text-slate-400 hover:text-slate-600 transition-colors"><Heart size={15} /></button>
                                <button className="text-slate-400 hover:text-slate-600 transition-colors"><Share2 size={15} /></button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                        </Link>
                      ))}
                    </motion.div>
                </div>
              </div>

              {/* RIGHT SIDEBAR */}
              <aside className="lg:col-span-1 space-y-4 sm:space-y-6 lg:sticky lg:top-6 h-fit grid grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-0 lg:space-y-4">
                {/* MULIA AI EDUCATION CENTER */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    scale: [1, 1.04, 1, 1.06, 1, 1],
                  }}
                  transition={{
                    opacity: { duration: 0.5, delay: 0.1 },
                    x:       { duration: 0.5, delay: 0.1 },
                    scale: {
                      duration: 0.6,
                      delay: 1,
                      repeat: Infinity,
                      repeatDelay: 2.5,
                      ease: "easeInOut",
                      times: [0, 0.2, 0.35, 0.55, 0.7, 1],
                    },
                  }}
                  whileHover={{ rotate: 0, scale: 1.03 }}
                  className="card-pulse relative rounded-xl lg:rounded-2xl shadow-lg p-4 lg:p-6 overflow-hidden cursor-pointer group col-span-2 sm:col-span-1"
                  style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #064e3b 100%)' }}
                >
                  <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full opacity-20 blur-2xl" style={{ background: 'radial-gradient(circle, #34d399, transparent)' }} />
                  <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-full opacity-15 blur-2xl" style={{ background: 'radial-gradient(circle, #60a5fa, transparent)' }} />
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full border border-emerald-400/40 text-emerald-300" style={{ background: 'rgba(52,211,153,0.1)' }}>
                      ✦ POWERED BY AI
                    </span>
                  </div>
                  <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center mb-3" style={{ background: 'rgba(52,211,153,0.15)', border: '1px solid rgba(52,211,153,0.3)' }}>
                    <span className="text-xl sm:text-2xl">🎓</span>
                  </div>
                  <h3 className="text-white font-bold text-sm sm:text-base lg:text-lg leading-tight mb-1.5">
                    MULIA AI<br /><span className="text-emerald-300">Education Center</span>
                  </h3>
                  <p className="text-slate-400 text-[10px] sm:text-xs mb-4 leading-relaxed">
                    Akses materi pembelajaran dan informasi terkait AI.
                  </p>
                  <Button className="w-full py-2 rounded-xl text-xs sm:text-sm font-semibold text-white transition-all group-hover:scale-105"
                    style={{ background: 'linear-gradient(90deg, #10b981, #059669)', boxShadow: '0 0 16px rgba(16,185,129,0.4)' }}>
                    <Link href="https://webai-opal.vercel.app/" 
                          target="_blank" 
                          rel="noopener noreferrer"
                      >Mulai Belajar →</Link>
                  </Button>
                  <div className="absolute inset-0 rounded-xl lg:rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                    style={{ boxShadow: 'inset 0 0 0 1px rgba(52,211,153,0.4)' }} />
                </motion.div>

                {/* QUICK STATS */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl lg:rounded-2xl shadow-lg p-4 lg:p-6 text-white"
                >
                  <h3 className="text-sm sm:text-base lg:text-lg font-bold mb-3 sm:mb-6">Menu Kantin</h3>
                  <div className="space-y-3">
                    <CanteenMenu />
                  </div>
                </motion.div>

                {/* TRENDING */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="bg-white rounded-xl lg:rounded-2xl shadow-lg p-4 lg:p-6"
                  >
                    <h3 className="text-sm sm:text-base lg:text-xl font-bold text-slate-900 mb-3 sm:mb-4">Trending Now</h3>
                    <div className="space-y-3">
                      {trendingNews.map((item, idx) => (
                      <Link href={`/news/${item.id}`}>
                        <div key={item.id} className="pb-3 border-b border-slate-200 last:border-0 hover:bg-slate-50 p-2 rounded-lg transition-colors cursor-pointer">
                          <p className="text-[10px] sm:text-xs font-semibold text-emerald-600 mb-1">#{idx + 1} Trending</p>
                          <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-1 line-clamp-2">{item.title}</h4>
                          <div className="flex items-center justify-between text-[10px] sm:text-xs text-slate-500">
                            <span>{item.source}</span>
                            <span className="flex items-center gap-0.5"><Eye size={11} /> {item.views}</span>
                          </div>
                        </div>
                      </Link>
                      ))}
                    </div>
                  </motion.div>

                {/* FEATURED SOURCES */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="bg-white rounded-xl lg:rounded-2xl shadow-lg p-4 lg:p-6"
                >
                  <h3 className="text-sm sm:text-base lg:text-lg font-bold text-slate-900 mb-3 sm:mb-4">Featured Sources</h3>
                  <div className="space-y-2">
                    {['MULIA Corporate', 'HR Department', 'Operations', 'HSE', 'Sustainability'].map((source) => (
                      <button key={source} className="w-full flex items-center gap-2 p-2 sm:p-3 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors text-left">
                        <div className="w-7 h-7 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 font-bold text-[10px] flex-shrink-0">
                          {source.charAt(0)}
                        </div>
                        <span className="text-xs sm:text-sm font-medium text-slate-900 truncate">{source}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              </aside>
            </div>
          )}

          {/* ARCHIVE VIEW */}
          {activeView === 'archive' && (
            <div className="p-3 sm:p-5 lg:p-8">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <h2 className="text-xl sm:text-2xl lg:text-4xl font-bold text-slate-900 mb-1">Company News Archive</h2>
                <p className="text-slate-500 text-xs sm:text-sm mb-5 sm:mb-8">Jelajahi semua berita perusahaan dari berbagai kategori</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                  {newsItems.map((article, idx) => <ArchiveCard key={article.id} article={article} idx={idx} />)}
                </div>
              </motion.div>
            </div>
          )}

          {/* SOP VIEW */}
          {activeView === 'sop' && (
            <div className="p-3 sm:p-5 lg:p-8">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <h2 className="text-xl sm:text-2xl lg:text-4xl font-bold text-slate-900 mb-1">Peraturan Perusahaan</h2>
                <p className="text-slate-500 text-xs sm:text-sm mb-5 sm:mb-8">Jelajahi semua peraturan perusahaan dari berbagai kategori</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
                  {peraturanItems.map((article, idx) => <ArchiveCard key={article.id} article={article as any} idx={idx} />)}
                </div>
              </motion.div>
            </div>
          )}

          {/* APPLICATION VIEW */}
          {activeView === 'application' && (
            <div className="p-3 sm:p-5 lg:p-8">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <h2 className="text-xl sm:text-2xl lg:text-4xl font-bold text-slate-900 mb-1">Applications</h2>
                <p className="text-slate-500 text-xs sm:text-sm mb-5 sm:mb-8">Jelajahi semua berita perusahaan dari berbagai kategori</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                  {newsItems.map((article, idx) => <ArchiveCard key={article.id} article={article} idx={idx} />)}
                </div>
              </motion.div>
            </div>
          )}

          {/* USER MANUAL VIEW */}
          {activeView === 'user_manual' && (
            <div className="p-3 sm:p-5 lg:p-8">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <h2 className="text-xl sm:text-2xl lg:text-4xl font-bold text-slate-900 mb-1">User Manual</h2>
                <p className="text-slate-500 text-xs sm:text-sm mb-5 sm:mb-8">Jelajahi semua berita perusahaan dari berbagai kategori</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                  {newsItems.map((article, idx) => <ArchiveCard key={article.id} article={article} idx={idx} />)}
                </div>
              </motion.div>
            </div>
          )}

          {/* PORTAL VIEW */}
          {activeView === 'portal' && (
            <div className="p-3 sm:p-5 lg:p-8">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <h2 className="text-xl sm:text-2xl lg:text-4xl font-bold text-slate-900 mb-1">Company Portal</h2>
                <p className="text-slate-500 text-xs sm:text-sm mb-5 sm:mb-8">Jelajahi semua berita perusahaan dari berbagai kategori</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                  {newsItems.map((article, idx) => <ArchiveCard key={article.id} article={article} idx={idx} />)}
                </div>
              </motion.div>
            </div>
          )}
        </main>
      </div>

      {/* FLOATING AI CHAT BUTTON */}
      {/* <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setChatOpen(!chatOpen)}
        className="fixed bottom-6 right-6 w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-emerald-500 to-emerald-600 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow z-40 border border-emerald-400"
      >
        {chatOpen ? <X size={20} /> : <MessageCircle size={20} />}
      </motion.button> */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center">
  
        {/* Tooltip Persisten (Selalu muncul sebelum diklik) */}
        {!chatOpen && (
          <div className="absolute right-full mr-4 whitespace-nowrap pointer-events-none">
            {/* animate-bounce akan membuat teksnya sedikit bergerak naik-turun */}
            <div className="relative bg-white text-emerald-600 px-4 py-2 rounded-xl shadow-lg border border-emerald-100 text-sm font-bold animate-bounce">
              Tanya Mulia AI
              {/* Panah kecil */}
              <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3 h-3 bg-white border-r border-t border-emerald-100 rotate-45"></div>
            </div>
          </div>
        )}

        {/* Tombol Asli */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setChatOpen(!chatOpen)}
          className="relative w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-emerald-500 to-emerald-600 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow border border-emerald-400"
        >
          {chatOpen ? <X size={20} /> : <MessageCircle size={20} />}
        </motion.button>

      </div>

      {/* AI CHAT MODAL */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-20 sm:bottom-24 right-4 sm:right-8 w-[calc(100vw-2rem)] sm:w-96 max-w-sm bg-white rounded-2xl shadow-2xl overflow-hidden z-50 border border-slate-100"
          >
            <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 px-4 sm:px-6 py-3 sm:py-4 text-white">
              <h3 className="text-sm sm:text-lg font-bold">MULIA Assistant</h3>
              <p className="text-emerald-100 text-xs sm:text-sm">AI-powered knowledge center</p>
            </div>
            <div className="h-64 sm:h-80 overflow-y-auto flex flex-col p-4 sm:p-6 space-y-3 sm:space-y-4 bg-slate-50">
              {chatMessages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] px-3 py-2 sm:px-4 sm:py-3 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    msg.type === 'user'
                      ? 'bg-emerald-500 text-white rounded-br-none'
                      : 'bg-white text-slate-900 rounded-bl-none border border-slate-200'
                  }`}>
                    {msg.text}
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="border-t border-slate-200 p-3 sm:p-4 bg-white space-y-2">
              <div className="flex gap-2 sm:gap-3">
                <input
                  type="text"
                  placeholder="Ketik pertanyaan Anda..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSendMessage}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl p-2 transition-colors"
                >
                  <Send size={16} />
                </motion.button>
              </div>
              <p className="text-[10px] sm:text-xs text-slate-500 text-center">Powered by MULIA AI Knowledge Graph</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
// 'use client';

// import { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Menu, X, Search, Bell, Heart, Share2, Eye, MessageCircle, Send, LogOut, Scale, Newspaper, Leaf, GalleryHorizontal, Users, ShieldCheck, Globe, Book, BookOpen } from 'lucide-react';
// import Image from 'next/image';
// import logo from '@/public/mulia.png';
// import { Button } from '@/components/ui/button';

// export default function MuliaPortal() {
//   const [sidebarOpen, setSidebarOpen] = useState(true);
//   const [activeCategory, setActiveCategory] = useState('all');
//   const [activeView, setActiveView] = useState('home');
//   const [chatOpen, setChatOpen] = useState(false);
//   const [chatMessages, setChatMessages] = useState<Array<{ type: 'user' | 'ai'; text: string }>>([
//     { type: 'ai', text: 'Halo! Ada yang bisa saya bantu? Tanyakan tentang berita, SOP, atau informasi perusahaan.' }
//   ]);
//   const [chatInput, setChatInput] = useState('');
//   const [categoryOpen, setCategoryOpen] = useState(true);
  
//   // Mock news data
//   const newsItems = [
//     {
//       id: 1,
//       title: 'Peresmian PLTS Atap Terbesar Di Indonesia',
//       category: 'news',
//       date: '30 Apr 2026',
//       image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
//       excerpt: 'Sebagai produsen ubin keramik dan kaca yang telah berpengalaman selama lebih dari 30 tahun, PT Mulia kini membuka fasilitas...',
//       source: 'MULIA',
//       trending: true,
//     },
//     {
//       id: 2,
//       title: "Kartini's Day MK 2026: Fun, Fabulous & Fearless Women",
//       category: 'worklife',
//       date: '21 Apr 2026',
//       image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
//       excerpt: 'Perayaan hari Kartini tahun ini menghadirkan berbagai acara menarik untuk menginspirasi dan memberdayakan wanita...',
//       source: 'HR MULIA',
//       trending: false,
//     },
//     {
//       id: 3,
//       title: 'Hemat Energy: Program Efisiensi Listrik 2026',
//       category: 'sustainability',
//       date: '09 Apr 2026',
//       image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
//       excerpt: 'Program hemat energi kami telah berhasil mengurangi konsumsi listrik sebesar 20% dalam kuartal pertama tahun ini...',
//       source: 'OPERATIONS',
//       trending: true,
//     },
//     {
//       id: 4,
//       title: 'Ngobrass "Timeless Beauty: Menua dengan Kulit yang Sehat"',
//       category: 'worklife',
//       date: '05 Apr 2026',
//       image: 'https://mymulia.com/public/upload/work_life/1778561281_ea5371b1aedf69ee2b61.png',
//       excerpt: `Hai Srikandi Mulia,

//                 Seiring bertambahnya usia, kulit kita mengalami berbagai perubahan alami. Namun, menjadi dewasa bukan berarti kehilangan pancaran kesehatan kulit kita. Pertanyaannya, sudahkah kita memberikan perawatan yang tepat sesuai dengan kebutuhan kulit saat ini?

//                 Kami mengundang Srikandi Mulia untuk hadir dalam Ngobrass di bulan Mei yang bertema, "Timeless Beauty: Menua dengan Kulit yang Sehat".

//                 ....`,
//       source: 'HR',
//       trending: false,
//     },
    
//     {
//       id: 5,
//       title: '[Cyber Security] Waspada: Ancaman Email Palsu Berkedok',
//       category: 'news',
//       date: '05 Apr 2026',
//       image: 'https://mymulia.com/public/upload/news/1779265180_a61430ff2f369ccc6ea1.png',
//       excerpt: `Pernah menerima email bertuliskan “Google Confidential Mode”? Hati-hati.
// Di balik tampilan yang terlihat resmi, bisa jadi itu adalah upaya phishing untuk mencuri akses akun dan informasi penting perusahaan. Kenali ciri-cirinya sebelum Anda mengklik.`,
//       source: 'Tjian Ming',
//       trending: false,
//     },
//   ];

//    const peraturanItems = [
//     {
//       id: 1,
//       title: 'EGM',
//       category: 'EGM',
//       image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
//       excerpt: `- Kebijakan
//                 - Pedoman`,
//       source: 'EGM',
//       trending: false,
//     },
//     {
//       id: 2,
//       title: "HUMAN RESOURCE DEVELOPMENT",
//       category: 'HR',
//       image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
//       excerpt: `- Kebijakan
//                 - Pedoman`,
//       source: 'Human Resource Development',
//       trending: false,
//     },
//     {
//       id: 3,
//       title: 'IR & GA',
//       category: 'IRGA',
//       image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
//       excerpt: `- Kebijakan
//                 - Pedoman`,
//       source: 'Industrial Relation & General Affair',
//       trending: true,
//     },
//     {
//       id: 4,
//       title: 'IT',
//       category: 'IT',
//       image: 'https://mymulia.com/public/upload/work_life/1778561281_ea5371b1aedf69ee2b61.png',
//       excerpt: `- Kebijakan
//                 - Pedoman`,
//       source: 'Information & Technology',
//       trending: false,
//     },
//   ];

//   const categories = [
//     { id: 'all', label: 'Semua Berita', icon: <GalleryHorizontal size={18} /> },
//     { id: 'worklife', label: 'Work-Life Balance', icon: <Scale size={18} /> },
//     { id: 'sustainability', label: 'Sustainability', icon: <Leaf size={18} /> },
//     { id: 'news', label: 'Berita', icon: <Newspaper size={18} /> },
//     { id: 'hr', label: 'HR & Talent', icon: <Users size={18} /> },
//   ];

//   const navigationItems = [
//     { id: 'home', label: 'Home', icon: '🏠' },
//     { id: 'archive', label: 'Company News Archive', icon: '📚' },
//   ];

//   const navigationAppItems = [
    
//     { id: 'sop', label: 'Peraturan Perusahaan', icon: <ShieldCheck size={18} /> },
//     { id: 'application', label: 'Applications', icon: <BookOpen size={18} /> },
//     { id: 'user_manual', label: 'User Manual', icon: <Book size={18} /> },
//     { id: 'portal', label: 'Portal', icon: <Globe size={18} /> },
//   ]
//   const trendingNews = [
//     {
//       id: 1,
//       title: 'Peresmian PLTS Atap Terbesar',
//       source: 'MULIA',
//       views: '2.4K',
//       category: 'sustainability',
//     },
//     {
//       id: 2,
//       title: 'Standar Keselamatan Kerja Terbaru',
//       source: 'HSE',
//       views: '1.8K',
//       category: 'safety',
//     },
//     {
//       id: 3,
//       title: 'Program Efisiensi Listrik 2026',
//       source: 'OPERATIONS',
//       views: '1.2K',
//       category: 'sustainability',
//     },
//   ];

//   const filteredNews = activeCategory === 'all' 
//     ? newsItems 
//     : newsItems.filter(item => item.category.toLowerCase() === activeCategory);

//   const featured = filteredNews[0] ?? newsItems[0];

//   const handleSendMessage = () => {
//     if (chatInput.trim()) {
//       setChatMessages([...chatMessages, { type: 'user', text: chatInput }]);
//       setChatInput('');
//       setTimeout(() => {
//         setChatMessages(prev => [...prev, { 
//           type: 'ai', 
//           text: 'Terima kasih atas pertanyaannya. Saya sedang memproses informasi terkait topik tersebut dari database perusahaan.' 
//         }]);
//       }, 600);
//     }
//   };

//   return (
//     <div className="flex h-screen bg-slate-50 overflow-hidden">
//       {/* LEFT SIDEBAR - NAVIGATION & CATEGORIES */}
//       <motion.aside
//         initial={false}
//         animate={{ width: sidebarOpen ? 280 : 80 }}
//         transition={{ duration: 0.3 }}
//         className="bg-primary/5 border-r border-slate-200 overflow-hidden flex flex-col shadow-sm"
//       >
//         {/* LOGO/HEADER */}
//         <div className={`border-b border-slate-200 flex items-center justify-between transition-all ${sidebarOpen ? 'p-6' : 'p-4'}`}>
//           {sidebarOpen && (
//             <>
//               <Image
//                 src={logo}
//                 alt="MULIA Logo"
//                 width={48}
//                 height={48}
//                 className="flex-shrink-0"
//               />
//               <div className="flex flex-col">
//                 <h1 className="text-2xl font-bold text-emerald-600 tracking-tight leading-none">
//                   MY MULIA
//                 </h1>
//                 <p className="text-xs font-semibold text-slate-500  tracking-widest mt-1">
//                   Centralize Company Portal
//                 </p>
//               </div>
//             </>
//           )}
//           {!sidebarOpen && (
//             <Image
//                 src={logo}
//                 alt="MULIA Logo"
//                 width={48}
//                 height={48}
//                 className="flex-shrink-0"
//               />
//           )}
//         </div>

//         {/* MAIN NAVIGATION */}
//         <div className={`border-b border-slate-200 space-y-2 ${sidebarOpen ? 'p-4' : 'p-2'}`}>
          
//           {navigationItems.map((item) => (
//             <motion.button
//               key={item.id}
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={() => setActiveView(item.id)}
//               title={sidebarOpen ? undefined : item.label}
//               className={`w-full flex items-center gap-3 rounded-lg transition-all ${sidebarOpen ? 'px-4 py-3 text-sm font-semibold' : 'p-3 text-xl'} ${
//                 activeView === item.id
//                   ? 'bg-emerald-600 text-white shadow-md'
//                   : 'text-slate-700 hover:bg-slate-100'
//               }`}
//             >
//               <span>{item.icon}</span>
//               {sidebarOpen && <span>{item.label}</span>}
//             </motion.button>
//           ))}
//           {/* CATEGORY FILTER */}
//           <div className={`flex-1 overflow-y-auto ${sidebarOpen ? 'p-1' : 'p-1'}`}>
//           {sidebarOpen && (
//             <Button
//               onClick={() => setCategoryOpen(!categoryOpen)}
//               className="w-full flex items-center justify-between mb-3 group"
//             >
//               <p className="text-xs font-bold uppercase">Filter Kategori Berita</p>
//               <span className="group-hover:text-slate-600 transition-colors text-lg leading-none">
//                 {categoryOpen ? '−' : '+'}
//               </span>
//             </Button>
//           )}

//           <AnimatePresence>
//             {(categoryOpen || !sidebarOpen) && (
//               <motion.div
//                 initial={{ opacity: 0, height: 0 }}
//                 animate={{ opacity: 1, height: 'auto' }}
//                 exit={{ opacity: 0, height: 0 }}
//                 transition={{ duration: 0.2 }}
//                 className="space-y-2 overflow-hidden"
//               >
//                 {categories.map((cat) => (
//                   <motion.button
//                     key={cat.id}
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                     onClick={() => {
//                       setActiveCategory(cat.id);
//                       setActiveView('home');
//                     }}
//                     title={sidebarOpen ? undefined : cat.label}
//                     className={`w-full flex items-center  gap-3 rounded-lg transition-all ${sidebarOpen ? 'px-4 py-3 text-sm font-medium' : 'p-3 text-xl'} ${
//                       activeCategory === cat.id && activeView === 'home'
//                         ? 'bg-emerald-100 text-emerald-700 shadow-sm'
//                         : 'text-slate-600 hover:bg-slate-100'
//                     }`}
//                   >
//                     <span>{cat.icon}</span>
//                     {sidebarOpen && <span>{cat.label}</span>}
//                   </motion.button>
//                 ))}
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </div>
//         </div>

//         {/* APP AND OTHER */}
//         <div className={`border-t border-slate-200 ${sidebarOpen ? 'p-4' : 'p-2'}`}>
//             {navigationAppItems.map((item) => (
//             <motion.button
//               key={item.id}
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={() => setActiveView(item.id)}
//               title={sidebarOpen ? undefined : item.label}
//               className={`w-full flex items-center justify-content gap-3 rounded-lg transition-all ${sidebarOpen ? 'px-4 py-3 text-sm font-semibold' : 'p-3 text-xl'} ${
//                 activeView === item.id
//                   ? 'bg-emerald-600 text-white shadow-md'
//                   : 'text-slate-700 hover:bg-slate-100'
//               }`}
//             >
//               <span>{item.icon}</span>
//               {sidebarOpen && <span>{item.label}</span>}
//             </motion.button>
//           ))}
//         </div>
        
//         <div className={`border-t border-slate-200 ${sidebarOpen ? 'p-4' : 'p-2'}`}>
//           {sidebarOpen && (
            
//             <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg transition-colors shadow-md">
//               <LogOut size={18} className="text-white-400" /> Log Out
//             </Button>
            
//           )}
//           {!sidebarOpen && (
//             <button title="Subscribe" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg transition-colors shadow-md flex items-center justify-center text-lg">
//               ⭐
//             </button>
//           )}
//         </div>
//       </motion.aside>

//       {/* MAIN CONTENT */}
//       <div className="flex-1 flex flex-col overflow-hidden relative">
//         <div 
//             style={{
//               backgroundImage: "url('https://static.vecteezy.com/system/resources/thumbnails/033/081/514/small/free-green-geometric-abstract-background-free-vector.jpg')",
//               backgroundSize: 'cover',
//               backgroundPosition: 'center',
//               opacity: 0.26,
//               backgroundAttachment: 'fixed',
//             }}
//             className="absolute inset-0 pointer-events-none z-0"
//           />
//         {/* HEADER */}
//         <header className="bg-white border-b border-slate-100 px-8 py-5 flex items-center justify-between shadow-sm">
//           <div className="flex items-center gap-6">
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={() => setSidebarOpen(!sidebarOpen)}
//               className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-700"
//             >
//               {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
//             </motion.button>
//             {/* <h1 className="text-3xl font-bold text-slate-900">MULIA NEWS</h1> */}
//           </div>

//           <div className="flex-1 max-w-2xl mx-8">
//             <div className="relative">
//               <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
//               <input
//                 type="text"
//                 placeholder="Cari berita, artikel, atau topik..."
//                 className="w-full bg-slate-50 border border-slate-200 pl-12 pr-4 py-3 rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all hover:bg-slate-100"
//               />
//             </div>
//           </div>

//           <div className="flex items-center gap-6">
//             <motion.button
//               whileHover={{ scale: 1.1 }}
//               className="relative p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
//             >
//               <Bell size={24} />
//               <span className="absolute top-1 right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
//             </motion.button>
//             <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
//               <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md">
//                 K
//               </div>
//               <div className="text-sm hidden sm:block">
//                 <p className="font-semibold text-slate-900">Karyawan</p>
//                 <p className="text-xs text-slate-500">Terminal A</p>
//               </div>
//             </div>
//           </div>
//         </header>
        
//         {/* CONTENT AREA */}
//         <main className="flex-1 overflow-auto relative">
          
//           {activeView === 'home' && (
//           <div className="grid grid-cols-5 gap-8 p-8  mx-auto">
//             <div className='grid grid-rows-1 gap-4 h-fit'>
//               <motion.div
//                 initial={{ opacity: 0, x: 20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ duration: 0.5, delay: 0.2 }}
//                 className="flex flex-col bg-white rounded-2xl shadow-lg p-6 h-fit"
//               >
//                 {/* Bagian ini yang diubah */}
//                 <div className="flex items-center gap-4 mb-6">
//                   <Image
//                     src={logo}
//                     alt="MULIA Logo"
//                     width={48}
//                     height={48}
//                     className="flex-shrink-0"
//                   />
//                   <h3 className="text-xl font-bold text-slate-900">MULIA VALUES</h3>
//                 </div>

//                 <div className="space-y-4">
//                     <div className="pb-4 border-b border-slate-200 last:border-0 hover:bg-slate-50 p-3 rounded-lg transition-colors cursor-pointer">
//                       <div className='flex flex-col sm:flex-row items-center gap-3'>
//                         <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-orange-500 text-white text-2xl font-bold shadow-sm flex-shrink-0">
//                           M
//                         </div>
//                         <h4 className="text-base font-bold text-orange-400 mb-2 line-clamp-2">
//                           MOTIVATION
//                         </h4>
//                       </div>
//                       <div className="flex items-center justify-between text-xs text-slate-500">
//                         <span><strong>Berpikir positif</strong> dan <strong>bersemangat</strong> dalam mewujudkan cita-cita</span>
                        
//                       </div>
//                     </div>
//                     <div className="pb-4 border-b border-slate-200 last:border-0 hover:bg-slate-50 p-3 rounded-lg transition-colors cursor-pointer">
//                       <div className='flex flex-col sm:flex-row items-center gap-3'>
//                         <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-yellow-500 text-white text-2xl font-bold shadow-sm flex-shrink-0">
//                           U
//                         </div>
//                         <h4 className="text-base font-bold text-yellow-400 mb-2 line-clamp-2">
//                           UNITY
//                         </h4>
//                       </div>
//                       <div className="flex items-center justify-between text-xs text-slate-500">
//                         <span><strong>Bekerja sama, menghargai satu sama lain,</strong> dan <strong>berkontribusi</strong> untuk mewujudkan tujuan</span>
                        
//                       </div>
//                     </div>
//                     <div className="pb-4 border-b border-slate-200 last:border-0 hover:bg-slate-50 p-3 rounded-lg transition-colors cursor-pointer">
//                       <div className='flex flex-col sm:flex-row items-center gap-3'>
//                         <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-green-500 text-white text-2xl font-bold shadow-sm flex-shrink-0">
//                           L
//                         </div>
//                         <h4 className="text-base font-bold text-green-400 mb-2 line-clamp-2">
//                           LEADERSHIP
//                         </h4>
//                       </div>
//                       <div className="flex items-center justify-between text-xs text-slate-500">
//                         <span><strong>Mengarahkan tim</strong> serta menjadi <strong>teladan</strong> untuk mencapai kinerja terbaik</span>
                        
//                       </div>
//                     </div>
//                     <div className="pb-4 border-b border-slate-200 last:border-0 hover:bg-slate-50 p-3 rounded-lg transition-colors cursor-pointer">
//                       <div className='flex flex-col sm:flex-row items-center gap-3'>
//                         <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-slate-500 text-white text-2xl font-bold shadow-sm flex-shrink-0">
//                           I
//                         </div>
//                         <h4 className="text-base font-bold text-slate-400 mb-2 line-clamp-2">
//                           INTEGRITY
//                         </h4>
//                       </div>
//                       <div className="flex items-center justify-between text-xs text-slate-500">
//                         <span>Berperilaku <strong>jujur,</strong> <strong>berkomitmen</strong> serta <strong>dapat dipercaya</strong></span>
                        
//                       </div>
//                     </div>
//                     <div className="pb-4 border-b border-slate-200 last:border-0 hover:bg-slate-50 p-3 rounded-lg transition-colors cursor-pointer">
//                       <div className='flex flex-col sm:flex-row items-center gap-3'>
//                         <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-blue-500 text-white text-2xl font-bold shadow-sm flex-shrink-0">
//                           A
//                         </div>
//                         <h4 className="text-base font-bold text-blue-400 mb-2 line-clamp-2">
//                           ACCOUNTABILITY
//                         </h4>
//                       </div>
//                       <div className="flex items-center justify-between text-xs text-slate-500">
//                         <span>Berperilaku <strong>jujur,</strong> <strong>berkomitmen</strong> serta <strong>dapat dipercaya</strong></span>
                        
//                       </div>
//                     </div>
//                 </div>
//               </motion.div>
//               <motion.div
//                 initial={{ opacity: 0, x: 20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ duration: 0.5, delay: 0.2 }}
//                 className="flex flex-col bg-white rounded-2xl shadow-lg p-6"
//               >
//                 {/* Bagian ini yang diubah */}
//                 <div className="flex items-center gap-4 mb-6">
//                   <Image
//                     src={logo}
//                     alt="MULIA Logo"
//                     width={48}
//                     height={48}
//                     className="flex-shrink-0"
//                   />
//                   <h3 className="text-xl font-bold text-slate-900">Whistle Blower</h3>
//                 </div>

//                 <div className="space-y-4 relative w-full h-40">
//                     <Image 
//                       src='https://mymulia.com/public/upload/news/1740021819_3e8e393a889949f56216.jpg'
//                       alt='Whistle'
//                       fill
//                       className="flex-shrink-0"
//                     />
//                 </div>
//               </motion.div>
//             </div>
            
//             {/* LEFT: FEATURED & ARTICLES */}
//             <div className="col-span-3 space-y-8">
//               {/* FEATURED ARTICLE */}
//               <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.5 }}
//                 className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
//               >
//                 <div className="relative h-96 overflow-hidden bg-gradient-to-br from-slate-200 to-slate-300">
//                   <img
//                     src={featured.image}
//                     alt={featured.title}
//                     className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex flex-col justify-end p-8">
//                     <span className="inline-block w-fit bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-semibold mb-4 shadow-lg">
//                       {featured.category}
//                     </span>
//                     <h2 className="text-4xl font-bold text-white mb-4 leading-tight">{featured.title}</h2>
//                     <div className="flex items-center gap-4">
//                       <div className="w-12 h-12 bg-white/25 backdrop-blur rounded-full flex items-center justify-center text-white font-bold shadow-lg">
//                         M
//                       </div>
//                       <div className="text-white text-sm">
//                         <p className="font-semibold">{featured.source}</p>
//                         <p className="text-white/80">{featured.date}</p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//                 <div className="p-8">
//                   <p className="text-slate-600 text-base leading-relaxed mb-6">{featured.excerpt}</p>
//                   <motion.button
//                     whileHover={{ scale: 1.02 }}
//                     whileTap={{ scale: 0.98 }}
//                     className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-8 py-3 rounded-xl transition-colors inline-block shadow-md hover:shadow-lg"
//                   >
//                     Read Full Article →
//                   </motion.button>
//                 </div>
//               </motion.div>

//               {/* ARTICLES GRID */}
//               <div className="space-y-4">
//                 <h3 className="text-2xl font-bold text-slate-900">Recent Articles</h3>
//                 <motion.div
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   transition={{ staggerChildren: 0.1 }}
//                   className="grid grid-cols-2 gap-6"
//                 >
//                   {filteredNews.slice(1).map((article, idx) => (
//                     <motion.div
//                       key={article.id}
//                       initial={{ opacity: 0, y: 10 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       transition={{ delay: idx * 0.1 }}
//                       className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition-all group cursor-pointer"
//                     >
//                       <div className="relative h-48 bg-gradient-to-br from-slate-200 to-slate-300 overflow-hidden">
//                         <img
//                           src={article.image}
//                           alt={article.title}
//                           className="w-full h-full object-cover group-hover:scale-105 transition-transform"
//                         />
//                       </div>
//                       <div className="p-6">
//                         <div className="flex items-center justify-between mb-3">
//                           <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg">
//                             {article.category}
//                           </span>
//                           <span className="text-xs text-slate-500">{article.date}</span>
//                         </div>
//                         <h3 className="text-lg font-bold text-slate-900 mb-3 line-clamp-2">{article.title}</h3>
//                         <p className="text-slate-600 text-sm mb-4 line-clamp-2">{article.excerpt}</p>
//                         <div className="flex items-center justify-between pt-4 border-t border-slate-200">
//                           <p className="text-xs font-semibold text-slate-500">{article.source}</p>
//                           <div className="flex gap-3">
//                             <button className="text-slate-400 hover:text-slate-600 transition-colors">
//                               <Heart size={18} />
//                             </button>
//                             <button className="text-slate-400 hover:text-slate-600 transition-colors">
//                               <Share2 size={18} />
//                             </button>
//                           </div>
//                         </div>
//                       </div>
//                     </motion.div>
//                   ))}
//                 </motion.div>
//               </div>
//             </div>

//             {/* RIGHT SIDEBAR - TRENDING & STATS */}
//             <aside className="space-y-6 sticky top-24 h-fit">
//               {/* MULIA AI */}
//               {/* MULIA AI EDUCATION CENTER */}
//               <motion.div
//                 initial={{ opacity: 0, x: 20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ duration: 0.5, delay: 0.1 }}
//                 className="relative rounded-2xl shadow-lg p-6 overflow-hidden cursor-pointer group"
//                 style={{
//                   background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #064e3b 100%)',
//                 }}
//               >
//                 {/* Glowing orb dekorasi */}
//                 <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full opacity-20 blur-2xl"
//                   style={{ background: 'radial-gradient(circle, #34d399, transparent)' }} />
//                 <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-full opacity-15 blur-2xl"
//                   style={{ background: 'radial-gradient(circle, #60a5fa, transparent)' }} />

//                 {/* Badge */}
//                 <div className="flex items-center gap-2 mb-4">
//                   <span className="text-xs font-bold px-2 py-1 rounded-full border border-emerald-400/40 text-emerald-300"
//                     style={{ background: 'rgba(52,211,153,0.1)' }}>
//                     ✦ POWERED BY AI
//                   </span>
//                 </div>

//                 {/* Icon */}
//                 <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
//                   style={{ background: 'rgba(52,211,153,0.15)', border: '1px solid rgba(52,211,153,0.3)' }}>
//                   <span className="text-2xl">🎓</span>
//                 </div>

//                 {/* Title */}
//                 <h3 className="text-white font-bold text-lg leading-tight mb-2">
//                   MULIA AI<br />
//                   <span className="text-emerald-300">Education Center</span>
//                 </h3>
//                 <p className="text-slate-400 text-xs mb-5 leading-relaxed">
//                   Akses materi pembelajaran dan informasi terkait AI.
//                 </p>

//                 {/* CTA Button */}
//                 <Button className="w-full py-2.5 rounded-xl text-sm font-semibold text-white transition-all group-hover:scale-105"
//                   style={{
//                     background: 'linear-gradient(90deg, #10b981, #059669)',
//                     boxShadow: '0 0 16px rgba(16,185,129,0.4)',
//                   }}>
//                   Mulai Belajar →
//                 </Button>

//                 {/* Animated border glow */}
//                 <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
//                   style={{ boxShadow: 'inset 0 0 0 1px rgba(52,211,153,0.4)' }} />
//               </motion.div>
//               {/* QUICK STATS */}
//               <motion.div
//                 initial={{ opacity: 0, x: 20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ duration: 0.5, delay: 0.3 }}
//                 className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl shadow-lg p-6 text-white"
//               >
//                 <h3 className="text-lg font-bold mb-6">Portal Stats</h3>
//                 <div className="space-y-4">
//                   <div>
//                     <p className="text-emerald-100 text-sm mb-2">Total Articles</p>
//                     <p className="text-4xl font-bold">247</p>
//                   </div>
//                   <div>
//                     <p className="text-emerald-100 text-sm mb-2">Monthly Readers</p>
//                     <p className="text-4xl font-bold">12.5K</p>
//                   </div>
//                   <div>
//                     <p className="text-emerald-100 text-sm mb-2">Engagement Rate</p>
//                     <p className="text-4xl font-bold">68%</p>
//                   </div>
//                 </div>
//               </motion.div>
              
//               {/* TRENDING */}
//               <motion.div
//                 initial={{ opacity: 0, x: 20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ duration: 0.5, delay: 0.2 }}
//                 className="bg-white rounded-2xl shadow-lg p-6"
//               >
//                 <h3 className="text-xl font-bold text-slate-900 mb-4">Trending Now</h3>
//                 <div className="space-y-4">
//                   {trendingNews.map((item, idx) => (
//                     <div
//                       key={item.id}
//                       className="pb-4 border-b border-slate-200 last:border-0 hover:bg-slate-50 p-3 rounded-lg transition-colors cursor-pointer"
//                     >
//                       <p className="text-xs font-semibold text-emerald-600 mb-2">#{idx + 1} Trending</p>
//                       <h4 className="text-base font-bold text-slate-900 mb-2 line-clamp-2">{item.title}</h4>
//                       <div className="flex items-center justify-between text-xs text-slate-500">
//                         <span>{item.source}</span>
//                         <span className="flex items-center gap-1">
//                           <Eye size={14} /> {item.views}
//                         </span>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </motion.div>

              

//               {/* FEATURED SOURCES */}
//               <motion.div
//                 initial={{ opacity: 0, x: 20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ duration: 0.5, delay: 0.4 }}
//                 className="bg-white rounded-2xl shadow-lg p-6"
//               >
//                 <h3 className="text-lg font-bold text-slate-900 mb-4">Featured Sources</h3>
//                 <div className="space-y-3">
//                   {['MULIA Corporate', 'HR Department', 'Operations', 'HSE', 'Sustainability'].map((source) => (
//                     <button
//                       key={source}
//                       className="w-full flex items-center gap-3 p-3 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors text-left"
//                     >
//                       <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 font-bold text-xs">
//                         {source.charAt(0)}
//                       </div>
//                       <span className="text-sm font-medium text-slate-900">{source}</span>
//                     </button>
//                   ))}
//                 </div>
//               </motion.div>
//             </aside>
//           </div>
          
//           )}

//           {activeView === 'archive' && (
//           <div className="p-8 max-w-7xl mx-auto">
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//             >
//               <h2 className="text-4xl font-bold text-slate-900 mb-2">Company News Archive</h2>
//               <p className="text-slate-500 mb-8">Jelajahi semua berita perusahaan dari berbagai kategori</p>

//               {/* ARCHIVE GRID */}
//               <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ staggerChildren: 0.1 }}
//                 className="grid grid-cols-3 gap-8"
//               >
//                 {newsItems.map((article, idx) => (
//                   <motion.div
//                     key={article.id}
//                     initial={{ opacity: 0, y: 10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ delay: idx * 0.1 }}
//                     className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition-all group cursor-pointer"
//                   >
//                     <div className="relative h-56 bg-gradient-to-br from-slate-200 to-slate-300 overflow-hidden">
//                       <img
//                         src={article.image}
//                         alt={article.title}
//                         className="w-full h-full object-cover group-hover:scale-105 transition-transform"
//                       />
//                       <div className="absolute top-4 left-4">
//                         <span className="inline-block bg-emerald-600 text-white px-3 py-1 rounded-lg text-xs font-semibold shadow-lg">
//                           {article.category}
//                         </span>
//                       </div>
//                     </div>
//                     <div className="p-6">
//                       <h3 className="text-lg font-bold text-slate-900 mb-3 line-clamp-2 group-hover:text-emerald-600 transition-colors">
//                         {article.title}
//                       </h3>
//                       <p className="text-slate-600 text-sm mb-4 line-clamp-2">{article.excerpt}</p>
//                       <div className="flex items-center justify-between pt-4 border-t border-slate-200">
//                         <div className="flex items-center gap-2">
//                           <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 font-bold text-xs">
//                             M
//                           </div>
//                           <span className="text-xs font-semibold text-slate-600">{article.source}</span>
//                         </div>
//                         <span className="text-xs text-slate-500">{article.date}</span>
//                       </div>
//                     </div>
//                   </motion.div>
//                 ))}
//               </motion.div>
//             </motion.div>
//           </div>
//           )}

//           {activeView === 'sop' && (
//           <div className="p-8 max-w-7xl mx-auto">
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//             >
//               <h2 className="text-4xl font-bold text-slate-900 mb-2">Peraturan Perusahaan</h2>
//               <p className="text-slate-500 mb-8">Jelajahi semua peraturan perusahaan dari berbagai kategori</p>

//               {/* ARCHIVE GRID */}
//               <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ staggerChildren: 0.1 }}
//                 className="grid grid-cols-2 gap-8"
//               >
//                 {peraturanItems.map((article, idx) => (
//                   <motion.div
//                     key={article.id}
//                     initial={{ opacity: 0, y: 10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ delay: idx * 0.1 }}
//                     className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition-all group cursor-pointer"
//                   >
//                     <div className="relative h-56 bg-gradient-to-br from-slate-200 to-slate-300 overflow-hidden">
//                       <img
//                         src={article.image}
//                         alt={article.title}
//                         className="w-full h-full object-cover group-hover:scale-105 transition-transform"
//                       />
//                       <div className="absolute top-4 left-4">
//                         <span className="inline-block bg-emerald-600 text-white px-3 py-1 rounded-lg text-xs font-semibold shadow-lg">
//                           {article.category}
//                         </span>
//                       </div>
//                     </div>
//                     <div className="p-6">
//                       <h3 className="text-lg font-bold text-slate-900 mb-3 line-clamp-2 group-hover:text-emerald-600 transition-colors">
//                         {article.title}
//                       </h3>
//                       <p className="text-slate-600 text-sm mb-4 line-clamp-2">{article.excerpt}</p>
//                       <div className="flex items-center justify-between pt-4 border-t border-slate-200">
//                         <div className="flex items-center gap-2">
//                           <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 font-bold text-xs">
//                             M
//                           </div>
//                           <span className="text-xs font-semibold text-slate-600">{article.source}</span>
//                         </div>
//                         <span className="text-xs text-slate-500">{article.date}</span>
//                       </div>
//                     </div>
//                   </motion.div>
//                 ))}
//               </motion.div>
//             </motion.div>
//           </div>
//           )}
          
//           {activeView === 'application' && (
//           <div className="p-8 max-w-7xl mx-auto">
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//             >
//               <h2 className="text-4xl font-bold text-slate-900 mb-2">Applications</h2>
//               <p className="text-slate-500 mb-8">Jelajahi semua berita perusahaan dari berbagai kategori</p>

//               {/* ARCHIVE GRID */}
//               <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ staggerChildren: 0.1 }}
//                 className="grid grid-cols-3 gap-8"
//               >
//                 {newsItems.map((article, idx) => (
//                   <motion.div
//                     key={article.id}
//                     initial={{ opacity: 0, y: 10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ delay: idx * 0.1 }}
//                     className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition-all group cursor-pointer"
//                   >
//                     <div className="relative h-56 bg-gradient-to-br from-slate-200 to-slate-300 overflow-hidden">
//                       <img
//                         src={article.image}
//                         alt={article.title}
//                         className="w-full h-full object-cover group-hover:scale-105 transition-transform"
//                       />
//                       <div className="absolute top-4 left-4">
//                         <span className="inline-block bg-emerald-600 text-white px-3 py-1 rounded-lg text-xs font-semibold shadow-lg">
//                           {article.category}
//                         </span>
//                       </div>
//                     </div>
//                     <div className="p-6">
//                       <h3 className="text-lg font-bold text-slate-900 mb-3 line-clamp-2 group-hover:text-emerald-600 transition-colors">
//                         {article.title}
//                       </h3>
//                       <p className="text-slate-600 text-sm mb-4 line-clamp-2">{article.excerpt}</p>
//                       <div className="flex items-center justify-between pt-4 border-t border-slate-200">
//                         <div className="flex items-center gap-2">
//                           <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 font-bold text-xs">
//                             M
//                           </div>
//                           <span className="text-xs font-semibold text-slate-600">{article.source}</span>
//                         </div>
//                         <span className="text-xs text-slate-500">{article.date}</span>
//                       </div>
//                     </div>
//                   </motion.div>
//                 ))}
//               </motion.div>
//             </motion.div>
//           </div>
//           )}

//           {activeView === 'user_manual' && (
//           <div className="p-8 max-w-7xl mx-auto">
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//             >
//               <h2 className="text-4xl font-bold text-slate-900 mb-2">User Manual</h2>
//               <p className="text-slate-500 mb-8">Jelajahi semua berita perusahaan dari berbagai kategori</p>

//               {/* ARCHIVE GRID */}
//               <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ staggerChildren: 0.1 }}
//                 className="grid grid-cols-3 gap-8"
//               >
//                 {newsItems.map((article, idx) => (
//                   <motion.div
//                     key={article.id}
//                     initial={{ opacity: 0, y: 10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ delay: idx * 0.1 }}
//                     className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition-all group cursor-pointer"
//                   >
//                     <div className="relative h-56 bg-gradient-to-br from-slate-200 to-slate-300 overflow-hidden">
//                       <img
//                         src={article.image}
//                         alt={article.title}
//                         className="w-full h-full object-cover group-hover:scale-105 transition-transform"
//                       />
//                       <div className="absolute top-4 left-4">
//                         <span className="inline-block bg-emerald-600 text-white px-3 py-1 rounded-lg text-xs font-semibold shadow-lg">
//                           {article.category}
//                         </span>
//                       </div>
//                     </div>
//                     <div className="p-6">
//                       <h3 className="text-lg font-bold text-slate-900 mb-3 line-clamp-2 group-hover:text-emerald-600 transition-colors">
//                         {article.title}
//                       </h3>
//                       <p className="text-slate-600 text-sm mb-4 line-clamp-2">{article.excerpt}</p>
//                       <div className="flex items-center justify-between pt-4 border-t border-slate-200">
//                         <div className="flex items-center gap-2">
//                           <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 font-bold text-xs">
//                             M
//                           </div>
//                           <span className="text-xs font-semibold text-slate-600">{article.source}</span>
//                         </div>
//                         <span className="text-xs text-slate-500">{article.date}</span>
//                       </div>
//                     </div>
//                   </motion.div>
//                 ))}
//               </motion.div>
//             </motion.div>
//           </div>
//           )}

//           {activeView === 'portal' && (
//           <div className="p-8 max-w-7xl mx-auto">
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//             >
//               <h2 className="text-4xl font-bold text-slate-900 mb-2">Company Portal</h2>
//               <p className="text-slate-500 mb-8">Jelajahi semua berita perusahaan dari berbagai kategori</p>

//               {/* ARCHIVE GRID */}
//               <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ staggerChildren: 0.1 }}
//                 className="grid grid-cols-3 gap-8"
//               >
//                 {newsItems.map((article, idx) => (
//                   <motion.div
//                     key={article.id}
//                     initial={{ opacity: 0, y: 10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ delay: idx * 0.1 }}
//                     className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition-all group cursor-pointer"
//                   >
//                     <div className="relative h-56 bg-gradient-to-br from-slate-200 to-slate-300 overflow-hidden">
//                       <img
//                         src={article.image}
//                         alt={article.title}
//                         className="w-full h-full object-cover group-hover:scale-105 transition-transform"
//                       />
//                       <div className="absolute top-4 left-4">
//                         <span className="inline-block bg-emerald-600 text-white px-3 py-1 rounded-lg text-xs font-semibold shadow-lg">
//                           {article.category}
//                         </span>
//                       </div>
//                     </div>
//                     <div className="p-6">
//                       <h3 className="text-lg font-bold text-slate-900 mb-3 line-clamp-2 group-hover:text-emerald-600 transition-colors">
//                         {article.title}
//                       </h3>
//                       <p className="text-slate-600 text-sm mb-4 line-clamp-2">{article.excerpt}</p>
//                       <div className="flex items-center justify-between pt-4 border-t border-slate-200">
//                         <div className="flex items-center gap-2">
//                           <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 font-bold text-xs">
//                             M
//                           </div>
//                           <span className="text-xs font-semibold text-slate-600">{article.source}</span>
//                         </div>
//                         <span className="text-xs text-slate-500">{article.date}</span>
//                       </div>
//                     </div>
//                   </motion.div>
//                 ))}
//               </motion.div>
//             </motion.div>
//           </div>
//           )}
//         </main>
//       </div>

//       {/* FLOATING AI CHAT BUTTON */}
//       <motion.button
//         whileHover={{ scale: 1.1 }}
//         whileTap={{ scale: 0.95 }}
//         onClick={() => setChatOpen(!chatOpen)}
//         className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-600 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow z-40 border border-emerald-400"
//       >
//         {chatOpen ? <X size={24} /> : <MessageCircle size={24} />}
//       </motion.button>

//       {/* AI CHAT MODAL */}
//       <AnimatePresence>
//         {chatOpen && (
//           <motion.div
//             initial={{ opacity: 0, y: 20, scale: 0.95 }}
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             exit={{ opacity: 0, y: 20, scale: 0.95 }}
//             transition={{ duration: 0.3 }}
//             className="fixed bottom-24 right-8 w-96 bg-white rounded-2xl shadow-2xl overflow-hidden z-50 border border-slate-100"
//           >
//             {/* CHAT HEADER */}
//             <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 px-6 py-4 text-white">
//               <h3 className="text-lg font-bold">MULIA Assistant</h3>
//               <p className="text-emerald-100 text-sm">AI-powered knowledge center</p>
//             </div>

//             {/* CHAT MESSAGES */}
//             <div className="h-80 overflow-y-auto flex flex-col p-6 space-y-4 bg-slate-50">
//               {chatMessages.map((msg, idx) => (
//                 <motion.div
//                   key={idx}
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
//                 >
//                   <div
//                     className={`max-w-xs px-4 py-3 rounded-2xl text-sm leading-relaxed ${
//                       msg.type === 'user'
//                         ? 'bg-emerald-500 text-white rounded-br-none'
//                         : 'bg-white text-slate-900 rounded-bl-none border border-slate-200'
//                     }`}
//                   >
//                     {msg.text}
//                   </div>
//                 </motion.div>
//               ))}
//             </div>

//             {/* CHAT INPUT */}
//             <div className="border-t border-slate-200 p-4 bg-white space-y-3">
//               <div className="flex gap-3">
//                 <input
//                   type="text"
//                   placeholder="Ketik pertanyaan Anda..."
//                   value={chatInput}
//                   onChange={(e) => setChatInput(e.target.value)}
//                   onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
//                   className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
//                 />
//                 <motion.button
//                   whileHover={{ scale: 1.05 }}
//                   whileTap={{ scale: 0.95 }}
//                   onClick={handleSendMessage}
//                   className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl p-2 transition-colors"
//                 >
//                   <Send size={20} />
//                 </motion.button>
//               </div>
//               <p className="text-xs text-slate-500 text-center">Powered by MULIA AI Knowledge Graph</p>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }
