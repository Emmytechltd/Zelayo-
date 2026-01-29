import { PageHeader } from "@/components/ui/PageHeader";
import { CTA } from "@/components/sections/CTA";
import { CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About Us" description="Building a safer, smarter, and more sustainable future." />
      
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
            <div className="mb-16">
                <h2 className="text-3xl font-bold mb-6 text-primary">Who We Are</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                    Zelayo Technologies Ltd is a premier ICT and engineering solutions provider based in Lagos, Nigeria. 
                    We specialize in delivering cutting-edge technology services that range from advanced surveillance systems 
                    to renewable energy solutions. Our mission is to bridge the gap between complex technology and everyday 
                    usability, ensuring our clients enjoy security, efficiency, and comfort.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                <div className="bg-muted/50 p-8 rounded-lg">
                    <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                    <p className="text-muted-foreground">
                        To provide innovative, reliable, and affordable technology solutions that empower individuals and businesses 
                        to thrive in a digital world. We aim to be the trusted partner for all security and energy needs.
                    </p>
                </div>
                <div className="bg-muted/50 p-8 rounded-lg">
                    <h3 className="text-2xl font-bold mb-4">Our Values</h3>
                    <ul className="space-y-3">
                        {["Integrity & Transparency", "Customer-Centric Approach", "Innovation & Excellence", "Professionalism", "Reliability"].map((val, i) => (
                            <li key={i} className="flex items-center gap-2">
                                <CheckCircle2 className="w-5 h-5 text-primary" />
                                <span>{val}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="text-center">
                <h2 className="text-3xl font-bold mb-6">Why Partner With Us?</h2>
                <p className="text-lg text-muted-foreground mb-8">
                    With years of experience in the Nigerian tech landscape, we understand the unique challenges and opportunities 
                    present in our environment. Our solutions are not just imported; they are adapted and optimized for local conditions.
                </p>
            </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
