import { motion } from 'motion/react';
import { Linkedin, Mail, Twitter, Quote } from 'lucide-react';

export default function Founder() {
  return (
    <section id="founder" className="py-32 bg-background relative overflow-hidden">
      <div className="apple-container">
        <div className="grid md:grid-cols-2 gap-12 md:gap-24 items-center">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden glass border-foreground/10 relative z-10">
              <img
                src="/Founder of RS Studio AI.png"
                alt="Founder of RS Studio AI"
                className="w-full h-full object-cover transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
            </div>

            {/* Decorative background shape */}
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-foreground/5 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-12 -right-12 w-72 h-72 bg-foreground/5 rounded-full blur-3xl -z-10" />
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-8">
              <span className="inline-block px-4 py-1.5 mb-6 text-xs font-mono tracking-widest uppercase border border-foreground/20 rounded-full bg-foreground/10">
                Founder & Lead Engineer
              </span>
              <h2 className="text-5xl md:text-6xl font-bold tracking-tighter mb-8 leading-tight">
                Ragu <br />
                <span className="text-foreground/40">The Visionary Behind <br /> rsstudio.ai</span>
              </h2>
            </div>

            <div className="space-y-6 text-lg text-foreground/60 leading-relaxed mb-12">
              <p>
                I founded <span className="text-foreground font-semibold">rsstudio.ai</span> with a singular mission:
                to bridge the gap between complex AI innovation and practical business growth.
              </p>
              <p>
                As an AI Automation Engineer, I specialize in crafting autonomous systems that
                don't just process data—they make intelligent decisions. My work is focused on
                reclaiming thousands of hours for business owners by automating the repetitive
                so they can focus on the creative.
              </p>
              <div className="flex items-start gap-4 p-6 glass rounded-3xl border-foreground/5">
                <Quote className="w-8 h-8 text-foreground/20 shrink-0" />
                <p className="text-sm italic font-medium text-foreground/80">
                  "Efficiency is not just about doing things faster, it's about making them happen
                  without you, so you can build what truly matters."
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <a
                href="https://www.linkedin.com/in/raguvaran-r-058175270/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-foreground hover:text-background transition-all duration-300"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:rsstudio.ai.freelance@gmail.com"
                className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-foreground hover:text-background transition-all duration-300"
              >
                <Mail className="w-5 h-5" />
              </a>
              <div className="h-px w-12 bg-foreground/10 mx-2" />
              <div className="text-sm font-mono tracking-widest uppercase text-foreground/40">
                Crafting the future
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Background Ambient element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-radial-gradient from-foreground/5 to-transparent blur-[120px] -z-10" />
    </section>
  );
}
