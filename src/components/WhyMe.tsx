import { Shield, Zap, Layout, Target } from 'lucide-react';

const reasons = [
  {
    icon: Zap,
    title: "Real AI Systems",
    description: "I don't build basic bots—I build real AI systems that handle complex business logic."
  },
  {
    icon: Layout,
    title: "Rare Skillset",
    description: "I combine AI + Web + Hardware (Raspberry Pi, IoT) for a complete end-to-end solution."
  },
  {
    icon: Target,
    title: "Business Outcomes",
    description: "I focus on business outcomes, not just code. My goal is to save you time and money."
  },
  {
    icon: Shield,
    title: "Clean UI/UX",
    description: "You get a complete solution with a polished interface and a robust backend."
  }
];

export default function WhyMe() {
  return (
    <section className="py-32 bg-muted">
      <div className="apple-container">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Why work with me?</h2>
          <p className="text-foreground/50 text-lg">This is where I beat other freelancers.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason) => (
            <div key={reason.title} className="p-8 glass rounded-3xl border border-foreground/5 hover:bg-foreground/5 transition-colors">
              <reason.icon className="w-10 h-10 mb-6 text-foreground/70" />
              <h3 className="text-xl font-bold mb-4">{reason.title}</h3>
              <p className="text-foreground/40 leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
