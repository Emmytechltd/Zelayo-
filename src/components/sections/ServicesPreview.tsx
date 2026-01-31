"use client";
import { motion } from "framer-motion";
import { ShieldCheck, Sun, Home, Cpu } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: ShieldCheck,
    title: "CCTV Installation",
    description: "Advanced surveillance systems to protect your home and business 24/7."
  },
  {
    icon: Sun,
    title: "Solar Energy",
    description: "Sustainable power solutions tailored to your energy needs."
  },
  {
    icon: Home,
    title: "Smart Home Automation",
    description: "Automate your living space with cutting-edge smart devices."
  },
  {
    icon: Cpu,
    title: "ICT Solutions",
    description: "Comprehensive technical support and networking services."
  }
];

export function ServicesPreview() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Services</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We deliver reliable and efficient technology solutions designed to enhance your lifestyle and business operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card border rounded-lg p-6 hover:shadow-lg transition-shadow group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                 <service.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-muted-foreground mb-4">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
