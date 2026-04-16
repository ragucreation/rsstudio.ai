import { motion } from 'motion/react';
import { Mail, MessageSquare, Phone, Settings } from 'lucide-react';

const solutions = [
  {
    icon: Mail,
    title: "Email Replies",
    description: "Automated handling of incoming inquiries with human-like precision."
  },
  {
    icon: MessageSquare,
    title: "Customer Support",
    description: "24/7 AI-driven support that resolves issues without human intervention."
  },
  {
    icon: Phone,
    title: "Call Handling",
    description: "Smart voice systems that manage leads and customer calls efficiently."
  },
  {
    icon: Settings,
    title: "Daily Operations",
    description: "Streamlining repetitive manual tasks into autonomous workflows."
  }
];

export default function WhatIDo() {
  return (
    <section id="about" className="py-32 bg-background">
      <div className="apple-container">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">
              Less manual work. <br />
              Faster response. <br />
              Lower cost.
            </h2>
            <p className="text-lg text-foreground/50 mb-8 leading-relaxed">
              Most freelancers skip the clarity—I focus on it. I don't just write code; 
              I build systems that solve real business problems. My goal is to help 
              you scale without increasing your headcount.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {solutions.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 glass rounded-3xl"
              >
                <item.icon className="w-8 h-8 mb-4 text-foreground/70" />
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-foreground/40">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
