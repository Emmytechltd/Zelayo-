import Link from "next/link";
import { buttonVariants } from "@/components/ui/Button";

export function CTA() {
  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Secure Your Home or Business?</h2>
        <p className="text-primary-foreground/90 text-lg mb-8 max-w-2xl mx-auto">
          Contact us today for a free consultation and quote. Let's build a smarter, safer future together.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <Link href="/contact" className={buttonVariants({ variant: "secondary", size: "lg" })}>
                Get in Touch
             </Link>
             <Link href="https://wa.me/2347060639798" target="_blank" className={buttonVariants({ variant: "outline", size: "lg", className: "bg-transparent border-white text-white hover:bg-white hover:text-primary" })}>
                WhatsApp Us
             </Link>
        </div>
      </div>
    </section>
  );
}
