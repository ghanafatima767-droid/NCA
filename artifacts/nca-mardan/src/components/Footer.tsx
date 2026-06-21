import { motion } from "framer-motion";
import { GraduationCap, Phone, Mail, MapPin, ExternalLink } from "lucide-react";
import { FaFacebook, FaYoutube } from "react-icons/fa";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About NCA", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Faculty", href: "#faculty" },
  { label: "Why NCA", href: "#whynca" },
  { label: "Results", href: "#results" },
  { label: "Gallery", href: "#gallery" },
  { label: "Admission", href: "#admission" },
];

const programs = [
  "Matric Classes",
  "FSc Pre-Medical",
  "FSc Pre-Engineering",
  "ICS / ICOM",
  "Entry Test Prep",
  "Physics Sessions",
  "Mathematics Excellence",
  "Spoken English",
];

export default function Footer() {
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#050d1f] border-t border-white/10 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(37,99,235,0.08)_0%,_transparent_60%)]" />

      <div className="container mx-auto px-4 lg:px-8 py-16 relative">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                <GraduationCap size={26} className="text-white" />
              </div>
              <div>
                <div className="font-heading font-extrabold text-white text-xl leading-none">NCA</div>
                <div className="text-xs text-blue-400 font-subheading font-semibold uppercase tracking-wider">Mardan</div>
              </div>
            </div>
            <p className="text-white/50 text-sm font-body leading-relaxed mb-6">
              National Coaching Academy — Shaping futures through academic excellence, expert guidance, and proven results in Mardan, Pakistan.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-link-facebook"
                className="w-10 h-10 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-white/60 hover:bg-blue-700/40 hover:text-blue-400 hover:border-blue-700/50 transition-all duration-300"
                aria-label="Facebook"
              >
                <FaFacebook size={18} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-link-youtube"
                className="w-10 h-10 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-white/60 hover:bg-red-700/40 hover:text-red-400 hover:border-red-700/50 transition-all duration-300"
                aria-label="YouTube"
              >
                <FaYoutube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-white mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollTo(e, link.href)}
                    className="text-white/50 hover:text-white text-sm font-body transition-colors hover:translate-x-1 inline-block transition-transform duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-heading font-bold text-white mb-5">Programs</h4>
            <ul className="space-y-3">
              {programs.map((p) => (
                <li key={p}>
                  <a
                    href="#programs"
                    onClick={(e) => scrollTo(e, "#programs")}
                    className="text-white/50 hover:text-white text-sm font-body transition-colors inline-block"
                  >
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-white mb-5">Contact Us</h4>
            <div className="space-y-4">
              <a
                href="tel:+923111309121"
                data-testid="footer-link-phone-1"
                className="flex items-start gap-3 group"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-600/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Phone size={14} className="text-blue-400" />
                </div>
                <div>
                  <div className="text-white/50 text-xs font-body mb-0.5">Primary</div>
                  <div className="text-white/80 text-sm font-subheading font-semibold group-hover:text-blue-400 transition-colors">+92 311 1309121</div>
                </div>
              </a>
              <a
                href="tel:+923005369121"
                data-testid="footer-link-phone-2"
                className="flex items-start gap-3 group"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-600/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Phone size={14} className="text-blue-400" />
                </div>
                <div>
                  <div className="text-white/50 text-xs font-body mb-0.5">Secondary</div>
                  <div className="text-white/80 text-sm font-subheading font-semibold group-hover:text-blue-400 transition-colors">+92 300 5369121</div>
                </div>
              </a>
              <a
                href="mailto:zawarchemical123@gmail.com"
                data-testid="footer-link-email"
                className="flex items-start gap-3 group"
              >
                <div className="w-8 h-8 rounded-lg bg-cyan-600/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Mail size={14} className="text-cyan-400" />
                </div>
                <div>
                  <div className="text-white/50 text-xs font-body mb-0.5">Email</div>
                  <div className="text-white/80 text-sm font-subheading font-semibold group-hover:text-cyan-400 transition-colors break-all">zawarchemical123@gmail.com</div>
                </div>
              </a>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-600/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin size={14} className="text-emerald-400" />
                </div>
                <div>
                  <div className="text-white/50 text-xs font-body mb-0.5">Address</div>
                  <div className="text-white/80 text-sm font-body">Korugh Choke, Mill Bypass Road, Mardan</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm font-body text-center sm:text-left">
            © 2024 National Coaching Academy Mardan. All Rights Reserved.
          </p>
          <a
            href="https://www.google.com/maps/search/Korugh+Choke+Mill+Bypass+Road+Mardan+Pakistan"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="footer-link-directions"
            className="flex items-center gap-2 text-white/40 hover:text-white/70 text-sm font-body transition-colors"
          >
            <MapPin size={14} />
            Mardan, KPK, Pakistan
            <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </footer>
  );
}
