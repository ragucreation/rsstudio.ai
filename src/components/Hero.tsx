import { motion } from 'motion/react';
import { ArrowRight, Github, ExternalLink } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden">
      <div className="apple-container relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-mono tracking-widest uppercase border border-foreground/20 rounded-full bg-foreground/10">
            AI Automation Engineer
          </span>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 text-gradient leading-[1.1]">
            I build AI systems that <br className="hidden md:block" /> replace repetitive work.
          </h1>
          <p className="text-xl md:text-2xl text-foreground/70 max-w-2xl mx-auto mb-12 leading-relaxed">
            Instead of hiring more people, I help businesses automate email replies,
            customer support, call handling, and daily operations.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a
              href="#contact"
              className="group px-8 py-4 bg-foreground text-background rounded-full font-semibold flex items-center gap-2 transition-all hover:scale-105"
            >
              Start Automating
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="https://github.com/ragucreation"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 glass rounded-full font-semibold flex items-center gap-2 transition-all hover:bg-foreground/10"
            >
              <Github className="w-4 h-4" />
              View GitHub
            </a>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="relative w-full max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mt-16"
          >
            <div className="relative aspect-square rounded-[2.5rem] overflow-hidden glass border-foreground/10">
              <img
                src="/RS Studio AI Logo.png"
                alt="RS Studio AI Logo"
                className="w-full h-full object-contain p-1 bg-black"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent dark:from-background/40" />
            </div>
            <div className="relative aspect-square rounded-[2.5rem] overflow-hidden glass border-foreground/10 hidden md:block">
              <img
                src="/AI Innovation 2.png"
                alt="AI Innovation 2"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent dark:from-background/80" />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[500px] bg-foreground/5 blur-[120px] rounded-full -z-10" />
    </section>
  );
}
