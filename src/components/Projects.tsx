import { motion } from 'motion/react';
import { Github, ExternalLink, Cpu, Mic, Smile } from 'lucide-react';

const projects = [
  {
    title: "AI Voice Assistant System",
    description: "Real-time speech recognition + response system designed for smart automation.",
    icon: Mic,
    tags: ["Python", "OpenAI", "Speech Recognition"],
    link: "https://github.com/ragucreation"
  },
  {
    title: "Emotion Detection System",
    description: "Detects human emotions using face + voice analysis for better user interaction.",
    icon: Smile,
    tags: ["Computer Vision", "Deep Learning", "Real-time"],
    link: "https://github.com/ragucreation"
  },
  {
    title: "Raspberry Pi AI Systems",
    description: "Smart automation + IoT-based AI projects for physical environment control.",
    icon: Cpu,
    tags: ["IoT", "Hardware", "Automation"],
    link: "https://github.com/ragucreation"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 bg-background">
      <div className="apple-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Featured Work</h2>
            <p className="text-foreground/50 text-lg">Real-world AI implementations and experiments.</p>
          </div>
          <a 
            href="https://github.com/ragucreation" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-foreground/70 hover:text-foreground transition-colors"
          >
            Explore more on GitHub <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative p-8 glass rounded-[2.5rem] flex flex-col h-full overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <project.icon className="w-24 h-24" />
              </div>
              
              <div className="relative z-10">
                <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center mb-6">
                  <project.icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                <p className="text-foreground/50 mb-8 flex-grow">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-foreground/5 rounded-full text-xs font-mono text-foreground/40">
                      {tag}
                    </span>
                  ))}
                </div>

                <a 
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold hover:text-foreground transition-colors"
                >
                  View Project <Github className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
