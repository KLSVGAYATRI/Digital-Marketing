import React from "react";
import { motion } from "framer-motion";
import { Server, Globe, Database } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DataAnalyticsSection() {
  const features = [
    {
      title: "Backend Development",
      icon: <Server className="w-8 h-8 text-blue-700" />,
      desc: "Build scalable REST APIs and server-side logic using Flask and Django — the two dominant Python web frameworks trusted by industry.",
      gradient: "from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20"
    },
    {
      title: "Frontend Engineering",
      icon: <Globe className="w-8 h-8 text-blue-700" />,
      desc: "Craft responsive, component-driven user interfaces with React.js and modern JavaScript (ES6+), consuming the APIs you build.",
      gradient: "from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20"
    },
    {
      title: "Database & Deployment",
      icon: <Database className="w-8 h-8 text-blue-700" />,
      desc: "Design relational and NoSQL schemas with MySQL and MongoDB, manage migrations via ORM, and ship to production using Docker and cloud platforms.",
      gradient: "from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20"
    }
  ];

  return (
    <section id="analytics-core" className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Master Full Stack Python Pillars</h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Our curriculum is built on the three essential layers of modern Python-powered web development.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className={`h-full border-none shadow-md bg-gradient-to-br ${feature.gradient}`}>
                <CardHeader>
                  <div className="bg-white/60 dark:bg-white/10 w-14 h-14 rounded-xl flex items-center justify-center mb-4 shadow-sm">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl text-slate-800 dark:text-slate-100">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 dark:text-slate-300">
                    {feature.desc}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}