import { AlertCircle, CheckCircle2 } from 'lucide-react';

const problems = [
  "Too many emails to reply",
  "Slow customer support response times",
  "Missing calls or potential leads",
  "Repetitive manual data entry tasks"
];

export default function ProblemsSolved() {
  return (
    <section id="solutions" className="py-32 bg-muted">
      <div className="apple-container">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
            If your business is facing this...
          </h2>
          <p className="text-foreground/50 text-lg">I can automate it using AI.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            {problems.map((problem) => (
              <div key={problem} className="flex items-center gap-4 p-6 glass rounded-2xl">
                <AlertCircle className="w-6 h-6 text-red-500 shrink-0 opacity-50" />
                <span className="text-lg text-foreground/80">{problem}</span>
              </div>
            ))}
          </div>
          
          <div className="p-8 glass rounded-3xl flex flex-col justify-center">
            <h3 className="text-2xl font-bold mb-6">The AI Solution</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0 mt-1" />
                <p className="text-foreground/70">Custom-built AI agents that understand your business context and handle tasks autonomously.</p>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0 mt-1" />
                <p className="text-foreground/70">Seamless integration with your existing tools (Email, CRM, Slack, etc.).</p>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0 mt-1" />
                <p className="text-foreground/70">Real-time monitoring and continuous improvement of AI performance.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
