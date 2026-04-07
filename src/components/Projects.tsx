import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, ArrowUpRight, Globe, Layers, FileText } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { usePersona } from "@/config/PersonaContext";

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.2 } } };
const itemVariants = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } };

const Projects = () => {
  const { config } = usePersona();

  return (
    <section id="projects" className="py-16 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-muted-foreground mb-6">
            <Layers className="w-4 h-4 text-accent" />
            Featured Work
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6" style={{ fontFamily: "var(--font-heading)" }}>
            Selected <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Real projects with measurable business impact</p>
        </motion.div>

        <motion.div className="space-y-8" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          {config.projects.map((project, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className={`group glass hover:border-primary/30 transition-all duration-500 overflow-hidden ${project.featured ? 'hover:glow' : ''}`}>
                <div className={`h-1 bg-gradient-to-r ${project.gradient}`} />
                <CardContent className="p-8 md:p-12">
                  <div className={`grid ${project.featured ? 'lg:grid-cols-5' : 'lg:grid-cols-4'} gap-8 items-start`}>
                    <div className={project.featured ? 'lg:col-span-3' : 'lg:col-span-2'}>
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-3xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>{project.title}</h3>
                            {project.featured && <Badge className="bg-primary/20 text-primary border-primary/30">Featured</Badge>}
                          </div>
                          <p className="text-muted-foreground font-medium">{project.subtitle}</p>
                        </div>
                        <Button variant="ghost" size="icon" className="group-hover:bg-primary/10 transition-colors" asChild>
                          <a href={`https://${project.url}`} target="_blank" rel="noopener noreferrer">
                            <ArrowUpRight className="w-5 h-5 group-hover:text-primary transition-colors" />
                          </a>
                        </Button>
                      </div>
                      <p className="text-muted-foreground leading-relaxed mb-4">{project.description}</p>
                      {project.featured && <p className="text-sm text-muted-foreground leading-relaxed">{project.longDescription}</p>}
                    </div>
                    <div className={project.featured ? 'lg:col-span-2' : 'lg:col-span-2'}>
                      <div className="flex gap-6 mb-6">
                        {project.metrics.map((metric, mi) => (
                          <div key={mi} className="text-center">
                            <div className="inline-flex p-3 rounded-xl bg-secondary/50 mb-2">
                              <metric.icon className="w-5 h-5 text-primary" />
                            </div>
                            <p className="text-xl font-bold">{metric.value}</p>
                            <p className="text-xs text-muted-foreground">{metric.label}</p>
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tech.map((tech, ti) => (
                          <Badge key={ti} variant="secondary" className="bg-secondary/50 hover:bg-secondary transition-colors">{tech}</Badge>
                        ))}
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <Button variant="outline" className="flex-1 group/btn hover:border-primary/50" asChild>
                          <a href={`https://${project.url}`} target="_blank" rel="noopener noreferrer">
                            <Globe className="w-4 h-4 mr-2" />Visit Site
                            <ExternalLink className="w-4 h-4 ml-2 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
                          </a>
                        </Button>
                        {project.hasCaseStudy && (
                          <Button variant="outline" className="flex-1 group/btn hover:border-accent/50 hover:bg-accent/10" asChild>
                            <Link to={`/case-study/${project.slug}`}>
                              <FileText className="w-4 h-4 mr-2" />Case Study
                            </Link>
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div className="text-center mt-8" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <p className="text-muted-foreground">
            More projects available on request • <a href="#contact" className="text-primary hover:underline">Get in touch</a>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
