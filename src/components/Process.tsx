const steps = [
  {
    number: "01",
    title: "Understand",
    description: "I analyze your business problem and identify automation opportunities."
  },
  {
    number: "02",
    title: "Design",
    description: "I architect a custom AI solution tailored to your specific needs."
  },
  {
    number: "03",
    title: "Build",
    description: "I develop and rigorously test the system for reliability and accuracy."
  },
  {
    number: "04",
    title: "Deliver",
    description: "I deploy the solution and provide ongoing support to ensure success."
  }
];

export default function Process() {
  return (
    <section className="py-32 bg-muted overflow-hidden">
      <div className="apple-container">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">How I Work</h2>
          <p className="text-foreground/50 text-lg">Simple. Clear. Effective.</p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-foreground/10 -translate-y-1/2 -z-10" />
          
          {steps.map((step) => (
            <div key={step.number} className="relative p-8 glass rounded-3xl text-center group hover:bg-foreground/5 transition-colors">
              <div className="text-5xl font-bold font-mono text-foreground/10 mb-6 group-hover:text-foreground/20 transition-colors">
                {step.number}
              </div>
              <h3 className="text-xl font-bold mb-4">{step.title}</h3>
              <p className="text-sm text-foreground/40 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
