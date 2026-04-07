import { ArrowDown, Github, Linkedin, Mail, MapPin, Download, Sparkles, Twitter, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { usePersona } from "@/config/PersonaContext";

const socialIcons: Record<string, typeof Github> = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
  twitter: Twitter,
  dribbble: Sparkles,
};

const Hero = () => {
  const { config } = usePersona();

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 py-20">
      <div className="absolute inset-0 animated-gradient-bg" />
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, hsl(var(--primary) / 0.3) 1px, transparent 0)',
        backgroundSize: '60px 60px'
      }} />
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-[100px] animate-pulse-glow" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-pulse-glow" style={{ animationDelay: '1.5s' }} />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="space-y-6">
              <motion.div 
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-muted-foreground"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                </span>
                <MapPin className="w-4 h-4" />
                {config.location}
              </motion.div>
              
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <p className="text-lg md:text-xl text-muted-foreground mb-2 tracking-wide">Hello, I'm</p>
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none" style={{ fontFamily: "var(--font-heading)" }}>
                  {config.name.first}
                  <br />
                  <span className="text-gradient">{config.name.last}</span>
                </h1>
              </motion.div>
              
              <motion.div className="flex items-center gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                <div className="h-px w-12 bg-gradient-to-r from-primary to-accent" />
                <p className="text-xl md:text-2xl font-medium text-gradient-subtle">{config.title}</p>
              </motion.div>
            </div>

            <motion.p 
              className="text-lg text-muted-foreground max-w-lg leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              dangerouslySetInnerHTML={{ __html: config.heroDescription }}
            />

            <motion.div 
              className="grid grid-cols-2 sm:grid-cols-4 gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              {config.stats.map((stat, index) => (
                <div key={index} className="glass rounded-2xl p-4 text-center hover:glow transition-all duration-500 group">
                  <p className="text-3xl md:text-4xl font-bold text-gradient">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1 group-hover:text-foreground transition-colors">{stat.label}</p>
                </div>
              ))}
            </motion.div>

            <motion.div className="flex flex-wrap gap-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
              <a href={`${config.domain}/#contact`}>
                <Button size="lg" className="group glow hover:scale-105 transition-all duration-300">
                  <Sparkles className="w-4 h-4 mr-2 group-hover:animate-pulse" />
                  Let's Work Together
                </Button>
              </a>
              <a href={`/${config.cvFileName}`} target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="group hover:border-primary/50 transition-all">
                  <Download className="w-4 h-4 mr-2 group-hover:-translate-y-1 transition-transform" />
                  Download CV
                </Button>
              </a>
            </motion.div>

            <motion.div className="flex items-center gap-4 pt-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
              <span className="text-sm text-muted-foreground">Find me on</span>
              <div className="flex gap-2">
                {config.social.map((social, index) => {
                  const Icon = socialIcons[social.platform] || Globe;
                  return (
                    <a key={index} href={social.url} target="_blank" rel="noopener noreferrer"
                      className="p-3 rounded-xl glass hover:border-primary/50 hover:glow transition-all duration-300 group"
                      aria-label={social.label}
                    >
                      <Icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Decorative card instead of photo */}
          <motion.div 
            className="flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative">
              <div className="absolute -inset-8 rounded-full bg-gradient-to-r from-primary via-purple-500 to-accent opacity-30 blur-3xl animate-pulse-glow" />
              <div className="relative">
                <div className="w-80 h-80 md:w-[420px] md:h-[420px] rounded-3xl overflow-hidden gradient-border glow flex items-center justify-center bg-card/40">
                  <div className="text-center p-8">
                    <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6">
                      <span className="text-5xl font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>
                        {config.name.initials}
                      </span>
                    </div>
                    <p className="text-2xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>{config.name.full}</p>
                    <p className="text-muted-foreground mt-2">{config.title}</p>
                  </div>
                </div>
                
                {config.floatingBadges.map((badge, i) => {
                  const positions = [
                    "absolute -top-4 -left-4",
                    "absolute top-1/4 -right-6",
                    "absolute bottom-1/4 -left-8",
                  ];
                  return (
                    <motion.div key={i}
                      className={`${positions[i]} glass rounded-2xl px-4 py-2 animate-float`}
                      style={{ animationDelay: `${i * 2}s` }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1 + i * 0.2 }}
                    >
                      <span className="text-sm font-mono font-medium text-primary">{badge}</span>
                    </motion.div>
                  );
                })}
                
                <motion.div 
                  className="absolute -bottom-6 -right-4 glass-strong rounded-2xl px-6 py-4 glow"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1 }}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                    </span>
                    <p className="text-sm font-semibold">{config.availability.status}</p>
                  </div>
                  <p className="text-xs text-muted-foreground">{config.availability.types}</p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div 
          className="absolute -bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ delay: 1.5, y: { repeat: Infinity, duration: 2 } }}
        >
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <ArrowDown className="w-5 h-5" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
