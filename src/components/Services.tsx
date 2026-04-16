import { Bot, Mail, Mic, Workflow, Code } from 'lucide-react';

const services = [
  { icon: Bot, name: "AI Chatbot Development" },
  { icon: Mail, name: "Email Automation Systems" },
  { icon: Mic, name: "AI Voice Assistants" },
  { icon: Workflow, name: "Workflow Automation" },
  { icon: Code, name: "Custom AI Solutions" }
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-background">
      <div className="apple-container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">Services I offer</h2>
            <p className="text-lg text-foreground/50 mb-12">
              Aligned with my Fiverr and Upwork positioning, I provide specialized AI services 
              that deliver immediate value to your business.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-12">
              <a 
                href="https://www.fiverr.com/ragu_055" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#1DBF73] text-white rounded-full font-bold hover:scale-105 transition-transform"
              >
                Hire on Fiverr
              </a>
              <a 
                href="https://www.upwork.com/freelancers/~0140ce69194e106562?mp_source=share" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#14A800] text-white rounded-full font-bold hover:scale-105 transition-transform"
              >
                Hire on Upwork
              </a>
            </div>
          </div>

          <div className="space-y-4">
            {services.map((service) => (
              <div key={service.name} className="flex items-center gap-6 p-6 glass rounded-2xl border border-foreground/5 group hover:border-foreground/20 transition-colors">
                <div className="w-12 h-12 glass rounded-xl flex items-center justify-center transition-colors">
                  <service.icon className="w-6 h-6 text-foreground/70" />
                </div>
                <span className="text-xl font-semibold">{service.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
