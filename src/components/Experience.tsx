import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Calendar, MapPin, CheckCircle2, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { usePersona } from "@/config/PersonaContext";

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15 } } };
const itemVariants = { hidden: { opacity: 0, x: -30 }, visible: { opacity: 1, x: 0 } };

const Experience = () => {
  const { config } = usePersona();

  return (
    <section id="experience" className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, hsl(var(--muted-foreground) / 0.1) 1px, transparent 0)', backgroundSize: '50px 50px' }} />
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/3 left-0 w-80 h-80 bg-accent/10 rounded-full blur-[120px]" />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-muted-foreground mb-6">
            <TrendingUp className="w-4 h-4 text-primary" />
            Career Journey
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6" style={{ fontFamily: "var(--font-heading)" }}>
            Work <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {config.experienceStats[0].value} of building and delivering results
          </p>
        </motion.div>

        <motion.div className="relative" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <div className="absolute left-8 md:left-12 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent" />
          <div className="space-y-8">
            {config.experiences.map((exp, index) => (
              <motion.div key={index} variants={itemVariants} className="relative pl-20 md:pl-28">
                <div className={`absolute left-6 md:left-10 top-8 w-4 h-4 rounded-full border-4 border-background z-10 ${exp.current ? 'bg-primary shadow-lg shadow-primary/50' : 'bg-muted-foreground/50'}`}>
                  {exp.current && <span className="absolute -inset-2 rounded-full animate-ping bg-primary/30" />}
                </div>
                <Card className={`glass transition-all duration-500 hover:-translate-y-1 ${exp.current ? 'border-primary/30 glow' : 'hover:border-primary/20'}`}>
                  <CardContent className="p-8">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl md:text-2xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>{exp.title}</h3>
                          {exp.current && <Badge className="bg-primary/20 text-primary border-primary/30">Current</Badge>}
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Briefcase className="w-4 h-4 text-primary" />
                            {exp.companyUrl ? (
                              <a href={exp.companyUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground hover:text-primary transition-colors underline-offset-4 hover:underline">{exp.company}</a>
                            ) : (
                              <span className="font-medium text-foreground">{exp.company}</span>
                            )}
                          </div>
                          <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /><span>{exp.location}</span></div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground glass px-4 py-2 rounded-full">
                        <Calendar className="w-4 h-4" />{exp.period}
                      </div>
                    </div>
                    <ul className="space-y-3 mb-6">
                      {exp.highlights.map((highlight, hi) => (
                        <li key={hi} className="flex gap-3 text-muted-foreground">
                          <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, ti) => (
                        <Badge key={ti} variant="secondary" className="bg-secondary/50">{tech}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div className="mt-16 glass rounded-2xl p-8" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {config.experienceStats.map((stat, index) => (
              <div key={index}>
                <p className="text-3xl md:text-4xl font-bold text-gradient">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
