import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Blog from "@/components/Blog";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import SmoothScroll from "@/components/SmoothScroll";
import PageTransition from "@/components/PageTransition";
import SEO from "@/components/SEO";

const Index = () => {
  return (
    <PageTransition>
      <SEO />
      <div className="min-h-screen bg-background">
        <ScrollProgress />
        <SmoothScroll />
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Blog />
        <Testimonials />
        <Contact />
        <Footer />
      </div>
    </PageTransition>
  );
};

export default Index;