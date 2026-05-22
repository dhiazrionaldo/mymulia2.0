"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { UtensilsCrossedIcon, CalendarDaysIcon } from "lucide-react";
import { motion } from "framer-motion";

export function CanteenMenu () {
  // Data menu diadaptasi dari format gambar Anda
  const daftarMenuMingguan = [
    {
      id: 1,
      hari: "Senin",
      tanggal: "04/05/2026",
      items: ["Nasi Putih", "Telur Kecap", "Sayur Nangka", "Bakwan Sayur", "Tempe Teri", "Sambel", "Buah", "Krupuk"],
    },
    {
      id: 2,
      hari: "Selasa",
      tanggal: "05/05/2026",
      items: ["Nasi Putih", "Ayam Goreng", "Tahu Goreng", "Bakwan Sayur", "Sayur Asem", "Sambel", "Buah", "Krupuk"],
    },
    {
      id: 3,
      hari: "Rabu",
      tanggal: "06/05/2026",
      items: ["Nasi Putih", "Ikan Goreng Asam Pedas", "Tumis Sayuran", "Tahu Goreng", "Tempe Goreng", "Sambel", "Buah", "Krupuk"],
    },
    {
      id: 4,
      hari: "Kamis",
      tanggal: "07/05/2026",
      items: ["Nasi Putih", "Soto Daging", "Telur 1/2", "Bakwan Sayur", "Tempe Goreng", "Sambel", "Buah", "Krupuk"],
    },
    {
      id: 5,
      hari: "Jumat",
      tanggal: "08/05/2026",
      items: ["Nasi Putih", "Ayam Goreng Kremes", "Sayur Sop", "Mie Goreng", "Tahu Goreng", "Sambel", "Buah", "Krupuk"],
    },
    {
      id: 6,
      hari: "Sabtu",
      tanggal: "09/05/2026",
      items: ["Nasi Goreng Spesial", "Telur Ceplok", "Ayam Suwir", "Acar", "Kerupuk Udang", "-", "-", "-"],
    },
    {
      id: 7,
      hari: "Minggu",
      tanggal: "10/05/2026",
      items: ["Libur / Tidak Ada Menu", "-", "-", "-", "-", "-", "-", "-"],
    },
  ];

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="w-full flex items-center justify-center p-4 mx-auto gap-2 bg-white text-emerald-600 hover:bg-slate-100 font-semibold shadow-sm">
          <UtensilsCrossedIcon size={18} /> Menu Mingguan
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[500px] p-6">
        <DialogHeader>
          <DialogTitle className="text-center text-xl text-emerald-600 font-bold">
            Jadwal Menu Kantin
          </DialogTitle>
          <DialogDescription className="text-center">
            Geser untuk melihat menu dari hari Senin - Minggu.
          </DialogDescription>
        </DialogHeader>

        <div className="flex justify-center mt-2 mb-2">
          {/* Ukuran carousel diperlebar sedikit agar list menu tidak sempit */}
          <Carousel className="w-[85%] max-w-[350px]">
            <CarouselContent>
              {daftarMenuMingguan.map((menu) => (
                <CarouselItem key={menu.id}>
                  <div className="p-1 h-full">
                    <div className="flex flex-col h-full rounded-xl border border-emerald-100 bg-emerald-50/30 p-5 shadow-sm">
                      
                      {/* Header Tanggal & Hari */}
                      <div className="flex flex-col items-center border-b border-emerald-200 pb-3 mb-3">
                        <CalendarDaysIcon className="w-8 h-8 text-emerald-500 mb-2" />
                        <h4 className="text-xl font-extrabold text-emerald-700 uppercase tracking-wider">{menu.hari}</h4>
                        <p className="text-sm text-emerald-600 font-medium">{menu.tanggal}</p>
                      </div>

                      {/* List Makanan */}
                      <div className="flex-1 flex flex-col justify-center">
                        <ul className="space-y-1.5 text-center">
                          {menu.items.map((item, index) => (
                            <li 
                              key={index} 
                              className={`text-sm ${
                                index === 0 ? "font-bold text-slate-800" : // Nasi biasanya di awal
                                index === 1 || index === 2 ? "font-semibold text-emerald-700" : // Lauk utama
                                "text-slate-600" // Pendamping
                              }`}
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            
            {/* Tombol Navigasi dengan style seragam */}
            <CarouselPrevious className="-left-8 lg:-left-12 bg-white text-emerald-600 border-emerald-200 hover:bg-emerald-100 shadow-sm" />
            <CarouselNext className="-right-8 lg:-right-12 bg-white text-emerald-600 border-emerald-200 hover:bg-emerald-100 shadow-sm" />
          </Carousel>
        </div>
      </DialogContent>
    </Dialog>
  );
}