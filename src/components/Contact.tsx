import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Send, Phone, Clock, ArrowRight, Sparkles, AlertCircle, CheckCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useRateLimit } from "@/hooks/useRateLimit";
import { validateContactForm, contactFormSchema } from "@/lib/validation";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { usePersona } from "@/config/PersonaContext";

const Contact = () => {
  const { config } = usePersona();
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const { checkLimit, recordAttempt, isBlocked, remainingTime, getRemainingAttempts } = useRateLimit({ maxAttempts: 3, windowMs: 15 * 60 * 1000, storageKey: 'contact_form_rate_limit' });

  useEffect(() => {
    if (isBlocked && remainingTime > 0) {
      const interval = setInterval(() => { checkLimit(); }, 1000);
      return () => clearInterval(interval);
    }
  }, [isBlocked, remainingTime, checkLimit]);

  const validateField = (field: keyof typeof formData, value: string) => {
    try {
      contactFormSchema.shape[field].parse(value);
      setValidationErrors(prev => { const n = { ...prev }; delete n[field]; return n; });
    } catch (error: any) {
      if (error.errors?.[0]?.message) setValidationErrors(prev => ({ ...prev, [field]: error.errors[0].message }));
    }
  };

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (validationErrors[field]) setValidationErrors(prev => { const n = { ...prev }; delete n[field]; return n; });
  };

  const handleBlur = (field: keyof typeof formData) => { if (formData[field]) validateField(field, formData[field]); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkLimit()) { toast({ title: "Too many submissions", description: `Please wait ${Math.ceil(remainingTime / 60)} minutes.`, variant: "destructive" }); return; }
    const result = validateContactForm(formData);
    if (!result.success) {
      const errors: Record<string, string> = {};
      result.error.errors.forEach(err => { if (err.path[0]) errors[err.path[0] as string] = err.message; });
      setValidationErrors(errors);
      toast({ title: "Please fix the errors", description: "Some fields have invalid values.", variant: "destructive" });
      return;
    }
    setIsSubmitting(true);
    try {
      const { error } = await supabase.functions.invoke('send-contact-email', { body: result.data });
      if (error) throw error;
      recordAttempt();
      toast({ title: "Message sent! 🎉", description: "I'll get back to you within 24 hours." });
      setFormData({ name: "", email: "", subject: "", message: "" });
      setValidationErrors({});
    } catch (error: any) {
      toast({ title: "Failed to send", description: error.message || "Please try again.", variant: "destructive" });
    } finally { setIsSubmitting(false); }
  };

  const remainingAttempts = getRemainingAttempts();
  const contactItems = [
    { icon: Mail, label: "Email", value: config.contact.email, href: `mailto:${config.contact.email}` },
    { icon: Phone, label: "Phone", value: config.contact.phoneDisplay, href: `https://wa.me/${config.contact.phone.replace(/\D/g, '')}` },
    { icon: MapPin, label: "Location", value: config.contact.location, href: null },
    { icon: Clock, label: "Timezone", value: config.contact.timezone, href: null },
  ];

  return (
    <section id="contact" className="py-16 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-secondary/30 via-background to-background" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-muted-foreground mb-6">
            <Sparkles className="w-4 h-4 text-accent" />Let's Connect
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6" style={{ fontFamily: "var(--font-heading)" }}>
            Get in <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Have a project in mind? Let's discuss how we can work together.</p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          <motion.div className="lg:col-span-2 space-y-8" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div>
              <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-heading)" }}>Let's Build Something Great</h3>
              <p className="text-muted-foreground leading-relaxed">I'm always excited to take on new challenges. Whether you need a full solution or want to scale existing work, I'm here to help.</p>
            </div>
            <div className="space-y-4">
              {contactItems.map((item, index) => (
                <Card key={index} className="glass hover:border-primary/30 transition-all group">
                  <CardContent className="flex items-center gap-4 p-4">
                    <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">{item.label}</p>
                      {item.href ? <a href={item.href} className="font-medium hover:text-primary transition-colors">{item.value}</a> : <p className="font-medium">{item.value}</p>}
                    </div>
                    {item.href && <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />}
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="glass rounded-2xl p-6 glow-accent">
              <div className="flex items-center gap-3 mb-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
                </span>
                <span className="font-semibold">{config.availability.status}</span>
              </div>
              <p className="text-sm text-muted-foreground">{config.availability.types}. Response time: within 24 hours.</p>
            </div>
          </motion.div>

          <motion.div className="lg:col-span-3" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <Card className="glass-strong">
              <CardContent className="p-8 md:p-10">
                {isBlocked && <Alert variant="destructive" className="mb-6"><AlertCircle className="h-4 w-4" /><AlertDescription>Too many submissions. Wait {Math.ceil(remainingTime / 60)} minutes.</AlertDescription></Alert>}
                {remainingAttempts < 3 && !isBlocked && <Alert className="mb-6"><CheckCircle className="h-4 w-4" /><AlertDescription>{remainingAttempts} submission{remainingAttempts !== 1 ? 's' : ''} remaining.</AlertDescription></Alert>}
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium">Your Name <span className="text-primary">*</span></label>
                      <Input id="name" placeholder="John Doe" value={formData.name} onChange={e => handleChange('name', e.target.value)} onBlur={() => handleBlur('name')} required maxLength={100} disabled={isBlocked} className={`bg-background/50 ${validationErrors.name ? 'border-destructive' : ''}`} />
                      {validationErrors.name && <p className="text-xs text-destructive">{validationErrors.name}</p>}
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">Email <span className="text-primary">*</span></label>
                      <Input id="email" type="email" placeholder="john@example.com" value={formData.email} onChange={e => handleChange('email', e.target.value)} onBlur={() => handleBlur('email')} required maxLength={255} disabled={isBlocked} className={`bg-background/50 ${validationErrors.email ? 'border-destructive' : ''}`} />
                      {validationErrors.email && <p className="text-xs text-destructive">{validationErrors.email}</p>}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium">Subject <span className="text-primary">*</span></label>
                    <Input id="subject" placeholder="Project inquiry / Collaboration" value={formData.subject} onChange={e => handleChange('subject', e.target.value)} onBlur={() => handleBlur('subject')} required maxLength={200} disabled={isBlocked} className={`bg-background/50 ${validationErrors.subject ? 'border-destructive' : ''}`} />
                    {validationErrors.subject && <p className="text-xs text-destructive">{validationErrors.subject}</p>}
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium">Message <span className="text-primary">*</span></label>
                    <Textarea id="message" placeholder="Tell me about your project..." rows={6} value={formData.message} onChange={e => handleChange('message', e.target.value)} onBlur={() => handleBlur('message')} required maxLength={2000} disabled={isBlocked} className={`bg-background/50 resize-none ${validationErrors.message ? 'border-destructive' : ''}`} />
                    <div className="flex justify-between">
                      {validationErrors.message && <p className="text-xs text-destructive">{validationErrors.message}</p>}
                      <p className="text-xs text-muted-foreground ml-auto">{formData.message.length}/2000</p>
                    </div>
                  </div>
                  <Button type="submit" size="lg" className="w-full glow hover:scale-[1.02] transition-all duration-300" disabled={isSubmitting || isBlocked || Object.keys(validationErrors).length > 0}>
                    {isSubmitting ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />Sending...</> : <><Send className="w-4 h-4 mr-2" />Send Message</>}
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">By submitting, you agree to be contacted regarding your inquiry.</p>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
