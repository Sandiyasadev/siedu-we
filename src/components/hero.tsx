"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen gradient-bg pt-20 md:pt-24">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-24 pb-20">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-primary/20">
            <svg
              className="w-4 h-4 text-primary"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-sm font-medium text-primary">
              Indonesia&apos;s No.1 AI Agent for Business
            </span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center max-w-4xl mx-auto mb-6"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-text-primary leading-tight">
            Hemat Waktu, Biaya, dan Scale Up Bisnis anda{" "}
            <span className="gradient-text">10X</span> dengan AI Agent
            Ecosystem
          </h1>
        </motion.div>

        {/* Sub-headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center max-w-3xl mx-auto mb-10"
        >
          <p className="text-lg md:text-xl text-text-secondary">
            Jawab semua pertanyaan customer, closing penjualan otomatis 24/7,
            dan optimalkan operasional bisnis anda dengan SieduAI
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-primary text-white hover:bg-primary-hover transition-all duration-200 font-semibold text-lg shadow-lg hover:shadow-xl">
            <MessageCircle className="w-5 h-5" />
            Konsultasi Dengan Kami
          </button>
          <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-text-primary hover:bg-gray-50 transition-all duration-200 font-semibold text-lg shadow-md hover:shadow-lg border border-gray-200">
            Daftar Sekarang
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="relative bg-white rounded-t-2xl shadow-2xl border border-gray-200 overflow-hidden">
            {/* Browser-like header */}
            <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 border-b">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="flex-1 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-1 bg-white rounded-md text-sm text-gray-500">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                  siedu.ai/dashboard
                </div>
              </div>
            </div>

            {/* Dashboard placeholder */}
            <div className="p-6 md:p-8">
              <div className="aspect-video bg-gradient-to-br from-primary-light to-white rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 bg-primary/10 rounded-2xl flex items-center justify-center">
                    <MessageCircle className="w-10 h-10 text-primary" />
                  </div>
                  <p className="text-text-secondary font-medium">
                    Omnichannel Dashboard Preview
                  </p>
                  <p className="text-sm text-gray-400 mt-1">
                    Chat, CRM, AI Agent dalam satu tempat
                  </p>
                </div>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                {[
                  { label: "Total Chats", value: "2,847", change: "+12%" },
                  { label: "Resolved", value: "94.5%", change: "+5%" },
                  { label: "Avg Response", value: "0.8s", change: "-85%" },
                  { label: "Active Agents", value: "12", change: "+3" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="p-4 bg-gray-50 rounded-xl"
                  >
                    <p className="text-sm text-gray-500">{stat.label}</p>
                    <div className="flex items-end justify-between mt-1">
                      <p className="text-2xl font-bold text-text-primary">
                        {stat.value}
                      </p>
                      <span
                        className={`text-sm font-medium ${
                          stat.change.startsWith("+")
                            ? "text-accent-green"
                            : "text-accent-red"
                        }`}
                      >
                        {stat.change}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
