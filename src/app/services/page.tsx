import { PageHeader } from "@/components/ui/PageHeader";
import { ShieldCheck, Sun, Home, Cpu, Wrench, Network } from "lucide-react";
import { CTA } from "@/components/sections/CTA";

const services = [
  {
    icon: ShieldCheck,
    title: "CCTV Sales & Installation",
    description: "Secure your premises with high-definition surveillance systems. We offer remote viewing capabilities, night vision, and motion detection setups for homes and businesses.",
    features: ["HD/4K Cameras", "Remote Mobile Viewing", "Night Vision", "Motion Detection"]
  },
  {
    icon: Sun,
    title: "Solar Sales & Installation",
    description: "Transition to renewable energy with our solar inverter and panel installations. We design systems that reduce your electricity bills and provide uninterrupted power supply.",
    features: ["Hybrid Inverters", "Monocrystalline Panels", "Deep Cycle Batteries", "Maintenance Services"]
  },
  {
    icon: Home,
    title: "Smart Home Automation",
    description: "Experience the convenience of a connected home. Control lighting, temperature, and security from your smartphone or voice assistant.",
    features: ["Smart Lighting", "Voice Control", "Automated Locks", "Energy Management"]
  },
  {
    icon: Cpu,
    title: "ICT Solutions",
    description: "From networking to hardware procurement, we provide comprehensive ICT services to keep your business running smoothly.",
    features: ["Network Setup", "Hardware Supply", "IT Support", "System Integration"]
  },
  {
    icon: Wrench,
    title: "Technical Maintenance",
    description: "Regular maintenance prevents breakdowns. We offer scheduled check-ups and repairs for all your technical installations.",
    features: ["Routine Check-ups", "Emergency Repairs", "System Upgrades", "Diagnostics"]
  },
  {
    icon: Network,
    title: "Networking & Cabling",
    description: "Structured cabling and robust network infrastructure for offices and large facilities.",
    features: ["LAN/WAN Setup", "Fiber Optics", "Server Room Setup", "Wifi Access Points"]
  }
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Our Services" description="Comprehensive technology solutions tailored to your specific needs." />
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services.map((service, index) => (
                    <div key={index} className="bg-card border rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow">
                        <service.icon className="w-12 h-12 text-primary mb-6" />
                        <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                        <p className="text-muted-foreground mb-6">{service.description}</p>
                        <ul className="space-y-2">
                            {service.features.map((feature, idx) => (
                                <li key={idx} className="flex items-center gap-2 text-sm font-medium">
                                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
