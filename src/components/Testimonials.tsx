import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Quote, Star, Sparkles, Play, Pause, ChevronLeft, ChevronRight, Video } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef, useCallback } from "react";
import { usePersona } from "@/config/PersonaContext";
import type { Testimonial } from "@/config/siteConfig";

const VideoTestimonialCard = ({ testimonial }: { testimonial: Testimonial }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  return (
    <Card className="glass-strong overflow-hidden group">
      <div className="relative aspect-video">
        {isPlaying ? (
          <iframe src={`${testimonial.videoUrl}?autoplay=1`} className="w-full h-full" allow="autoplay; encrypted-media" allowFullScreen />
        ) : (
          <>
            <img src={testimonial.videoThumbnail} alt={`${testimonial.name} video testimonial`} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <Button size="lg" className="rounded-full w-16 h-16 bg-primary/90 hover:bg-primary hover:scale-110 transition-all" onClick={() => setIsPlaying(true)}>
                <Play className="w-6 h-6 ml-1" fill="white" />
              </Button>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
              <div className="flex items-center gap-3">
                <img src={testimonial.image} alt={testimonial.name} className="w-10 h-10 rounded-full border-2 border-white/50" />
                <div>
                  <p className="text-white font-semibold text-sm">{testimonial.name}</p>
                  <p className="text-white/70 text-xs">{testimonial.role}, {testimonial.company}</p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </Card>
  );
};

const TestimonialCard = ({ testimonial, isActive }: { testimonial: Testimonial; isActive: boolean }) => (
  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: isActive ? 1 : 0.5, scale: isActive ? 1 : 0.9 }} transition={{ duration: 0.4 }} className="w-full">
    <Card className={`glass h-full transition-all duration-500 ${isActive ? 'border-primary/30 glow' : ''}`}>
      <CardContent className="p-8">
        <div className="mb-6"><Quote className="w-10 h-10 text-primary/30" /></div>
        <div className="flex gap-1 mb-4">
          {[...Array(testimonial.rating)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-accent text-accent" />
          ))}
        </div>
        <p className="text-muted-foreground leading-relaxed mb-6 text-lg">"{testimonial.content}"</p>
        <div className="flex items-center gap-4">
          {testimonial.image ? (
            <img src={testimonial.image} alt={testimonial.name} className="w-14 h-14 rounded-full object-cover border-2 border-primary/20" />
          ) : (
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-xl font-bold text-white">{testimonial.name.charAt(0)}</span>
            </div>
          )}
          <div>
            <p className="font-semibold text-lg">{testimonial.name}</p>
            <p className="text-sm text-muted-foreground">{testimonial.role}, {testimonial.company}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  </motion.div>
);

const Testimonials = () => {
  const { config } = usePersona();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  const textTestimonials = config.testimonials.filter(t => !t.videoUrl);
  const videoTestimonials = config.testimonials.filter(t => t.videoUrl);

  const nextSlide = useCallback(() => {
    setCurrentIndex(prev => (prev + 1) % textTestimonials.length);
  }, [textTestimonials.length]);

  const prevSlide = () => {
    setCurrentIndex(prev => (prev - 1 + textTestimonials.length) % textTestimonials.length);
  };

  useEffect(() => {
    if (isAutoPlaying) {
      autoPlayRef.current = setInterval(nextSlide, 5000);
    }
    return () => { if (autoPlayRef.current) clearInterval(autoPlayRef.current); };
  }, [isAutoPlaying, nextSlide]);

  // Reset index when persona changes
  useEffect(() => { setCurrentIndex(0); }, [config.persona]);

  return (
    <section id="testimonials" className="py-16 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-muted-foreground mb-6">
            <Sparkles className="w-4 h-4 text-accent" />
            Client Testimonials
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6" style={{ fontFamily: "var(--font-heading)" }}>
            What People <span className="text-gradient">Say</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Feedback from clients and colleagues I've had the pleasure of working with.</p>
        </motion.div>

        <div className="mb-16">
          <div className="relative">
            <div className="overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div key={currentIndex} initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -100 }} transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }} className="max-w-3xl mx-auto">
                  {textTestimonials[currentIndex] && <TestimonialCard testimonial={textTestimonials[currentIndex]} isActive={true} />}
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between pointer-events-none px-4">
              <Button variant="ghost" size="icon" className="rounded-full glass pointer-events-auto hover:bg-primary/10" onClick={prevSlide}><ChevronLeft className="w-5 h-5" /></Button>
              <Button variant="ghost" size="icon" className="rounded-full glass pointer-events-auto hover:bg-primary/10" onClick={nextSlide}><ChevronRight className="w-5 h-5" /></Button>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 mt-8">
            <div className="flex gap-2">
              {textTestimonials.map((_, index) => (
                <button key={index} onClick={() => setCurrentIndex(index)} className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentIndex ? 'w-8 bg-primary' : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'}`} />
              ))}
            </div>
            <Button variant="ghost" size="sm" onClick={() => setIsAutoPlaying(!isAutoPlaying)} className="text-xs text-muted-foreground hover:text-foreground">
              {isAutoPlaying ? <><Pause className="w-3 h-3 mr-1" /> Pause</> : <><Play className="w-3 h-3 mr-1" /> Play</>}
            </Button>
          </div>
        </div>

        {videoTestimonials.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-lg bg-primary/10"><Video className="w-5 h-5 text-primary" /></div>
              <h3 className="text-xl font-bold">Video Testimonials</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {videoTestimonials.map((testimonial, index) => (
                <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                  <VideoTestimonialCard testimonial={testimonial} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Testimonials;
