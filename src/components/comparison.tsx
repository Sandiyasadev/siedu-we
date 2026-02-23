"use client";

import { motion } from "framer-motion";
import { X, Check, TrendingUp, TrendingDown } from "lucide-react";

const oldWayPainPoints = [
  {
    title: "Kehilangan 30%+ Leads Baru",
    description: "Karena Slow Respond dan kabur ke kompetitor",
  },
  {
    title: "Buang 120+ jam per bulan",
    description: "Menjawab pertanyaan yang sama dan leads yang ghosting",
  },
  {
    title: "Ribet training admin baru",
    description: "Terlalu banyak informasi dan SOP untuk tim admin",
  },
  {
    title: "Data Pelanggan yang berantakan",
    description: "Hilang potensi ratusan juta per bulan dari CRM dan remarketing",
  },
];

const newWayBenefits = [
  {
    title: "Respon Pintar, Instant, 24/7",
    description: "Langsung layani pelanggan saat mereka siap beli",
  },
  {
    title: "Filter Ribuan Chat dengan AI",
    description: "AI menjawab pertanyaan umum, menghemat waktu admin",
  },
  {
    title: "Closing Rate Melonjak 30%+",
    description: "Dengan Automatic AI Follow-up",
  },
  {
    title: "Training AI hanya dalam 10 menit",
    description: "Dashboard yang mudah dan intuitif",
  },
  {
    title: "All-in-One Dashboard",
    description: "Omnichannel, CRM, dan AI Agent Platform",
  },
];

export function Comparison() {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            Transformasi Customer Service Anda
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Lihat perbedaan antara cara tradisional dengan AI-powered solution
          </p>
        </motion.div>

        {/* Comparison Cards */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Old Way */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="bg-gradient-to-b from-red-50 to-white rounded-3xl p-8 md:p-10 border border-red-100">
              {/* Header */}
              <div className="text-center mb-8">
                <div className="inline-block px-4 py-1.5 rounded-full bg-red-100 text-red-600 font-semibold text-sm mb-4">
                  Cara Lama
                </div>
                <div className="flex items-center justify-center gap-2 text-red-500">
                  <span className="text-sm font-medium">Cost per transaksi</span>
                  <span className="text-2xl font-bold">Rp150K</span>
                  <span className="flex items-center text-sm font-semibold bg-red-500 text-white px-2 py-0.5 rounded">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    35%
                  </span>
                </div>
              </div>

              {/* Illustration placeholder */}
              <div className="bg-white rounded-2xl p-6 mb-8 border-2 border-dashed border-red-200">
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                        <X className="w-4 h-4 text-red-500" />
                      </div>
                      <div className="flex-1 h-3 bg-red-50 rounded" />
                      <div className="text-xs text-red-400">30+ min</div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 text-center">
                  <span className="text-sm text-red-400">Slow Response</span>
                </div>
              </div>

              {/* Pain Points */}
              <div className="space-y-5">
                {oldWayPainPoints.map((point, index) => (
                  <div key={index} className="flex gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-red-100 flex items-center justify-center mt-0.5">
                      <X className="w-4 h-4 text-red-500" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-text-primary">
                        {point.title}
                      </h4>
                      <p className="text-sm text-text-secondary mt-0.5">
                        {point.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* New Way */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="bg-gradient-to-b from-primary-light to-white rounded-3xl p-8 md:p-10 border border-primary/20">
              {/* Header */}
              <div className="text-center mb-8">
                <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
                  Cara Baru
                </div>
                <div className="flex items-center justify-center gap-2 text-primary">
                  <span className="text-sm font-medium">Cost per transaksi</span>
                  <span className="text-2xl font-bold">Rp40K</span>
                  <span className="flex items-center text-sm font-semibold bg-primary text-white px-2 py-0.5 rounded">
                    <TrendingDown className="w-4 h-4 mr-1" />
                    73%
                  </span>
                </div>
              </div>

              {/* Illustration placeholder */}
              <div className="bg-white rounded-2xl p-6 mb-8 border-2 border-dashed border-primary/30">
                <div className="flex items-center justify-center gap-4 mb-4">
                  <div className="text-center">
                    <div className="w-12 h-12 mx-auto bg-primary/10 rounded-xl flex items-center justify-center mb-1">
                      <span className="text-xs font-bold text-primary">24/7</span>
                    </div>
                    <span className="text-xs text-gray-500">Fast Response</span>
                  </div>
                  <div className="text-2xl font-bold text-primary">AI +</div>
                  <div className="text-center">
                    <div className="w-12 h-12 mx-auto bg-primary/10 rounded-xl flex items-center justify-center mb-1">
                      <span className="text-xs font-bold text-primary">Human</span>
                    </div>
                    <span className="text-xs text-gray-500">Human Agent</span>
                  </div>
                </div>
                <div className="flex items-center justify-between px-4 py-2 bg-primary/5 rounded-lg">
                  <span className="text-sm text-gray-500">Conversion Rate</span>
                  <span className="text-sm font-bold text-primary">Meningkat 30%</span>
                </div>
              </div>

              {/* Benefits */}
              <div className="space-y-5">
                {newWayBenefits.map((point, index) => (
                  <div key={index} className="flex gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                      <Check className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-text-primary">
                        {point.title}
                      </h4>
                      <p className="text-sm text-text-secondary mt-0.5">
                        {point.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
