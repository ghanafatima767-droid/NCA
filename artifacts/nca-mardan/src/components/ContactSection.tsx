import { useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, CheckCircle, Loader2 } from "lucide-react";
import { FaFacebook, FaYoutube } from "react-icons/fa";

const schema = z.object({
  studentName: z.string().min(2, "Student name must be at least 2 characters"),
  parentName: z.string().min(2, "Parent name must be at least 2 characters"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email address"),
  program: z.string().min(1, "Please select a program"),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

const programs = [
  "Matric Classes", "FSc Pre-Medical", "FSc Pre-Engineering", "ICS", "ICOM",
  "Intermediate Programs", "Entry Test Preparation", "Physics Special Sessions",
  "Mathematics Excellence Program", "Spoken English Classes", "Academic Coaching",
];

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      studentName: "",
      parentName: "",
      phone: "",
      email: "",
      program: "",
      message: "",
    },
  });

  const onSubmit = async (_data: FormValues) => {
    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 1500));
    setIsLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-[#0F172A] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(37,99,235,0.2)_0%,_transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(6,182,212,0.1)_0%,_transparent_60%)]" />

      <div className="container mx-auto px-4 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-white/80 text-sm font-subheading font-semibold">Admission Inquiry</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white mb-4">
            Ready to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Get Started?</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto font-body">
            Fill in your details and our team will reach out within 24 hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Left — Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-heading font-bold text-white mb-6">Get In Touch</h3>
              <div className="space-y-5">
                {[
                  { icon: Phone, label: "+92 311 1309121", sub: "Primary Contact", href: "tel:+923111309121" },
                  { icon: Phone, label: "+92 300 5369121", sub: "Secondary Contact", href: "tel:+923005369121" },
                  { icon: Mail, label: "zawarchemical123@gmail.com", sub: "Email Address", href: "mailto:zawarchemical123@gmail.com" },
                  { icon: MapPin, label: "Korugh Choke, Mill Bypass Road", sub: "Mardan, Pakistan", href: "#location" },
                ].map((item, i) => (
                  <a
                    key={i}
                    href={item.href}
                    data-testid={`link-contact-${i}`}
                    className="flex items-center gap-4 group"
                    onClick={item.href.startsWith("#") ? (e) => { e.preventDefault(); document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" }); } : undefined}
                  >
                    <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600/30 group-hover:border-blue-400/40 transition-colors">
                      <item.icon size={20} className="text-cyan-400" />
                    </div>
                    <div>
                      <div className="font-subheading font-semibold text-white group-hover:text-cyan-400 transition-colors">{item.label}</div>
                      <div className="text-sm text-white/50 font-body">{item.sub}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Social */}
            <div>
              <p className="text-white/60 text-sm font-body mb-4">Follow us on social media</p>
              <div className="flex items-center gap-3">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-facebook"
                  className="flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-700/30 border border-blue-700/40 text-blue-400 hover:bg-blue-700/50 hover:border-blue-400/50 transition-all font-subheading font-semibold text-sm"
                >
                  <FaFacebook size={18} />
                  Facebook
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-youtube"
                  className="flex items-center gap-2 px-5 py-3 rounded-xl bg-red-700/30 border border-red-700/40 text-red-400 hover:bg-red-700/50 hover:border-red-400/50 transition-all font-subheading font-semibold text-sm"
                >
                  <FaYoutube size={18} />
                  YouTube
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <div className="w-20 h-20 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mb-6">
                      <CheckCircle size={40} className="text-emerald-400" />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-white mb-2">Request Submitted!</h3>
                    <p className="text-white/60 font-body text-sm">
                      Thank you! Our team will contact you within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div key="form" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                        <div className="grid sm:grid-cols-2 gap-4">
                          <FormField
                            control={form.control}
                            name="studentName"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-white/70 text-sm font-subheading">Student Name</FormLabel>
                                <FormControl>
                                  <Input
                                    {...field}
                                    data-testid="input-student-name"
                                    placeholder="Enter student name"
                                    className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-blue-400 focus:ring-blue-400/20 rounded-xl"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="parentName"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-white/70 text-sm font-subheading">Parent Name</FormLabel>
                                <FormControl>
                                  <Input
                                    {...field}
                                    data-testid="input-parent-name"
                                    placeholder="Enter parent name"
                                    className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-blue-400 focus:ring-blue-400/20 rounded-xl"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                          <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-white/70 text-sm font-subheading">Phone Number</FormLabel>
                                <FormControl>
                                  <Input
                                    {...field}
                                    data-testid="input-phone"
                                    placeholder="+92 300 0000000"
                                    className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-blue-400 focus:ring-blue-400/20 rounded-xl"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-white/70 text-sm font-subheading">Email Address</FormLabel>
                                <FormControl>
                                  <Input
                                    {...field}
                                    data-testid="input-email"
                                    placeholder="student@email.com"
                                    className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-blue-400 focus:ring-blue-400/20 rounded-xl"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={form.control}
                          name="program"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white/70 text-sm font-subheading">Program Selection</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger
                                    data-testid="select-program"
                                    className="bg-white/10 border-white/20 text-white focus:border-blue-400 rounded-xl"
                                  >
                                    <SelectValue placeholder="Select a program" className="text-white/30" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {programs.map((p) => (
                                    <SelectItem key={p} value={p}>{p}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white/70 text-sm font-subheading">Message (Optional)</FormLabel>
                              <FormControl>
                                <Textarea
                                  {...field}
                                  data-testid="input-message"
                                  placeholder="Any questions or additional information..."
                                  rows={3}
                                  className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-blue-400 focus:ring-blue-400/20 rounded-xl resize-none"
                                />
                              </FormControl>
                            </FormItem>
                          )}
                        />

                        <Button
                          type="submit"
                          disabled={isLoading}
                          data-testid="button-submit-admission"
                          className="w-full font-heading font-bold text-base py-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-xl shadow-blue-500/30 rounded-xl border-0 transition-all duration-300 hover:-translate-y-0.5"
                        >
                          {isLoading ? (
                            <span className="flex items-center gap-2">
                              <Loader2 size={18} className="animate-spin" />
                              Submitting...
                            </span>
                          ) : (
                            "Submit Admission Request"
                          )}
                        </Button>
                      </form>
                    </Form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
