import React from 'react';
import { motion } from 'framer-motion';
import { Send, Phone, Mail, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-full h-[500px] bg-gradient-to-t from-accent-purple/5 to-transparent z-0 pointer-events-none"></div>
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-accent-pink/10 rounded-full blur-[120px] animate-blob z-0 pointer-events-none"></div>
      <div className="absolute bottom-10 left-1/4 w-80 h-80 bg-accent-blue/10 rounded-full blur-[100px] animate-blob animation-delay-4000 z-0 pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-4">
            Get in <span className="text-gradient">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent-purple to-accent-blue mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Open to internships, collaborations, and tech projects. Let's connect and build something impactful.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">

          {/* Contact Info Cards */}
          <div className="w-full lg:w-5/12 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="glass p-6 rounded-2xl border border-white/5 flex items-center gap-6"
            >
              <div className="w-14 h-14 rounded-full bg-accent-blue/10 flex items-center justify-center flex-shrink-0 text-accent-blue border border-accent-blue/20">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Call Me</p>
                <p className="text-white font-medium">+91 75998 02562</p>
                <p className="text-white font-medium">+91 86100 67163</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="glass p-6 rounded-2xl border border-white/5 flex items-center gap-6"
            >
              <div className="w-14 h-14 rounded-full bg-accent-pink/10 flex items-center justify-center flex-shrink-0 text-accent-pink border border-accent-pink/20">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Email Me</p>
                <a href="mailto:mohamedmisraf04.@gmail.com" className="text-white font-medium hover:text-accent-pink transition-colors">
                  mohamedmisraf04.@gmail.com
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="glass p-6 rounded-2xl border border-white/5 flex items-center gap-6"
            >
              <div className="w-14 h-14 rounded-full bg-accent-purple/10 flex items-center justify-center flex-shrink-0 text-accent-purple border border-accent-purple/20">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Location</p>
                <p className="text-white font-medium">Nagapattinam, Tamil Nadu, India</p>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full lg:w-7/12"
          >
            <div className="glass p-8 md:p-10 rounded-3xl border border-white/5 h-full relative overflow-hidden">
              {/* Decorative glow */}
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-accent-blue/5 rounded-full blur-[50px] pointer-events-none"></div>

              <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm text-gray-400 ml-1">Your Name</label>
                    <input
                      type="text"
                      placeholder="Mohamed Misraf"
                      className="w-full bg-dark/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-gray-400 ml-1">Your Email</label>
                    <input
                      type="email"
                      placeholder="mohamedmisraf@example.com"
                      className="w-full bg-dark/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-gray-400 ml-1">Subject</label>
                  <input
                    type="text"
                    placeholder="Internship Opportunity / Project Collaboration"
                    className="w-full bg-dark/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-gray-400 ml-1">Message</label>
                  <textarea
                    rows="4"
                    placeholder="Hello Misraf, I would like to discuss..."
                    className="w-full bg-dark/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-all resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-accent-purple to-accent-blue text-white font-medium flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(45,156,219,0.4)] transition-all transform hover:-translate-y-1"
                >
                  Send Message <Send size={18} />
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
