import { Button } from "@/components/ui/button";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { ArrowRight, Sparkles, Zap, Rocket } from "lucide-react";
import { useEffect, useState } from "react";

export default function HeroSection() {
  const { ref, isIntersecting } = useIntersectionObserver();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollingServices = [
    "influencer marketing",
    "seo optimization", 
    "amazon listing",
    "flipkart management",
    "e-commerce growth",
    "digital marketing",
    "content creation",
    "social media",
    "marketplace optimization",
    "brand strategy",
  ];

  return (
    <section id="home" ref={ref} className="min-h-screen flex items-center justify-center relative hero-bg overflow-hidden">
      {/* Animated background particles */}
      <div className="particles">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 15}s`,
              animationDuration: `${15 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>

      {/* Interactive background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute w-96 h-96 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-3xl animate-float"
          style={{
            left: `${mousePosition.x * 0.02}px`,
            top: `${mousePosition.y * 0.02}px`,
          }}
        />
        <div 
          className="absolute w-64 h-64 bg-gradient-to-r from-accent/20 to-primary/20 rounded-full blur-2xl animate-float-delayed"
          style={{
            right: `${mousePosition.x * 0.01}px`,
            bottom: `${mousePosition.y * 0.01}px`,
          }}
        />
      </div>

      {/* Floating icons */}
      <div className="absolute top-20 left-10 animate-bounce-gentle">
        <div className="w-12 h-12 bg-gradient-primary rounded-2xl flex items-center justify-center animate-pulse-glow">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
      </div>
      
      <div className="absolute top-40 right-20 animate-bounce-gentle" style={{ animationDelay: '1s' }}>
        <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center animate-pulse-glow">
          <Zap className="w-8 h-8 text-white" />
        </div>
      </div>
      
      <div className="absolute bottom-32 left-1/4 animate-bounce-gentle" style={{ animationDelay: '2s' }}>
        <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center animate-pulse-glow">
          <Rocket className="w-5 h-5 text-white" />
        </div>
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/30 to-background/80"></div>
      
      <div className={`relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto transition-all duration-1000 ${isIntersecting ? 'animate-fade-in-up' : 'opacity-0'}`}>
        <div className="mb-8 md:mb-12">
          {/* Animated badge */}
          <div className="inline-flex items-center gap-3 glass-effect rounded-full px-6 py-3 mb-8 md:mb-12 animate-scale-in">
            <div className="w-2 h-2 bg-gradient-primary rounded-full animate-pulse"></div>
            <Sparkles className="w-5 h-5 text-primary animate-rotate-slow" />
            <span className="text-sm font-semibold text-gradient">India's #1 E-commerce Growth Partner</span>
            <div className="w-2 h-2 bg-gradient-primary rounded-full animate-pulse"></div>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-6 md:mb-8 leading-tight">
            <span className="block text-foreground animate-slide-in-left">Transform Your</span>
            <span className="block text-gradient animate-gradient-x animate-slide-in-right" style={{ animationDelay: '0.2s' }}>E-commerce Empire</span>
            <span className="block text-foreground animate-slide-in-left" style={{ animationDelay: '0.4s' }}>Into Success</span>
          </h1>
          
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-muted-foreground max-w-5xl mx-auto mb-8 md:mb-12 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            We specialize in <span className="font-bold text-primary">influencer marketing</span>, <span className="font-bold text-accent">SEO optimization</span>, <span className="font-bold text-primary">Amazon & Flipkart</span> management, and complete e-commerce solutions to scale your business exponentially!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
            <Button 
              size="lg" 
              className="w-full sm:w-auto bg-gradient-primary hover:scale-105 text-white px-8 md:px-12 py-4 md:py-6 text-lg md:text-xl font-bold transition-all duration-300 transform hover:shadow-2xl group rounded-2xl"
            >
              <Rocket className="mr-3 w-6 h-6 group-hover:animate-bounce" />
              BOOST YOUR E-COMMERCE GROWTH
              <ArrowRight className="ml-3 w-6 h-6 transition-transform group-hover:translate-x-2" />
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="w-full sm:w-auto glass-effect border-2 border-primary/50 text-primary hover:bg-primary/10 hover:scale-105 px-8 md:px-12 py-4 md:py-6 text-lg md:text-xl font-bold transition-all duration-300 transform hover:shadow-xl rounded-2xl"
            >
              <Sparkles className="mr-3 w-6 h-6" />
              View Our Magic
            </Button>
          </div>
        </div>
      </div>
      
      {/* Enhanced animated text scroll */}
      <div className="absolute bottom-16 md:bottom-20 left-0 w-full">
        <div className="scroll-container overflow-hidden">
          <div className="flex space-x-8 md:space-x-12 animate-scroll-left-mobile md:animate-scroll-left">
            {[...scrollingServices, ...scrollingServices].map((service, index) => (
              <span key={index} className="text-xl md:text-3xl font-bold text-gradient whitespace-nowrap">
                {service}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-gentle">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gradient-primary rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}