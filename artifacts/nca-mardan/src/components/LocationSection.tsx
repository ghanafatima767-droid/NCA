import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LocationSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="location" className="py-24 bg-slate-50 dark:bg-[#060e1f] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(37,99,235,0.06)_0%,_transparent_60%)]" />

      <div className="container mx-auto px-4 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/40 mb-6">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-blue-600 dark:text-blue-400 text-sm font-subheading font-semibold">Find Us</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-slate-900 dark:text-white mb-4">
            Visit{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">NCA Mardan</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-body max-w-xl mx-auto">
            Korugh Choke, Mill Bypass Road, Mardan, Pakistan
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Action cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-4"
          >
            <div className="bg-white dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl p-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-4">
                <MapPin size={22} className="text-white" />
              </div>
              <h3 className="font-heading font-bold text-slate-900 dark:text-white mb-2">Address</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-body">
                Korugh Choke, Mill Bypass Road<br />
                Mardan, Khyber Pakhtunkhwa<br />
                Pakistan
              </p>
            </div>

            <a
              href="tel:+923111309121"
              data-testid="link-call-primary"
              className="block bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/25 group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                  <Phone size={22} className="text-white" />
                </div>
                <div>
                  <div className="text-xs text-white/70 font-body mb-1">Call Now</div>
                  <div className="font-heading font-bold text-white">+92 311 1309121</div>
                </div>
              </div>
            </a>

            <a
              href="tel:+923005369121"
              data-testid="link-call-secondary"
              className="block bg-white dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl p-6 hover:border-blue-200 dark:hover:border-blue-700/50 transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center flex-shrink-0">
                  <Phone size={22} className="text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-body mb-1">Call Now</div>
                  <div className="font-heading font-bold text-slate-900 dark:text-white">+92 300 5369121</div>
                </div>
              </div>
            </a>

            <a
              href="https://www.google.com/maps/dir//Mardan,+Khyber+Pakhtunkhwa,+Pakistan"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-directions"
            >
              <Button
                variant="outline"
                className="w-full font-heading font-bold border-2 border-blue-200 dark:border-blue-700/50 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl py-6 gap-2 transition-all duration-300"
              >
                <Navigation size={18} />
                Get Directions
              </Button>
            </a>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 rounded-3xl overflow-hidden border border-slate-100 dark:border-white/10 shadow-xl min-h-[400px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26417.069831748564!2d72.01503!3d34.19854!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df76834d60d5b7%3A0xb3b4524adec96b80!2sMardan%2C%20Khyber%20Pakhtunkhwa%2C%20Pakistan!5e0!3m2!1sen!2s!4v1635000000000!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "400px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="NCA Mardan Location"
              data-testid="map-location"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
