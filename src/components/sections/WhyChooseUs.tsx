import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

export function WhyChooseUs() {
  const reasons = [
    "Expert Installation & Support",
    "High-Quality Certified Products",
    "Affordable & Transparent Pricing",
    "24/7 Customer Service",
    "Customized Solutions for Every Need",
    "Proven Track Record in Lagos"
  ];

  return (
    <section className="py-20 bg-muted/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
            {/* Left side text */}
            <div className="md:w-1/2">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose Zelayo Beacon System?</h2>
                <p className="text-muted-foreground mb-8">
                    We are committed to delivering excellence in every project. Our team of professionals ensures that your security and energy needs are met with the highest standards of quality and efficiency.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {reasons.map((reason, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                            <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                            <span className="font-medium">{reason}</span>
                        </div>
                    ))}
                </div>
            </div>
            
            {/* Right side image/visual */}
            <div className="md:w-1/2 h-80 relative rounded-lg overflow-hidden shadow-xl">
                <Image 
                    src="/images/installation.jpg" 
                    alt="Professional Installation" 
                    fill
                    className="object-cover"
                />
            </div>
        </div>
      </div>
    </section>
  );
}
