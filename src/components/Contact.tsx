import { motion } from 'motion/react';
import { ArrowRight, Github, Mail, Linkedin } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-background relative overflow-hidden">
      <div className="apple-container relative z-10">
        <div className="glass p-12 md:p-24 rounded-[3rem] text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 text-gradient">
              Start your AI <br /> automation today.
            </h2>
            <p className="text-xl text-foreground/50 max-w-xl mx-auto mb-12">
              Available for freelance and project-based work. Let's build something smart together.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
              <a 
                href="https://www.upwork.com/freelancers/~0140ce69194e106562?mp_source=share" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-10 py-5 bg-foreground text-background rounded-full font-bold text-lg hover:scale-105 transition-transform flex items-center justify-center gap-2"
              >
                Hire on Upwork <ArrowRight className="w-5 h-5" />
              </a>
              <a 
                href="https://www.fiverr.com/ragu_055" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-10 py-5 glass rounded-full font-bold text-lg hover:bg-foreground/10 transition-all flex items-center justify-center gap-2"
              >
                Order on Fiverr
              </a>
            </div>

            <div className="flex items-center justify-center gap-8">
              <a href="https://github.com/ragucreation" target="_blank" rel="noopener noreferrer" className="text-foreground/30 hover:text-foreground transition-colors">
                <Github className="w-6 h-6" />
              </a>
              <a href="mailto:rsstudio.ai.freelance@gmail.com" className="text-foreground/30 hover:text-foreground transition-colors">
                <Mail className="w-6 h-6" />
              </a>
              <a href="https://www.linkedin.com/in/raguvaran-r-058175270/" target="_blank" rel="noopener noreferrer" className="text-foreground/30 hover:text-foreground transition-colors">
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-full bg-foreground/5 blur-[150px] rounded-full -z-10" />
    </section>
  );
}
