"use client";

import { motion } from "framer-motion";
import { Bot, Zap, Link, Users, GitBranch, Clock, Ticket, TrendingUp } from "lucide-react";

const features = [
  {
    icon: Bot,
    color: "bg-blue-500",
    title: "Simple AI Builder",
    description:
      "Buat agent AI yang powerful tanpa coding, hanya dalam 5 menit, seperti memberi instruksi kepada Admin CS.",
  },
  {
    icon: Zap,
    color: "bg-purple-500",
    title: "Knowledge Source",
    description:
      "Copy-Paste SOP dan informasi bisnis Anda agar AI dapat menjawab pertanyaan khusus dengan akurat.",
  },
  {
    icon: Link,
    color: "bg-green-500",
    title: "API Integration",
    description:
      "Integrasikan dengan berbagai API untuk cek ongkir, booking appointment, dan kebutuhan bisnis lainnya.",
  },
];

const advancedFeatures = [
  {
    icon: Users,
    color: "bg-blue-500",
    title: "Multiple Specialized Agents",
    description:
      "Buat AI agent khusus untuk sales, support, billing, atau department lain. Masing-masing dengan knowledge base sendiri.",
  },
  {
    icon: GitBranch,
    color: "bg-purple-500",
    title: "Visual Flow Designer",
    description:
      "Drag-and-drop interface untuk membuat conversation flow. Tidak perlu coding sama sekali.",
  },
  {
    icon: Clock,
    color: "bg-green-500",
    title: "AI Working Hours",
    description:
      "Anda bisa mengatur jam kerja, jadi 9-5 diberikan ke Agent Manusia, dan diluar jam kerja diberikan ke AI Agent.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* AI Builder Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-32"
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
              <Bot className="w-4 h-4" />
              Advanced AI Agent Builder
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
              Buat AI Agent dalam{" "}
              <span className="gradient-text">5 menit</span>
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Kelola semua interaksi customer dengan agent AI yang mudah dibuat.
              Latih dengan data Anda dan integrasikan ke berbagai sistem.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div
                  className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center mb-4`}
                >
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-2">
                  {feature.title}
                </h3>
                <p className="text-text-secondary">{feature.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Dashboard Preview */}
          <div className="mt-12 bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-200">
            <div className="grid md:grid-cols-2">
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <h3 className="text-2xl font-bold text-text-primary mb-4">
                  Dashboard AI Agent
                </h3>
                <p className="text-text-secondary mb-6">
                  Pantau performa AI agent Anda, lihat conversation history, dan
                  optimize response dengan mudah dari satu dashboard.
                </p>
                <ul className="space-y-3">
                  {[
                    "Real-time analytics",
                    "Conversation insights",
                    "Auto-training suggestions",
                    "Performance metrics",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                      </div>
                      <span className="text-text-secondary">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-gradient-to-br from-primary-light to-white p-8 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-4 bg-white rounded-2xl shadow-lg flex items-center justify-center">
                    <Bot className="w-12 h-12 text-primary" />
                  </div>
                  <p className="text-sm text-gray-500">AI Agent Preview</p>
                  <p className="text-xs text-gray-400 mt-1">
                    Trained & Ready
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Multi AI Agent & Flow Builder Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-32"
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100 text-blue-600 font-semibold text-sm mb-4">
              <GitBranch className="w-4 h-4" />
              New Feature
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
              Multi AI Agent &{" "}
              <span className="gradient-text">Flow Builder</span>
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Buat alur percakapan yang kompleks dengan mudah. Arahkan customer
              ke AI agent yang tepat atau human agent berdasarkan kebutuhan
              mereka.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {advancedFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div
                  className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center mb-4`}
                >
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-2">
                  {feature.title}
                </h3>
                <p className="text-text-secondary">{feature.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Flow Builder Preview */}
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-200">
            <div className="p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-bold text-text-primary mb-4">
                    Visual Flow Designer
                  </h3>
                  <p className="text-text-secondary mb-6">
                    Desain conversation flow dengan drag-and-drop. Buat branching
                    logic, conditions, dan actions tanpa coding.
                  </p>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                        <span className="text-xs font-bold text-blue-600">3X</span>
                      </div>
                      <span className="text-gray-600">Faster Routing</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
                        <span className="text-xs font-bold text-green-600">85%</span>
                      </div>
                      <span className="text-gray-600">Auto Resolved</span>
                    </div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-primary-light to-white rounded-2xl p-6">
                  <div className="space-y-4">
                    <div className="bg-blue-500 text-white rounded-lg p-3 text-sm text-center">
                      Start point
                    </div>
                    <div className="flex justify-center">
                      <div className="w-0.5 h-4 bg-gray-300" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-yellow-400 rounded-lg p-3 text-sm text-center text-white">
                        Condition A
                      </div>
                      <div className="bg-green-400 rounded-lg p-3 text-sm text-center text-white">
                        Condition B
                      </div>
                    </div>
                    <div className="flex justify-center">
                      <div className="w-0.5 h-4 bg-gray-300" />
                    </div>
                    <div className="bg-primary text-white rounded-lg p-3 text-sm text-center">
                      AI Agent
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Ticketing & Sales Pipeline Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 text-purple-600 font-semibold text-sm mb-4">
              <Ticket className="w-4 h-4" />
              Advanced Feature
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
              Ticketing System &{" "}
              <span className="gradient-text">Sales Pipeline</span>
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Kelola semua interaksi customer dengan agent AI yang terintegrasi
              dengan sistem ticketing dan sales pipeline.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl p-6 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Ticket className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-text-primary">
                  Ticketing System
                </h3>
              </div>
              <p className="text-text-secondary mb-4">
                Track dan manage customer issues dengan sistem ticketing yang
                terintegrasi.
              </p>
              <div className="bg-red-50 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-red-500">0</p>
                  <p className="text-sm text-gray-500">Missed Tickets</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">All caught up!</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl p-6 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-text-primary">
                  Sales Pipeline
                </h3>
              </div>
              <p className="text-text-secondary mb-4">
                Monitor sales progress dan conversion rate dari setiap stage.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 rounded-full" style={{ width: "75%" }} />
                  </div>
                  <span className="text-sm font-semibold text-green-600">75%</span>
                </div>
                <p className="text-xs text-gray-500">Conversion Rate</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
