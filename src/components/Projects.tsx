import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Users, Database, CreditCard, ArrowUpRight, Globe, Layers, FileText } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const projects = [
  {
    title: "TrueHearted",
    subtitle: "Dating & Social Platform",
    slug: "truehearted",
    url: "truehearted.co.ke",
    description: "A full-featured dating web application with comprehensive onboarding flows, user profiles, matching algorithms, and premium paid features powered by PayPal integration.",
    longDescription: "Built from scratch to handle 50,000+ active users with real-time matching, chat features, and a MySQL-backed system tracking user interactions, payments, and transaction history.",
    tech: ["React", "Node.js", "Express", "MySQL", "PayPal API", "Webhooks", "JWT"],
    metrics: [
      { icon: Users, value: "50K+", label: "Active Users" },
      { icon: CreditCard, value: "5K+", label: "Transactions" },
    ],
    gradient: "from-rose-500 via-pink-500 to-purple-500",
    featured: true,
    hasCaseStudy: true
  },
  {
    title: "Origin Homes",
    subtitle: "Real Estate Property Platform",
    slug: "originhomes",
    url: "originhomes.co.ke",
    description: "Premium real estate listing platform for the Kenyan market, featuring property search, filtering by location/price/type, and new development showcases across Nairobi.",
    longDescription: "A comprehensive property platform enabling buyers and renters to browse premium homes, apartments, and commercial spaces across Kenya's top cities with advanced search and filtering.",
    tech: ["React", "Node.js", "PostgreSQL", "REST API", "SEO", "Responsive Design"],
    metrics: [
      { icon: Database, value: "500+", label: "Listings" },
      { icon: Globe, value: "30+", label: "Locations" },
    ],
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    featured: true,
    hasCaseStudy: true
  },
  {
    title: "Machoka Law Advocates",
    subtitle: "Professional Law Firm Website",
    slug: "machoka-law",
    url: "machokalawadvocates.com",
    description: "Law firm website with responsive pages, service sections, and contact inquiries. Delivered a clean structure and lightweight pages for faster load time.",
    longDescription: "Professional legal services website featuring SEO-friendly layout, reliable hosting updates, and streamlined contact/lead capture for client acquisition.",
    tech: ["HTML5", "PHP", "MySQL", "SEO", "Responsive Design"],
    metrics: [
      { icon: Globe, value: "SEO", label: "Optimized" },
      { icon: Users, value: "Fast", label: "Load Time" },
    ],
    gradient: "from-blue-500 via-indigo-500 to-violet-500",
    featured: false,
    hasCaseStudy: false
  },
  {
    title: "Beavoren Ventures",
    subtitle: "Corporate Business Website",
    slug: "beavoren-ventures",
    url: "beavorenventures.co.ke",
    description: "Business website with modern layout, service pages, and lead/contact capture. Focused on user-friendly navigation and maintainable updates.",
    longDescription: "Lightweight pages optimized for faster load times, with a clean design and professional branding for enhanced business presence.",
    tech: ["HTML5", "PHP", "MySQL", "JavaScript", "Deployment"],
    metrics: [
      { icon: Globe, value: "Modern", label: "Design" },
      { icon: Users, value: "Lead", label: "Capture" },
    ],
    gradient: "from-amber-500 via-orange-500 to-red-500",
    featured: false,
    hasCaseStudy: false
  },
  {
    title: "Karanja & Gisore Advocates",
    subtitle: "Legal Services Website",
    slug: "karanja-gisore",
    url: "karanjagisore.com",
    description: "Law firm website with layout updates, faster-loading pages, and reliability. Supported content updates and contact/lead flows.",
    longDescription: "Professional legal services website maintained for performance and security, with streamlined client inquiry processes and operational updates.",
    tech: ["HTML5", "PHP", "MySQL", "Maintenance", "Security"],
    metrics: [
      { icon: Globe, value: "Reliable", label: "Uptime" },
      { icon: Users, value: "Client", label: "Focused" },
    ],
    gradient: "from-slate-500 via-gray-500 to-zinc-500",
    featured: false,
    hasCaseStudy: false
  },
  {
    title: "Origin Homes",
    subtitle: "Real Estate Listing Platform",
    slug: "origin-homes",
    url: "originhomes.co.ke",
    description: "A premium real estate platform for the Kenyan market featuring property listings for sale and rent, advanced search with filters by location, type, and price, and new development showcases.",
    longDescription: "Full-featured property portal with verified listings across Nairobi's premium neighbourhoods, viewing bookings, dark mode support, and multi-category browsing for apartments, villas, townhouses, commercial spaces, and land.",
    tech: ["React", "Node.js", "MySQL", "REST API", "Responsive Design", "SEO"],
    metrics: [
      { icon: Database, value: "2K+", label: "Properties" },
      { icon: Globe, value: "Premium", label: "Listings" },
    ],
    gradient: "from-yellow-500 via-amber-500 to-orange-500",
    featured: true,
    hasCaseStudy: true
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
};

const Projects = () => {
  return (
    <section id="projects" className="py-16 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-muted-foreground mb-6">
            <Layers className="w-4 h-4 text-accent" />
            Featured Work
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Selected <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real systems serving real users with live links and measurable business impact
          </p>
        </motion.div>

        <motion.div 
          className="space-y-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card 
                className={`group glass hover:border-primary/30 transition-all duration-500 overflow-hidden ${
                  project.featured ? 'hover:glow' : ''
                }`}
              >
                {/* Gradient top bar */}
                <div className={`h-1 bg-gradient-to-r ${project.gradient}`} />
                
                <CardContent className="p-8 md:p-12">
                  <div className={`grid ${project.featured ? 'lg:grid-cols-5' : 'lg:grid-cols-4'} gap-8 items-start`}>
                    {/* Left: Title & Description */}
                    <div className={project.featured ? 'lg:col-span-3' : 'lg:col-span-2'}>
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-3xl font-bold">{project.title}</h3>
                            {project.featured && (
                              <Badge className="bg-primary/20 text-primary border-primary/30">Featured</Badge>
                            )}
                          </div>
                          <p className="text-muted-foreground font-medium">{project.subtitle}</p>
                        </div>
                        <Button variant="ghost" size="icon" className="group-hover:bg-primary/10 transition-colors" asChild>
                          <a href={`https://${project.url}`} target="_blank" rel="noopener noreferrer">
                            <ArrowUpRight className="w-5 h-5 group-hover:text-primary transition-colors" />
                          </a>
                        </Button>
                      </div>
                      
                      <p className="text-muted-foreground leading-relaxed mb-4">
                        {project.description}
                      </p>
                      
                      {project.featured && (
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {project.longDescription}
                        </p>
                      )}
                    </div>

                    {/* Right: Metrics & Tech */}
                    <div className={project.featured ? 'lg:col-span-2' : 'lg:col-span-2'}>
                      {/* Metrics */}
                      <div className="flex gap-6 mb-6">
                        {project.metrics.map((metric, metricIndex) => (
                          <div key={metricIndex} className="text-center">
                            <div className="inline-flex p-3 rounded-xl bg-secondary/50 mb-2">
                              <metric.icon className="w-5 h-5 text-primary" />
                            </div>
                            <p className="text-xl font-bold">{metric.value}</p>
                            <p className="text-xs text-muted-foreground">{metric.label}</p>
                          </div>
                        ))}
                      </div>

                      {/* Tech stack */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tech.map((tech, techIndex) => (
                          <Badge 
                            key={techIndex} 
                            variant="secondary" 
                            className="bg-secondary/50 hover:bg-secondary transition-colors"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3">
                        <Button variant="outline" className="flex-1 group/btn hover:border-primary/50" asChild>
                          <a href={`https://${project.url}`} target="_blank" rel="noopener noreferrer">
                            <Globe className="w-4 h-4 mr-2" />
                            Visit Site
                            <ExternalLink className="w-4 h-4 ml-2 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
                          </a>
                        </Button>
                        
                        {project.hasCaseStudy && (
                          <Button variant="outline" className="flex-1 group/btn hover:border-accent/50 hover:bg-accent/10" asChild>
                            <Link to={`/case-study/${project.slug}`}>
                              <FileText className="w-4 h-4 mr-2" />
                              Case Study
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

        {/* More projects hint */}
        <motion.div 
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-muted-foreground">
            More projects available on request • <a href="#contact" className="text-primary hover:underline">Get in touch</a>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;