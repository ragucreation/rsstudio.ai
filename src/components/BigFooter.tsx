import { Github, Mail, Linkedin, Twitter, ArrowUpRight } from 'lucide-react';

export default function BigFooter() {
  const currentYear = new Date().getFullYear();
  
  const links = {
    Solutions: [
      { name: 'Email Automation', href: '#solutions' },
      { name: 'AI Chatbots', href: '#solutions' },
      { name: 'Voice Systems', href: '#solutions' },
      { name: 'Workflow Design', href: '#solutions' },
    ],
    Company: [
      { name: 'About', href: '#about' },
      { name: 'Services', href: '#services' },
      { name: 'Projects', href: '#projects' },
      { name: 'Contact', href: '#contact' },
    ],
    Social: [
      { name: 'LinkedIn', href: 'https://www.linkedin.com/in/raguvaran-r-058175270/', icon: Linkedin },
      { name: 'GitHub', href: 'https://github.com/ragucreation', icon: Github },
      { name: 'Fiverr', href: 'https://www.fiverr.com/ragu_055', icon: ArrowUpRight },
      { name: 'Upwork', href: 'https://www.upwork.com/freelancers/~0140ce69194e106562?mp_source=share', icon: ArrowUpRight },
    ]
  };

  return (
    <footer className="bg-background border-t border-foreground/5 pt-24 pb-12">
      <div className="apple-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
          <div className="col-span-1 lg:col-span-2">
            <div className="text-3xl font-bold tracking-tighter mb-6">rsstudio.ai</div>
            <p className="text-foreground/50 max-w-sm mb-8 leading-relaxed">
              Building the future of business automation through advanced AI systems. 
              Less manual work, faster response, lower cost.
            </p>
            <div className="flex gap-4">
              <a href="mailto:rsstudio.ai.freelance@gmail.com" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-foreground/10 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
              <a href="https://github.com/ragucreation" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-foreground/10 transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/raguvaran-r-058175270/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-foreground/10 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6">Solutions</h4>
            <ul className="space-y-4">
              {links.Solutions.map(link => (
                <li key={link.name}>
                  <a href={link.href} className="text-foreground/40 hover:text-foreground transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Social</h4>
            <ul className="space-y-4">
              {links.Social.map(link => (
                <li key={link.name}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-foreground/40 hover:text-foreground transition-colors text-sm flex items-center gap-2">
                    {link.name} <link.icon className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-foreground/5 gap-6">
          <p className="text-foreground/20 text-xs font-mono">
            &copy; {currentYear} RSSTUDIO.AI. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-foreground/20 hover:text-foreground transition-colors text-xs">Privacy Policy</a>
            <a href="#" className="text-foreground/20 hover:text-foreground transition-colors text-xs">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
