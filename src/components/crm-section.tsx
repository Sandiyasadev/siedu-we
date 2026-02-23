"use client";

import { motion } from "framer-motion";
import { Rocket, MessageCircle, Users, Package, ArrowRight, Megaphone, User } from "lucide-react";

const crmFeatures = [
  {
    icon: Package,
    title: "Order Management",
    description: "Kelola pesanan dari berbagai channel dalam satu tempat",
  },
  {
    icon: Users,
    title: "CRM Boards",
    description: "Visual pipeline untuk track customer journey",
  },
  {
    icon: Megaphone,
    title: "Marketing Automation",
    description: "Automated campaigns berdasarkan customer behavior",
  },
  {
    icon: User,
    title: "Customer Profile",
    description: "360° view dari setiap customer interaction",
  },
];

export function CRMSection() {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
            <Rocket className="w-4 h-4" />
            Solusi AI + Omnichannel CRM Lengkap
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            Kelola Semua Pelanggan Anda{" "}
            <span className="gradient-text">Di Satu Dashboard</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Tidak perlu pusing dengan puluhan platform berbeda. AI Agent anda
            bisa melayani setiap pelanggan anda di satu Omnichannel CRM Dashboard.
          </p>
        </motion.div>

        {/* CRM Boards Feature */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-2 gap-12 items-center mb-20"
        >
          <div>
            <h3 className="text-3xl font-bold text-text-primary mb-4">
              CRM Boards
            </h3>
            <p className="text-lg text-text-secondary mb-6">
              Tingkatkan Loyalitas Pelanggan, Biarkan AI Membedah Ribuan Data
              Customer Anda Untuk Mendapatkan Insight Bisnis.
            </p>
            <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white hover:bg-primary-hover transition-all duration-200 font-semibold shadow-md hover:shadow-lg">
              Lihat CRM Boards
              <ArrowRight className="w-5 h-5" />
            </button>

            {/* Feature Tabs */}
            <div className="mt-8 space-y-3">
              {crmFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-text-primary">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-text-secondary">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="relative">
            <div className="bg-gradient-to-br from-primary-light to-white rounded-3xl p-8 shadow-xl">
              {/* Kanban Board Preview */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="p-4 border-b">
                  <h4 className="font-semibold text-text-primary">
                    Sales Pipeline
                  </h4>
                </div>
                <div className="p-4">
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      {
                        title: "Canvassing",
                        color: "bg-red-100",
                        textColor: "text-red-600",
                        count: 12,
                      },
                      {
                        title: "New Leads",
                        color: "bg-yellow-100",
                        textColor: "text-yellow-600",
                        count: 8,
                      },
                      {
                        title: "Meeting Schedule",
                        color: "bg-green-100",
                        textColor: "text-green-600",
                        count: 5,
                      },
                    ].map((column) => (
                      <div key={column.title}>
                        <div
                          className={`${column.color} rounded-lg px-3 py-2 mb-2`}
                        >
                          <span
                            className={`text-xs font-semibold ${column.textColor}`}
                          >
                            {column.title}
                          </span>
                        </div>
                        <div className="space-y-2">
                          {[1, 2].map((card) => (
                            <div
                              key={card}
                              className="bg-white border rounded-lg p-3 shadow-sm"
                            >
                              <div className="h-2 bg-gray-100 rounded mb-2" />
                              <div className="h-2 bg-gray-100 rounded w-2/3" />
                              <div className="mt-2 flex items-center gap-2">
                                <div className="w-5 h-5 rounded-full bg-primary/20" />
                                <div className="h-2 bg-gray-100 rounded w-1/2" />
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="mt-2 text-center">
                          <span className="text-xs text-gray-400">
                            {column.count} items
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating AI Agent Card */}
              <div className="absolute -top-4 -left-4 bg-white rounded-xl shadow-lg p-4 border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-text-primary">
                      AI Agent
                    </p>
                    <p className="text-xs text-gray-500">Last Trained: 12:18</p>
                  </div>
                </div>
              </div>

              {/* Floating Stats */}
              <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-lg p-4 border">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-text-primary">+24%</p>
                    <p className="text-xs text-gray-500">Conversion</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* All-in-One CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-primary-light to-white rounded-3xl p-8 md:p-16 text-center"
        >
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-text-primary mb-4">
            Bukan Hanya Chat Ini adalah Super Hub Layanan Bisnis Anda{" "}
            <span className="gradient-text">All-in-One</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto mb-8">
            Lupakan software terpisah yang mahal dan sulit disatukan. Kami
            menyediakan semua fitur andalan Omnichannel, CRM, Ticketing, AI Agent
            Builder, dan lain-lain di satu dashboard SieduAI.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-primary text-white hover:bg-primary-hover transition-all duration-200 font-semibold shadow-lg hover:shadow-xl">
              <MessageCircle className="w-5 h-5" />
              Konsultasi Dengan Kami
            </button>
            <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-text-primary hover:bg-gray-50 transition-all duration-200 font-semibold shadow-md hover:shadow-lg border border-gray-200">
              Daftar Sekarang
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TrendingUp({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
      />
    </svg>
  );
}
