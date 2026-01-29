"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center bg-slate-900 text-white overflow-hidden">
      {/* Background with overlay */}
      {/* Placeholder for background image - user can add hero-bg.jpg to public folder */}
      <div className="absolute inset-0 bg-[url('/hero-bg.jpg')] bg-cover bg-center opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-slate-900" />

      <div className="container relative z-10 px-4 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight"
        >
          Securing Your Future, <br className="hidden md:block" />
          <span className="text-primary">Powering Your World.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl mx-auto"
        >
          We provide top-tier CCTV installation, Solar energy solutions, and Smart Home automation to keep you safe and connected.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link href="/services" className={buttonVariants({ size: "lg", className: "gap-2" })}>
            Our Services <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/contact" className={buttonVariants({ variant: "outline", size: "lg", className: "bg-transparent text-white border-white hover:bg-white hover:text-primary" })}>
            Get a Quote
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
