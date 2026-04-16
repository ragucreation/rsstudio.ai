import { TrendingDown, Clock, Zap, Users } from 'lucide-react';

const impacts = [
  {
    icon: Clock,
    value: "10-20",
    label: "Hours saved per week",
    description: "Reclaim your time from repetitive tasks."
  },
  {
    icon: Zap,
    value: "Instant",
    label: "Customer response",
    description: "Never keep a lead waiting again."
  },
  {
    icon: TrendingDown,
    value: "40%",
    label: "Cost reduction",
    description: "Lower operational expenses through automation."
  },
  {
    icon: Users,
    value: "100%",
    label: "Scalability",
    description: "Grow your business without increasing headcount."
  }
];

export default function Impact() {
  return (
    <section className="py-32 bg-background">
      <div className="apple-container">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Results / Impact</h2>
          <p className="text-foreground/50 text-lg">THIS is what clients care about.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {impacts.map((impact) => (
            <div key={impact.label} className="p-8 glass rounded-3xl text-center">
              <impact.icon className="w-8 h-8 mx-auto mb-6 text-foreground/50" />
              <div className="text-4xl font-bold mb-2">{impact.value}</div>
              <div className="text-sm font-semibold uppercase tracking-wider text-foreground/70 mb-4">{impact.label}</div>
              <p className="text-sm text-foreground/40">{impact.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
