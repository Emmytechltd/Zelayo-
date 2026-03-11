import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-200 py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Zelayo<span className="text-primary">Tech</span></h3>
            <p className="text-slate-400 mb-4">
              Providing top-notch ICT solutions, CCTV, Solar, and Smart Home installations in Lagos and beyond.
            </p>
            <div className="flex gap-4">
              <Link href="https://www.facebook.com/qlassikworld/" target="_blank" className="hover:text-primary transition-colors">
                <Facebook />
              </Link>
              <Link href="https://www.instagram.com/reel/DLrplpoqzZb/" target="_blank" className="hover:text-primary transition-colors">
                <Instagram />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Services</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
                <span>No 12 Oshetelu Street, Computer Village, Ikeja, Lagos 100001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a href="tel:07060639798" className="hover:text-primary transition-colors">0706 063 9798</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:charlzportion@gmail.com" className="hover:text-primary transition-colors">charlzportion@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
          <p>&copy; {currentYear} Zelayo Beacon System Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
