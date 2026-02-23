"use client";

import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";

const pricingPlans = [
  {
    name: "Pro",
    price: "1.499k",
    period: "per month",
    description: "Setara 1-2 Admin Tambahan",
    features: [
      "3.000 Maximum Active Users",
      "5 Human Agents",
      "Unlimited AI Agents",
      "Unlimited Inboxes",
      "15.000 AI Responses",
      "SieduAI Advanced AI Models",
      "Complete Documentation",
      "Free App Training",
      "Free Support",
    ],
    cta: "Coba Sekarang",
    highlighted: false,
  },
  {
    name: "Business",
    price: "3.799K",
    period: "per month",
    description: "Setara 3-5 Admin Tambahan",
    features: [
      "10.000 Maximum Active Users",
      "7 Human Agents",
      "Unlimited AI Agents",
      "Unlimited Inboxes",
      "50.000 AI Responses",
      "SieduAI Advanced AI Models",
      "Free Onboarding and Setup",
      "Dedicated Support",
      "Complete Documentation",
      "OpenAPI Access",
      "Free App Training",
    ],
    cta: "Mulai Sekarang",
    highlighted: true,
    badge: "Popular",
  },
  {
    name: "Enterprise",
    price: "5.799K",
    period: "per month",
    description: "Setara 7-10 Admin Tambahan",
    features: [
      "30.000 Maximum Active Users",
      "10 Human Agents",
      "Unlimited AI Agents",
      "Unlimited Inboxes",
      "150.000 AI Responses",
      "SieduAI Advanced AI Models",
      "Free Onboarding and Setup",
      "Dedicated Support",
      "Complete Documentation",
      "OpenAPI Access",
      "Free App Training",
      "SLA Management",
    ],
    cta: "Hubungi Sales",
    highlighted: false,
  },
  {
    name: "Custom",
    price: "Talk to Sales",
    period: "",
    description: "Setara 20-30 Admin Tambahan",
    features: [
      "Custom Maximum Active Users",
      "Custom Human Agents",
      "Unlimited AI Agents",
      "Unlimited Inboxes",
      "Custom AI Responses",
      "SieduAI Advanced AI Models",
      "Enterprise Onboarding and Setup",
      "Dedicated Support",
      "Complete Documentation",
      "Open API Access",
      "24/7 On Call Support",
    ],
    cta: "Kontak Kami",
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-20 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            Pricing Plans
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Pilih paket yang sesuai dengan kebutuhan bisnis Anda
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative bg-white rounded-2xl p-6 ${
                plan.highlighted
                  ? "shadow-xl ring-2 ring-primary scale-105 z-10"
                  : "shadow-md"
              }`}
            >
              {/* Popular Badge */}
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary text-white text-sm font-semibold">
                    <Star className="w-3 h-3" />
                    {plan.badge}
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-6">
                <h3
                  className={`text-xl font-bold mb-2 ${
                    plan.highlighted ? "text-primary" : "text-text-primary"
                  }`}
                >
                  {plan.name}
                </h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-text-primary">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-sm text-text-secondary">
                      {plan.period}
                    </span>
                  )}
                </div>
                <p className="text-sm text-text-secondary mt-2">
                  {plan.description}
                </p>
              </div>

              {/* Features */}
              <div className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-2">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                      <Check className="w-3 h-3 text-green-600" />
                    </div>
                    <span className="text-sm text-text-secondary">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <button
                className={`w-full py-3 rounded-full font-semibold transition-all duration-200 ${
                  plan.highlighted
                    ? "bg-primary text-white hover:bg-primary-hover shadow-md hover:shadow-lg"
                    : "bg-gray-100 text-text-primary hover:bg-gray-200"
                }`}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>

        {/* FAQ Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-text-secondary">
            Punya pertanyaan?{" "}
            <a href="#contact" className="text-primary font-semibold hover:underline">
              Lihat FAQ atau Hubungi Kami
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
