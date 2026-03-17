import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { 
  Code, 
  Server, 
  Smartphone, 
  Globe, 
  CreditCard, 
  Zap,
  CheckCircle2,
  ArrowRight,
  Calendar as CalendarIcon,
  Sparkles,
  Star
} from "lucide-react";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";

const iconMap: Record<string, typeof Code> = {
  Code, Server, Smartphone, Globe, CreditCard, Zap
};

const defaultServices = [
  {
    id: "1",
    title: "Full-Stack Web Development",
    description: "End-to-end web application development using modern technologies like React, Node.js, and MySQL.",
    icon: "Code",
    features: [
      "Custom web application development",
      "Responsive design for all devices",
      "RESTful API development",
      "Database design & optimization",
      "Authentication & authorization",
      "Performance optimization"
    ],
    price_type: "project" as const,
    price_amount: 2500,
    price_currency: "USD",
    popular: true,
    display_order: 1
  },
  {
    id: "2",
    title: "Backend Development",
    description: "Robust server-side solutions with secure APIs, database management, and scalable architecture.",
    icon: "Server",
    features: [
      "Node.js & Express development",
      "Database design (MySQL, PostgreSQL)",
      "API design & documentation",
      "Third-party integrations",
      "Security best practices",
      "Performance monitoring"
    ],
    price_type: "hourly" as const,
    price_amount: 75,
    price_currency: "USD",
    popular: false,
    display_order: 2
  },
  {
    id: "3",
    title: "Payment Integration",
    description: "Seamless payment gateway integration including M-Pesa STK Push, PayPal, and more.",
    icon: "CreditCard",
    features: [
      "M-Pesa STK Push integration",
      "PayPal & Stripe integration",
      "Webhook handling",
      "Transaction logging",
      "Payment reconciliation",
      "Subscription billing"
    ],
    price_type: "fixed" as const,
    price_amount: 800,
    price_currency: "USD",
    popular: true,
    display_order: 3
  },
  {
    id: "4",
    title: "Frontend Development",
    description: "Beautiful, interactive user interfaces built with React and modern CSS frameworks.",
    icon: "Smartphone",
    features: [
      "React & TypeScript development",
      "Tailwind CSS styling",
      "Responsive design",
      "Animation & interactions",
      "State management",
      "Component libraries"
    ],
    price_type: "hourly" as const,
    price_amount: 65,
    price_currency: "USD",
    popular: false,
    display_order: 4
  },
  {
    id: "5",
    title: "SEO & Performance",
    description: "Optimize your web application for search engines and lightning-fast performance.",
    icon: "Zap",
    features: [
      "Technical SEO audit",
      "Performance optimization",
      "Core Web Vitals improvement",
      "Image optimization",
      "Caching strategies",
      "Analytics setup"
    ],
    price_type: "fixed" as const,
    price_amount: 500,
    price_currency: "USD",
    popular: false,
    display_order: 5
  },
  {
    id: "6",
    title: "Consulting & Code Review",
    description: "Expert advice on architecture, technology choices, and code quality improvement.",
    icon: "Globe",
    features: [
      "Architecture review",
      "Code quality assessment",
      "Technology recommendations",
      "Team mentoring",
      "Best practices training",
      "Security audit"
    ],
    price_type: "hourly" as const,
    price_amount: 100,
    price_currency: "USD",
    popular: false,
    display_order: 6
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

const Services = () => {
  const { toast } = useToast();
  const [selectedService, setSelectedService] = useState<typeof defaultServices[0] | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingDate, setBookingDate] = useState<Date>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
    preferred_time: ""
  });

  const { data: dbServices } = useQuery({
    queryKey: ["services"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .order("display_order");
      if (error) throw error;
      return data;
    }
  });

  const services = dbServices && dbServices.length > 0 ? dbServices : defaultServices;

  const handleBookService = (service: typeof defaultServices[0]) => {
    setSelectedService(service);
    setIsBookingOpen(true);
  };

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { data, error } = await supabase.functions.invoke("create-booking", {
        body: {
          service_id: selectedService?.id || null,
          name: bookingForm.name,
          email: bookingForm.email,
          phone: bookingForm.phone || null,
          company: bookingForm.company || null,
          message: bookingForm.message || null,
          preferred_date: bookingDate?.toISOString().split("T")[0] || null,
          preferred_time: bookingForm.preferred_time || null
        }
      });

      if (error) throw error;
      if (data?.error) throw new Error(data.error);

      toast({
        title: "Booking Request Sent! 🎉",
        description: "I'll get back to you within 24 hours to confirm your booking."
      });

      setIsBookingOpen(false);
      setBookingForm({ name: "", email: "", phone: "", company: "", message: "", preferred_time: "" });
      setBookingDate(undefined);
    } catch (error) {
      console.error("Booking error:", error);
      toast({
        title: "Booking Failed",
        description: "Please try again or contact me directly.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatPrice = (service: typeof defaultServices[0]) => {
    const priceType = service.price_type as string;
    if (priceType === "custom") return "Custom Quote";
    const amount = service.price_amount?.toLocaleString() || "0";
    const suffix = priceType === "hourly" ? "/hr" : priceType === "project" ? " starting" : "";
    return `$${amount}${suffix}`;
  };

  return (
    <div className="min-h-screen bg-background">
      <ScrollProgress />
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 animated-gradient-bg opacity-30" />
        <div className="absolute top-1/3 -right-32 w-80 h-80 bg-primary/10 rounded-full blur-[120px]" />
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">
              <Sparkles className="w-3 h-3 mr-1" />
              Professional Services
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Services & <span className="text-gradient">Pricing</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive web development services tailored to your business needs. 
              From concept to deployment, I deliver solutions that scale.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {services.map((service, index) => {
              const IconComponent = iconMap[service.icon] || Code;
              return (
                <motion.div key={service.id || index} variants={itemVariants}>
                  <Card className={`glass h-full relative overflow-hidden transition-all duration-500 hover:-translate-y-2 ${
                    service.popular ? "border-primary/50 hover:glow" : "hover:border-primary/30"
                  }`}>
                    {service.popular && (
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-primary text-primary-foreground">
                          <Star className="w-3 h-3 mr-1" fill="currentColor" />
                          Popular
                        </Badge>
                      </div>
                    )}
                    
                    <CardHeader>
                      <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 w-fit mb-4">
                        <IconComponent className="w-8 h-8 text-primary" />
                      </div>
                      <CardTitle className="text-xl">{service.title}</CardTitle>
                      <p className="text-muted-foreground text-sm mt-2">{service.description}</p>
                    </CardHeader>
                    
                    <CardContent className="space-y-6">
                      <div className="space-y-3">
                        {service.features?.slice(0, 4).map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm">
                            <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                            <span className="text-muted-foreground">{feature}</span>
                          </div>
                        ))}
                        {(service.features?.length || 0) > 4 && (
                          <p className="text-xs text-muted-foreground pl-6">
                            +{(service.features?.length || 0) - 4} more features
                          </p>
                        )}
                      </div>

                      <div className="pt-4 border-t border-border/50">
                        <div className="flex items-end justify-between mb-4">
                          <div>
                            <p className="text-3xl font-bold text-gradient">
                              {formatPrice(service)}
                            </p>
                            <p className="text-xs text-muted-foreground capitalize">
                              {service.price_type} pricing
                            </p>
                          </div>
                        </div>
                        
                        <Button 
                          className="w-full group"
                          variant={service.popular ? "default" : "outline"}
                          onClick={() => handleBookService(service)}
                        >
                          Book Consultation
                          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-strong rounded-3xl p-12 text-center glow"
          >
            <h2 className="text-3xl font-bold mb-4">Need Something Custom?</h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Every project is unique. Let's discuss your specific requirements and 
              create a tailored solution that fits your budget and timeline.
            </p>
            <Button size="lg" className="glow" onClick={() => window.location.href = "/#contact"}>
              <Sparkles className="w-4 h-4 mr-2" />
              Get Custom Quote
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Booking Dialog */}
      <Dialog open={isBookingOpen} onOpenChange={setIsBookingOpen}>
        <DialogContent className="glass-strong max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-2xl">Book a Consultation</DialogTitle>
            <DialogDescription>
              {selectedService && (
                <span>
                  Interested in <strong className="text-foreground">{selectedService.title}</strong>? 
                  Fill out the form below and I'll get back to you within 24 hours.
                </span>
              )}
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleSubmitBooking} className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Name *</label>
                <Input
                  placeholder="John Doe"
                  value={bookingForm.name}
                  onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email *</label>
                <Input
                  type="email"
                  placeholder="john@example.com"
                  value={bookingForm.email}
                  onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Phone</label>
                <Input
                  placeholder="+254 XXX XXX XXX"
                  value={bookingForm.phone}
                  onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Company</label>
                <Input
                  placeholder="Your Company"
                  value={bookingForm.company}
                  onChange={(e) => setBookingForm({ ...bookingForm, company: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Preferred Date</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left">
                      <CalendarIcon className="w-4 h-4 mr-2" />
                      {bookingDate ? format(bookingDate, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={bookingDate}
                      onSelect={setBookingDate}
                      disabled={(date) => date < new Date()}
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Preferred Time</label>
                <Input
                  placeholder="e.g., 10:00 AM EAT"
                  value={bookingForm.preferred_time}
                  onChange={(e) => setBookingForm({ ...bookingForm, preferred_time: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Project Details</label>
              <Textarea
                placeholder="Tell me about your project requirements..."
                rows={4}
                value={bookingForm.message}
                onChange={(e) => setBookingForm({ ...bookingForm, message: e.target.value })}
              />
            </div>

            <Button type="submit" className="w-full glow" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Submit Booking Request"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default Services;
