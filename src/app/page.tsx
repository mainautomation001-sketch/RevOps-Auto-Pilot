"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ShieldCheck, Eye, Lock, Activity, FileText } from "lucide-react";

export default function Home() {
  const features = [
    {
      title: "Agent Identity",
      description: "Cryptographically scoped credentials binding agents to owners and purposes.",
      icon: <Lock className="w-6 h-6 text-brand-400" />,
    },
    {
      title: "Policy Enforcement",
      description: "Runtime evaluation of every tool call against deterministic rules and LLM interpretation.",
      icon: <ShieldCheck className="w-6 h-6 text-brand-400" />,
    },
    {
      title: "Immutable Audit",
      description: "Cryptographically signed, WORM-compliant storage for regulatory evidence.",
      icon: <Eye className="w-6 h-6 text-brand-400" />,
    },
    {
      title: "Anomaly Detection",
      description: "Real-time flagging of behavioral deviations from established agent baselines.",
      icon: <Activity className="w-6 h-6 text-brand-400" />,
    },
    {
      title: "Compliance Reporting",
      description: "Pre-formatted, evidence-quality reports for FINRA, SEC, HIPAA, SOX, and EU AI Act.",
      icon: <FileText className="w-6 h-6 text-brand-400" />,
    },
  ];

  return (
    <div className="flex-1 bg-background flex flex-col relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-brand-500/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none" />

      {/* Navigation */}
      <header className="px-8 py-6 flex justify-between items-center border-b border-border z-10 bg-background/50 backdrop-blur-md sticky top-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center">
            <ShieldCheck className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight">Fides</span>
        </div>
        <div className="flex gap-4">
          <Link href="/dashboard" className="text-sm font-medium hover:text-brand-400 transition-colors py-2">
            Sign In
          </Link>
          <Link
            href="/dashboard"
            className="text-sm font-medium bg-white text-black px-4 py-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            Go to Dashboard
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-24 z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 text-brand-400 text-sm font-medium mb-8 border border-brand-500/20">
            <span className="flex h-2 w-2 rounded-full bg-brand-400 animate-pulse"></span>
            The AI Agent Control Plane
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
            Trust at machine speed.
          </h1>

          <p className="text-xl md:text-2xl text-foreground/60 mb-10 max-w-2xl mx-auto leading-relaxed">
            Universal governance, identity, and audit infrastructure for enterprise AI agent deployments.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/dashboard"
              className="px-8 py-4 rounded-full bg-brand-500 text-white font-medium text-lg hover:bg-brand-600 transition-all hover:shadow-[0_0_20px_rgba(34,197,94,0.4)]"
            >
              Access Platform
            </Link>
            <Link
              href="https://github.com/fides-security"
              target="_blank"
              className="px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-medium text-lg hover:bg-white/10 transition-colors"
            >
              Read the Docs
            </Link>
          </div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mt-32 text-left"
        >
          {features.map((feature, idx) => (
            <div key={idx} className="glass-card p-6 flex flex-col gap-4 group hover:border-brand-500/30 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-brand-500/10 flex items-center justify-center">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold">{feature.title}</h3>
              <p className="text-foreground/60 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8 text-center text-foreground/40 text-sm z-10 relative">
        <p>© 2026 Fides Security. Confidential and Proprietary.</p>
      </footer>
    </div>
  );
}
