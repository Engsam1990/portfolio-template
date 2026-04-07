import { 
  Code2, Server, Database, Cloud, CreditCard, Shield,
  GraduationCap, Globe, Coffee, Heart, BookOpen, Mountain,
  Palette, Figma, Layers, Pen, Eye, Sparkles,
  Briefcase, Target, BarChart3, Users, Rocket, Zap
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type PersonaType = "developer" | "designer" | "freelancer";

export interface ThemeColors {
  primary: string;
  accent: string;
  glowPrimary: string;
  glowAccent: string;
  gradientText: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Highlight {
  icon: LucideIcon;
  label: string;
}

export interface Value {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface SkillCategory {
  icon: LucideIcon;
  title: string;
  description: string;
  skills: { name: string; level: number }[];
  color: "primary" | "accent";
}

export interface Project {
  title: string;
  subtitle: string;
  slug: string;
  url: string;
  description: string;
  longDescription: string;
  tech: string[];
  metrics: { icon: LucideIcon; value: string; label: string }[];
  gradient: string;
  featured: boolean;
  hasCaseStudy: boolean;
}

export interface Experience {
  title: string;
  company: string;
  companyUrl: string | null;
  location: string;
  period: string;
  type: string;
  current: boolean;
  highlights: string[];
  technologies: string[];
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  image?: string;
  videoUrl?: string;
  videoThumbnail?: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  phoneDisplay: string;
  location: string;
  timezone: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  label: string;
}

export interface SiteConfig {
  persona: PersonaType;
  name: {
    first: string;
    last: string;
    full: string;
    initials: string;
  };
  title: string;
  tagline: string;
  location: string;
  bio: string;
  heroDescription: string;
  availability: {
    status: string;
    types: string;
  };
  cvFileName: string;
  domain: string;
  stats: Stat[];
  highlights: Highlight[];
  interests: string[];
  values: Value[];
  funFact: string;
  skillCategories: SkillCategory[];
  overallSkills: { name: string; value: number; color: string }[];
  additionalTech: string[];
  projects: Project[];
  experiences: Experience[];
  experienceStats: Stat[];
  testimonials: Testimonial[];
  contact: ContactInfo;
  social: SocialLink[];
  floatingBadges: string[];
  theme: ThemeColors;
  fonts: {
    heading: string;
    body: string;
    mono: string;
    importUrl: string;
  };
}

// ============================================
// DEVELOPER PERSONA
// ============================================
const developerConfig: SiteConfig = {
  persona: "developer",
  name: { first: "Alex", last: "Chen", full: "Alex Chen", initials: "AC" },
  title: "Full-Stack Developer",
  tagline: "Building scalable web platforms that matter",
  location: "San Francisco, CA",
  bio: `I'm a passionate full-stack developer with over 7 years of experience building scalable web applications. I specialize in creating robust, user-friendly platforms that solve real-world problems.\n\nMy journey in tech started with curiosity about how websites work, which led me to dive deep into web development. Today, I've had the privilege of building platforms that serve thousands of users.\n\nWhen I'm not coding, you'll find me contributing to open-source projects or exploring new technologies.`,
  heroDescription: `I craft <span class="text-foreground font-medium">production-grade web platforms</span> that scale. From React frontends to Node.js backends, backed by PostgreSQL. Currently powering platforms serving <span class="text-primary font-semibold">50,000+ users</span>.`,
  availability: { status: "Available for hire", types: "Full-time / Contract" },
  cvFileName: "Resume.pdf",
  domain: "https://example.com",
  stats: [
    { value: "50K+", label: "Users Served" },
    { value: "30+", label: "Projects Built" },
    { value: "99.9%", label: "Uptime" },
    { value: "7+", label: "Years Building" },
  ],
  highlights: [
    { icon: GraduationCap, label: "CS Degree" },
    { icon: Code2, label: "7+ Years Experience" },
    { icon: Globe, label: "Remote-First" },
    { icon: Coffee, label: "Coffee Powered" },
  ],
  interests: ["Open Source", "Tech Writing", "System Design", "Hiking", "Photography", "Sci-Fi Books"],
  values: [
    { title: "Clean Code", description: "Writing maintainable, well-documented code that future developers will thank me for.", icon: Code2 },
    { title: "User-Centric", description: "Every feature starts with understanding the end user's needs and pain points.", icon: Heart },
    { title: "Continuous Learning", description: "Technology evolves fast, and I'm committed to staying current with best practices.", icon: BookOpen },
    { title: "Problem Solving", description: "I love tackling complex challenges and finding elegant solutions.", icon: Mountain },
  ],
  funFact: "I've consumed approximately 2,000+ cups of coffee while building the platforms I've worked on. My preferred fuel? A perfectly brewed single-origin! ☕",
  skillCategories: [
    { icon: Code2, title: "Frontend Development", description: "Building responsive, performant user interfaces", skills: [{ name: "React", level: 95 }, { name: "TypeScript", level: 90 }, { name: "Tailwind CSS", level: 95 }, { name: "Next.js", level: 85 }], color: "primary" },
    { icon: Server, title: "Backend Development", description: "Scalable server-side architecture", skills: [{ name: "Node.js", level: 90 }, { name: "Python", level: 85 }, { name: "REST APIs", level: 95 }, { name: "GraphQL", level: 80 }], color: "accent" },
    { icon: Database, title: "Database & Storage", description: "Optimized data management solutions", skills: [{ name: "PostgreSQL", level: 95 }, { name: "MongoDB", level: 85 }, { name: "Redis", level: 80 }, { name: "Prisma", level: 85 }], color: "primary" },
    { icon: Cloud, title: "Cloud & DevOps", description: "Infrastructure and deployment automation", skills: [{ name: "AWS", level: 85 }, { name: "Docker", level: 80 }, { name: "CI/CD", level: 90 }, { name: "Kubernetes", level: 70 }], color: "accent" },
    { icon: CreditCard, title: "Payment Integration", description: "Secure transaction processing", skills: [{ name: "Stripe", level: 95 }, { name: "PayPal", level: 90 }, { name: "Webhooks", level: 90 }, { name: "PCI DSS", level: 85 }], color: "primary" },
    { icon: Shield, title: "Security & Performance", description: "Protecting and optimizing applications", skills: [{ name: "OAuth 2.0", level: 90 }, { name: "JWT", level: 95 }, { name: "Caching", level: 85 }, { name: "SEO", level: 80 }], color: "accent" },
  ],
  overallSkills: [
    { name: "Frontend", value: 94, color: "hsl(262, 83%, 58%)" },
    { name: "Backend", value: 90, color: "hsl(173, 80%, 40%)" },
    { name: "Database", value: 89, color: "hsl(262, 83%, 68%)" },
    { name: "DevOps", value: 82, color: "hsl(173, 80%, 50%)" },
  ],
  additionalTech: ["Git", "GitHub Actions", "Vercel", "Postman", "Figma", "Linux", "Redis", "Socket.io", "Jest", "Playwright"],
  projects: [
    { title: "SaaS Platform", subtitle: "B2B Collaboration Tool", slug: "saas-platform", url: "example.com", description: "A full-featured SaaS platform with real-time collaboration, team management, and subscription billing.", longDescription: "Built to handle 50,000+ users with real-time features and a PostgreSQL-backed system.", tech: ["React", "Node.js", "PostgreSQL", "Stripe", "WebSockets"], metrics: [{ icon: Users, value: "50K+", label: "Active Users" }, { icon: CreditCard, value: "5K+", label: "Transactions" }], gradient: "from-violet-500 via-purple-500 to-indigo-500", featured: true, hasCaseStudy: true },
    { title: "E-Commerce Store", subtitle: "Online Retail Platform", slug: "ecommerce", url: "example.com", description: "Modern e-commerce platform with inventory management, payment processing, and analytics dashboard.", longDescription: "Full-stack solution with admin panel, order tracking, and automated notifications.", tech: ["Next.js", "Prisma", "Stripe", "Tailwind"], metrics: [{ icon: Database, value: "10K+", label: "Products" }, { icon: Globe, value: "Global", label: "Shipping" }], gradient: "from-emerald-500 via-teal-500 to-cyan-500", featured: true, hasCaseStudy: true },
    { title: "Analytics Dashboard", subtitle: "Business Intelligence Tool", slug: "analytics", url: "example.com", description: "Real-time analytics dashboard with customizable widgets and automated reporting.", longDescription: "Data visualization platform processing millions of events daily.", tech: ["React", "D3.js", "Python", "AWS"], metrics: [{ icon: Globe, value: "Real-time", label: "Updates" }, { icon: Users, value: "Fast", label: "Queries" }], gradient: "from-blue-500 via-indigo-500 to-violet-500", featured: false, hasCaseStudy: false },
  ],
  experiences: [
    { title: "Senior Full-Stack Developer", company: "TechCorp", companyUrl: null, location: "San Francisco, CA", period: "2022 — Present", type: "Full-time", current: true, highlights: ["Lead development of microservices architecture serving 50K+ users", "Reduced API response times by 60% through caching and query optimization", "Mentored junior developers and established coding standards"], technologies: ["React", "Node.js", "PostgreSQL", "AWS", "Docker"] },
    { title: "Full-Stack Developer", company: "StartupXYZ", companyUrl: null, location: "Remote", period: "2019 — 2022", type: "Full-time", current: false, highlights: ["Built core product features from scratch to 10K MAU", "Implemented CI/CD pipelines reducing deployment time by 80%", "Designed and maintained RESTful APIs and database schemas"], technologies: ["React", "Python", "MongoDB", "GCP"] },
    { title: "Frontend Developer", company: "AgencyPro", companyUrl: null, location: "New York, NY", period: "2017 — 2019", type: "Full-time", current: false, highlights: ["Delivered 20+ client websites with pixel-perfect designs", "Improved page load times by 40% through optimization", "Collaborated closely with design team on UI/UX"], technologies: ["React", "JavaScript", "CSS", "WordPress"] },
  ],
  experienceStats: [
    { value: "7+", label: "Years Experience" },
    { value: "3", label: "Companies" },
    { value: "30+", label: "Projects Delivered" },
    { value: "50K+", label: "Users Impacted" },
  ],
  testimonials: [
    { name: "Sarah Johnson", role: "CTO", company: "TechStartup", content: "An exceptional developer who delivers high-quality code consistently. Their expertise in React and Node.js helped us scale to 50K+ users.", rating: 5, image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face" },
    { name: "Mike Roberts", role: "Product Manager", company: "InnovateCo", content: "Brilliant problem solver with great communication skills. Always delivers on time with clean, maintainable code.", rating: 5, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face" },
    { name: "Emily Chen", role: "CEO", company: "DataFlow", content: "The attention to detail and commitment to quality is remarkable. Delivered a complex dashboard ahead of schedule with zero bugs.", rating: 5, image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face" },
  ],
  contact: { email: "hello@example.com", phone: "+1234567890", phoneDisplay: "+1 (234) 567-890", location: "San Francisco, CA", timezone: "PST (UTC-8)" },
  social: [
    { platform: "github", url: "https://github.com", label: "GitHub" },
    { platform: "linkedin", url: "https://linkedin.com", label: "LinkedIn" },
    { platform: "email", url: "mailto:hello@example.com", label: "Email" },
  ],
  floatingBadges: ["React.js", "Node.js", "PostgreSQL"],
  theme: {
    primary: "262 83% 58%",
    accent: "173 80% 40%",
    glowPrimary: "262 83% 58%",
    glowAccent: "173 80% 40%",
    gradientText: "from-primary via-purple-400 to-accent",
  },
  fonts: {
    heading: "'Space Grotesk', sans-serif",
    body: "'Inter', sans-serif",
    mono: "'JetBrains Mono', monospace",
    importUrl: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
  },
};

// ============================================
// DESIGNER PERSONA
// ============================================
const designerConfig: SiteConfig = {
  persona: "designer",
  name: { first: "Maya", last: "Studio", full: "Maya Studio", initials: "MS" },
  title: "UI/UX Designer",
  tagline: "Crafting beautiful digital experiences",
  location: "London, UK",
  bio: `I'm a creative UI/UX designer with a passion for creating stunning, intuitive digital experiences. With 6+ years of experience, I blend aesthetics with functionality.\n\nFrom brand identity to complex product design, I bring ideas to life through thoughtful visual storytelling and user-centered design principles.\n\nWhen I'm not designing, I'm sketching, exploring art galleries, or experimenting with new design tools.`,
  heroDescription: `I create <span class="text-foreground font-medium">stunning digital experiences</span> that captivate and convert. From brand identity to product design, crafting interfaces used by <span class="text-primary font-semibold">millions of users</span>.`,
  availability: { status: "Open to projects", types: "Freelance / Contract" },
  cvFileName: "Portfolio.pdf",
  domain: "https://example.com",
  stats: [
    { value: "200+", label: "Projects Designed" },
    { value: "50+", label: "Happy Clients" },
    { value: "15+", label: "Awards Won" },
    { value: "6+", label: "Years Creating" },
  ],
  highlights: [
    { icon: Palette, label: "Design Lead" },
    { icon: Eye, label: "6+ Years Experience" },
    { icon: Globe, label: "International Clients" },
    { icon: Sparkles, label: "Award Winner" },
  ],
  interests: ["Typography", "Illustration", "Art Galleries", "Photography", "Travel", "Architecture"],
  values: [
    { title: "Visual Excellence", description: "Every pixel matters. I obsess over details to create visually stunning experiences.", icon: Eye },
    { title: "User Empathy", description: "Understanding users deeply to design interfaces that feel natural and delightful.", icon: Heart },
    { title: "Design Systems", description: "Building scalable, consistent design systems that grow with your product.", icon: Layers },
    { title: "Creative Innovation", description: "Pushing creative boundaries while maintaining usability and accessibility.", icon: Sparkles },
  ],
  funFact: "I've filled over 30 sketchbooks with wireframes and concepts. My best ideas still start with pen and paper! ✏️",
  skillCategories: [
    { icon: Palette, title: "Visual Design", description: "Creating stunning visual experiences", skills: [{ name: "UI Design", level: 98 }, { name: "Brand Identity", level: 95 }, { name: "Typography", level: 92 }, { name: "Color Theory", level: 95 }], color: "primary" },
    { icon: Users, title: "UX Research", description: "Understanding user needs deeply", skills: [{ name: "User Research", level: 90 }, { name: "Wireframing", level: 95 }, { name: "Prototyping", level: 92 }, { name: "Usability Testing", level: 88 }], color: "accent" },
    { icon: Layers, title: "Design Systems", description: "Building scalable component libraries", skills: [{ name: "Component Design", level: 95 }, { name: "Tokens & Variables", level: 90 }, { name: "Documentation", level: 85 }, { name: "Accessibility", level: 88 }], color: "primary" },
    { icon: Pen, title: "Motion & Interaction", description: "Bringing designs to life", skills: [{ name: "Micro-interactions", level: 90 }, { name: "Animation", level: 85 }, { name: "Lottie", level: 80 }, { name: "After Effects", level: 75 }], color: "accent" },
    { icon: Code2, title: "Design Tools", description: "Mastery of industry tools", skills: [{ name: "Figma", level: 98 }, { name: "Sketch", level: 90 }, { name: "Adobe CC", level: 92 }, { name: "Framer", level: 85 }], color: "primary" },
    { icon: Globe, title: "Web & Mobile", description: "Cross-platform design expertise", skills: [{ name: "Responsive Design", level: 95 }, { name: "iOS Guidelines", level: 88 }, { name: "Material Design", level: 85 }, { name: "Design Handoff", level: 92 }], color: "accent" },
  ],
  overallSkills: [
    { name: "Visual Design", value: 96, color: "hsl(340, 82%, 52%)" },
    { name: "UX Research", value: 90, color: "hsl(25, 95%, 53%)" },
    { name: "Prototyping", value: 92, color: "hsl(340, 82%, 62%)" },
    { name: "Design Systems", value: 88, color: "hsl(25, 95%, 63%)" },
  ],
  additionalTech: ["Webflow", "Principle", "InVision", "Zeplin", "Miro", "Notion", "Procreate", "Blender", "Spline", "Storybook"],
  projects: [
    { title: "FinTech App Redesign", subtitle: "Mobile Banking Experience", slug: "fintech-app", url: "example.com", description: "Complete redesign of a mobile banking app, improving user satisfaction by 45% and reducing support tickets by 60%.", longDescription: "End-to-end design process from research to high-fidelity prototypes with a comprehensive design system.", tech: ["Figma", "Prototyping", "Design System", "User Research"], metrics: [{ icon: Users, value: "2M+", label: "Users" }, { icon: Target, value: "45%", label: "Satisfaction ↑" }], gradient: "from-rose-500 via-pink-500 to-fuchsia-500", featured: true, hasCaseStudy: true },
    { title: "SaaS Dashboard", subtitle: "Analytics Platform Design", slug: "saas-dashboard", url: "example.com", description: "Designed an intuitive analytics dashboard with complex data visualizations and customizable widgets.", longDescription: "Created a design system with 200+ components supporting dark/light modes.", tech: ["Figma", "Design System", "Data Viz", "Accessibility"], metrics: [{ icon: Layers, value: "200+", label: "Components" }, { icon: Globe, value: "A11y", label: "Compliant" }], gradient: "from-violet-500 via-purple-500 to-indigo-500", featured: true, hasCaseStudy: true },
    { title: "E-commerce Brand", subtitle: "Luxury Fashion Store", slug: "ecommerce-brand", url: "example.com", description: "Brand identity and e-commerce design for a luxury fashion retailer, increasing conversions by 35%.", longDescription: "Full brand identity including logo, typography, photography direction, and web design.", tech: ["Brand Identity", "Shopify", "Photography", "Typography"], metrics: [{ icon: BarChart3, value: "35%", label: "Conversions ↑" }, { icon: Globe, value: "Global", label: "Launch" }], gradient: "from-amber-500 via-orange-500 to-red-500", featured: false, hasCaseStudy: false },
  ],
  experiences: [
    { title: "Senior UI/UX Designer", company: "DesignStudio", companyUrl: null, location: "London, UK", period: "2021 — Present", type: "Full-time", current: true, highlights: ["Lead design for products serving 2M+ users", "Built comprehensive design system with 200+ components", "Mentored 3 junior designers"], technologies: ["Figma", "Framer", "Design Systems", "User Research"] },
    { title: "UI/UX Designer", company: "CreativeAgency", companyUrl: null, location: "London, UK", period: "2019 — 2021", type: "Full-time", current: false, highlights: ["Designed 50+ client projects across fintech, health, and retail", "Improved average client conversion rates by 30%", "Established design process and documentation standards"], technologies: ["Figma", "Sketch", "Adobe CC", "InVision"] },
    { title: "Junior Designer", company: "StartupHub", companyUrl: null, location: "Manchester, UK", period: "2018 — 2019", type: "Full-time", current: false, highlights: ["Created UI designs for 3 startup products", "Conducted user research and usability testing", "Collaborated with developers on design implementation"], technologies: ["Sketch", "Adobe XD", "Principle", "Zeplin"] },
  ],
  experienceStats: [
    { value: "6+", label: "Years Designing" },
    { value: "3", label: "Studios" },
    { value: "200+", label: "Projects" },
    { value: "2M+", label: "Users Reached" },
  ],
  testimonials: [
    { name: "Tom Anderson", role: "CEO", company: "FinTech Corp", content: "Maya transformed our banking app. The redesign increased user satisfaction by 45% and significantly reduced support tickets. Her design thinking is world-class.", rating: 5, image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face" },
    { name: "Lisa Park", role: "Product Lead", company: "SaaS Inc", content: "The design system Maya built has been instrumental in scaling our product. Consistent, accessible, and beautiful.", rating: 5, image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face" },
    { name: "James Wilson", role: "Founder", company: "LuxBrand", content: "Maya has an incredible eye for detail. Our brand identity and e-commerce design exceeded all expectations.", rating: 5, image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face" },
  ],
  contact: { email: "hello@example.com", phone: "+441234567890", phoneDisplay: "+44 1234 567 890", location: "London, UK", timezone: "GMT (UTC+0)" },
  social: [
    { platform: "dribbble", url: "https://dribbble.com", label: "Dribbble" },
    { platform: "linkedin", url: "https://linkedin.com", label: "LinkedIn" },
    { platform: "email", url: "mailto:hello@example.com", label: "Email" },
  ],
  floatingBadges: ["Figma", "Design Systems", "Framer"],
  theme: {
    primary: "340 82% 52%",
    accent: "25 95% 53%",
    glowPrimary: "340 82% 52%",
    glowAccent: "25 95% 53%",
    gradientText: "from-primary via-pink-400 to-accent",
  },
  fonts: {
    heading: "'Sora', sans-serif",
    body: "'Inter', sans-serif",
    mono: "'JetBrains Mono', monospace",
    importUrl: "https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
  },
};

// ============================================
// FREELANCER PERSONA
// ============================================
const freelancerConfig: SiteConfig = {
  persona: "freelancer",
  name: { first: "Jordan", last: "Blake", full: "Jordan Blake", initials: "JB" },
  title: "Digital Consultant & Builder",
  tagline: "Turning ideas into profitable digital products",
  location: "Dubai, UAE",
  bio: `I'm a versatile digital consultant helping businesses launch and scale their online presence. With 8+ years of experience, I combine strategy, design, and development to deliver results.\n\nFrom MVPs for startups to enterprise solutions, I partner with ambitious founders and teams to build products that generate revenue and growth.\n\nI believe in shipping fast, measuring everything, and iterating based on real data.`,
  heroDescription: `I turn <span class="text-foreground font-medium">ideas into profitable digital products</span>. Strategy, design, and code — all under one roof. Helped clients generate <span class="text-primary font-semibold">$2M+ in revenue</span> through <span class="text-accent font-semibold">digital solutions</span>.`,
  availability: { status: "Accepting new clients", types: "Project-based / Retainer" },
  cvFileName: "Services_Deck.pdf",
  domain: "https://example.com",
  stats: [
    { value: "$2M+", label: "Revenue Generated" },
    { value: "100+", label: "Clients Served" },
    { value: "98%", label: "Client Retention" },
    { value: "8+", label: "Years Experience" },
  ],
  highlights: [
    { icon: Rocket, label: "100+ Launches" },
    { icon: Target, label: "Results-Driven" },
    { icon: Globe, label: "Global Clients" },
    { icon: Zap, label: "Fast Delivery" },
  ],
  interests: ["Entrepreneurship", "Growth Hacking", "Investing", "Travel", "Fitness", "Podcasts"],
  values: [
    { title: "Results First", description: "Every project is measured by business impact, not just deliverables.", icon: Target },
    { title: "Speed to Market", description: "Ship fast, learn fast. MVPs in weeks, not months.", icon: Rocket },
    { title: "Full Ownership", description: "I own the outcome end-to-end, from strategy to deployment.", icon: Briefcase },
    { title: "Data-Driven", description: "Decisions backed by analytics, A/B testing, and user feedback.", icon: BarChart3 },
  ],
  funFact: "I've launched products from 12 different countries. My best ideas come when I'm on a flight with no WiFi! ✈️",
  skillCategories: [
    { icon: Rocket, title: "Product Strategy", description: "From idea to market-ready product", skills: [{ name: "Product Roadmaps", level: 95 }, { name: "Market Research", level: 90 }, { name: "Competitive Analysis", level: 88 }, { name: "Business Models", level: 92 }], color: "primary" },
    { icon: Code2, title: "Web Development", description: "Full-stack implementation", skills: [{ name: "React / Next.js", level: 90 }, { name: "Node.js", level: 85 }, { name: "Shopify / WP", level: 88 }, { name: "No-Code Tools", level: 92 }], color: "accent" },
    { icon: Palette, title: "Design & Branding", description: "Visual identity that converts", skills: [{ name: "Landing Pages", level: 95 }, { name: "Brand Identity", level: 88 }, { name: "Conversion Design", level: 92 }, { name: "Email Design", level: 85 }], color: "primary" },
    { icon: BarChart3, title: "Growth & Marketing", description: "Data-driven growth strategies", skills: [{ name: "SEO", level: 90 }, { name: "Paid Ads", level: 85 }, { name: "Analytics", level: 92 }, { name: "CRO", level: 88 }], color: "accent" },
    { icon: CreditCard, title: "E-commerce", description: "Revenue-generating storefronts", skills: [{ name: "Shopify", level: 95 }, { name: "Stripe", level: 90 }, { name: "Inventory", level: 85 }, { name: "Fulfillment", level: 80 }], color: "primary" },
    { icon: Users, title: "Client Management", description: "Building lasting partnerships", skills: [{ name: "Communication", level: 98 }, { name: "Project Mgmt", level: 92 }, { name: "Scoping", level: 90 }, { name: "Delivery", level: 95 }], color: "accent" },
  ],
  overallSkills: [
    { name: "Strategy", value: 94, color: "hsl(45, 93%, 47%)" },
    { name: "Development", value: 88, color: "hsl(280, 67%, 52%)" },
    { name: "Design", value: 85, color: "hsl(45, 93%, 57%)" },
    { name: "Marketing", value: 90, color: "hsl(280, 67%, 62%)" },
  ],
  additionalTech: ["Webflow", "Zapier", "Airtable", "Notion", "Figma", "Google Analytics", "Hotjar", "Mailchimp", "HubSpot", "Calendly"],
  projects: [
    { title: "DTC Fashion Brand", subtitle: "E-commerce & Brand Launch", slug: "dtc-fashion", url: "example.com", description: "Built and launched a direct-to-consumer fashion brand from zero to $500K in first-year revenue.", longDescription: "Complete brand strategy, Shopify store, paid ads setup, and email marketing automation.", tech: ["Shopify", "Klaviyo", "Meta Ads", "Brand Strategy"], metrics: [{ icon: CreditCard, value: "$500K", label: "Year 1 Revenue" }, { icon: Users, value: "15K+", label: "Customers" }], gradient: "from-amber-500 via-yellow-500 to-orange-500", featured: true, hasCaseStudy: true },
    { title: "SaaS MVP Launch", subtitle: "Startup Product Development", slug: "saas-mvp", url: "example.com", description: "Designed and developed an MVP for a B2B SaaS startup, helping them raise $1.2M seed funding.", longDescription: "From product strategy to working prototype in 8 weeks.", tech: ["React", "Node.js", "PostgreSQL", "Stripe"], metrics: [{ icon: Rocket, value: "$1.2M", label: "Funding Raised" }, { icon: BarChart3, value: "8 Weeks", label: "To Launch" }], gradient: "from-violet-500 via-purple-500 to-fuchsia-500", featured: true, hasCaseStudy: true },
    { title: "Lead Gen Platform", subtitle: "Marketing Automation", slug: "lead-gen", url: "example.com", description: "Built an automated lead generation system that generates 500+ qualified leads per month.", longDescription: "Landing pages, ad campaigns, CRM integration, and automated follow-up sequences.", tech: ["Landing Pages", "HubSpot", "Google Ads", "Automation"], metrics: [{ icon: Target, value: "500+", label: "Leads/Month" }, { icon: Globe, value: "3x", label: "ROI" }], gradient: "from-emerald-500 via-teal-500 to-cyan-500", featured: false, hasCaseStudy: false },
  ],
  experiences: [
    { title: "Independent Digital Consultant", company: "Self-Employed", companyUrl: null, location: "Dubai, UAE", period: "2020 — Present", type: "Freelance", current: true, highlights: ["Worked with 100+ clients across 15 countries", "Generated $2M+ in revenue for clients", "Built and launched 50+ digital products"], technologies: ["React", "Shopify", "Webflow", "Growth"] },
    { title: "Digital Strategy Lead", company: "Agency360", companyUrl: null, location: "London, UK", period: "2018 — 2020", type: "Full-time", current: false, highlights: ["Led digital strategy for Fortune 500 clients", "Managed $5M+ in annual ad spend", "Grew team from 3 to 12 members"], technologies: ["Strategy", "Analytics", "Paid Media", "CRM"] },
    { title: "Web Developer", company: "DigitalFirst", companyUrl: null, location: "Manchester, UK", period: "2016 — 2018", type: "Full-time", current: false, highlights: ["Built 40+ client websites and applications", "Specialized in e-commerce and lead generation", "Achieved average 25% conversion rate improvement"], technologies: ["WordPress", "Shopify", "PHP", "JavaScript"] },
  ],
  experienceStats: [
    { value: "8+", label: "Years Experience" },
    { value: "100+", label: "Clients" },
    { value: "$2M+", label: "Revenue Generated" },
    { value: "15+", label: "Countries" },
  ],
  testimonials: [
    { name: "Ahmed Hassan", role: "Founder", company: "FashionDTC", content: "Jordan took us from zero to $500K in year one. His combination of strategy, design, and technical skills is rare and incredibly valuable.", rating: 5, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face" },
    { name: "Rachel Kim", role: "CEO", company: "TechStartup", content: "We raised $1.2M after Jordan built our MVP. He understood our vision immediately and delivered beyond expectations.", rating: 5, image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face" },
    { name: "David Mueller", role: "CMO", company: "GrowthCo", content: "Our lead generation tripled after working with Jordan. His data-driven approach to marketing is exactly what we needed.", rating: 5, image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face" },
  ],
  contact: { email: "hello@example.com", phone: "+971501234567", phoneDisplay: "+971 50 123 4567", location: "Dubai, UAE", timezone: "GST (UTC+4)" },
  social: [
    { platform: "linkedin", url: "https://linkedin.com", label: "LinkedIn" },
    { platform: "twitter", url: "https://twitter.com", label: "X / Twitter" },
    { platform: "email", url: "mailto:hello@example.com", label: "Email" },
  ],
  floatingBadges: ["Strategy", "Shopify", "Growth"],
  theme: {
    primary: "45 93% 47%",
    accent: "280 67% 52%",
    glowPrimary: "45 93% 47%",
    glowAccent: "280 67% 52%",
    gradientText: "from-primary via-yellow-400 to-accent",
  },
  fonts: {
    heading: "'Plus Jakarta Sans', sans-serif",
    body: "'Inter', sans-serif",
    mono: "'JetBrains Mono', monospace",
    importUrl: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
  },
};

export const personaConfigs: Record<PersonaType, SiteConfig> = {
  developer: developerConfig,
  designer: designerConfig,
  freelancer: freelancerConfig,
};

// Default active persona
export const defaultPersona: PersonaType = "developer";

export function getConfig(persona: PersonaType = defaultPersona): SiteConfig {
  return personaConfigs[persona];
}
