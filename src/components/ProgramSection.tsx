import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, Code2, Award, Layers } from "lucide-react";

const topics = [
  // Phase 1: Foundations (0–30 Hours)
  "Digital Marketing Introduction & Foundations - 7 Hrs",
  "HTML & CSS - 7 Hrs",
  "WordPress Website Creation & Optimization - 7 Hrs",
  "Canva Design for Marketing Creatives - 7 Hrs",
  "Basics of SEO - 7 Hrs",
  // Phase 2: SEO & Organic Growth (30–70 Hours)
  "On-Page SEO & Technical SEO - 7 Hrs",
  "Off-Page SEO & Link Building - 7 Hrs",
  "Keyword Research & Competitor Analysis - 7 Hrs",
  "Blogging & Content Strategy - 7 Hrs",
  "YouTube Marketing & Video Trends - 7 Hrs",
  // Phase 3: Paid Advertising (70–110 Hours)
  "Google Ads — Search & Display Campaigns - 7 Hrs",
  "Cost Per Click (CPC) & Bidding Strategies - 7 Hrs",
  "Facebook & Instagram Ads - 7 Hrs",
  "Performance Marketing & Lead Generation - 7 Hrs",
  // Phase 4: Social Media & Branding (110–140 Hours)
  "Social Media Marketing (SMM) - 7 Hrs",
  "Influencer Marketing Strategies - 7 Hrs",
  "Content Marketing & Copywriting - 7 Hrs",
  "Online Reputation Management - 7 Hrs",
  // Phase 5: Advanced & Analytics (140–160 Hours)
  "Email Marketing & Automation - 7 Hrs",
  "Web Analytics & Google Analytics - 7 Hrs",
  "Affiliate Marketing & E-commerce Marketing - 7 Hrs",
];

const tools = [
  "Google Ads",
  "Google Analytics",
  "Facebook Ads Manager",
  "WordPress",
  "Canva",
  "SEMrush / Ahrefs",
  "Mailchimp",
  "HubSpot",
  "Google Search Console",
  "Meta Business Suite",
  "YouTube Studio",
  "Google Tag Manager",
  "Hootsuite",
  "Hotjar",
];

const durations = [
  
  { label: "160 Hours", desc: "Structured 5-Phase Curriculum", color: "border-blue-200 bg-blue-50", accent: "text-blue-600" },
];

interface Props { onApply: () => void; }

export default function ProgramSection({ onApply }: Props) {
  return (
    <section id="program" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">160-Hour Digital Marketing Program</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            A structured, hands-on curriculum designed to build real-world marketing skills. Includes AICTE Certification and 100% placement support.
          </p>
        </motion.div>

        {/* Duration options */}
        <div className={`grid ${durations.length === 1 ? 'grid-cols-1' : 'sm:grid-cols-2'} gap-5 mb-12 max-w-4xl mx-auto`}>
          {durations.map((d, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-2xl border-2 p-6 ${d.color} shadow-sm`}
            >
              <div className={`text-2xl font-extrabold mb-1 ${d.accent}`}>{d.label}</div>
              <div className="text-sm text-slate-500">{d.desc}</div>
              <button
                onClick={onApply}
                className="mt-4 w-full py-2 rounded-xl text-sm font-semibold transition-all bg-blue-600 text-white hover:bg-blue-700"
              >
                Apply Now
              </button>
            </motion.div>
          ))}
        </div>

        {/* Info row */}
        <div className="grid sm:grid-cols-3 gap-5 mb-12">
          {[
            { icon: <Clock className="w-5 h-5 text-blue-600" />, bg: "bg-blue-100", title: "Flexible Timing", desc: "Weekday & weekend batches" },
            { icon: <Award className="w-5 h-5 text-green-600" />, bg: "bg-green-100", title: "AICTE Certification", desc: "Government recognized certificate" },
            { icon: <Layers className="w-5 h-5 text-purple-600" />, bg: "bg-purple-100", title: "Online + Mentorship", desc: "Live sessions with industry experts" },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i }}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex items-start gap-4"
            >
              <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center shrink-0`}>
                {item.icon}
              </div>
              <div>
                <div className="font-semibold text-slate-900 text-sm">{item.title}</div>
                <div className="text-slate-500 text-xs mt-0.5">{item.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Topics + Tools */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Topics */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-28 h-28 bg-blue-50 rounded-bl-full" />
            <h3 className="text-xl font-bold text-slate-900 mb-6">What You Will Learn</h3>
            <ul className="space-y-3">
              {topics.map((topic, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 + i * 0.04 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                  <span className="text-slate-700 text-sm">{topic}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Tools */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-28 h-28 bg-purple-50 rounded-bl-full" />
            <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Code2 className="w-5 h-5 text-blue-600" />
              Tools & Platforms
            </h3>
            <p className="text-slate-500 text-sm mb-6">
              Hands-on experience with industry-standard marketing tools used by top agencies and brands.
            </p>
            <div className="flex flex-wrap gap-3">
              {tools.map((tool, i) => (
                <motion.span
                  key={tool}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.04 * i }}
                  className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-sm font-medium text-slate-700 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700 transition-colors cursor-default"
                >
                  {tool}
                </motion.span>
              ))}
            </div>

            <div className="mt-8 p-4 bg-blue-50 rounded-xl border border-blue-100">
              <p className="text-sm text-blue-800 font-medium">
                No paid software required — most tools offer free tiers or trial plans. Just a browser and ambition.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}