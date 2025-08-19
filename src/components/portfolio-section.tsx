import { Button } from "@/components/ui/button";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { ExternalLink, TrendingUp, Zap, Star, Award } from "lucide-react";

export default function PortfolioSection() {
  const { ref, isIntersecting } = useIntersectionObserver();

  const portfolioItems = [
    {
      title: "Fashion Brand Amazon Growth",
      description: "Achieved 300% sales increase through optimized listings and influencer partnerships",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      metrics: { growth: "300%", platform: "Amazon" },
      category: "E-commerce",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "Tech Startup SEO Campaign",
      description: "Ranked #1 for 50+ keywords, driving 500% organic traffic growth",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      metrics: { growth: "500%", platform: "Google" },
      category: "SEO",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      title: "Beauty Brand Influencer Strategy",
      description: "Generated 50M+ impressions with micro and macro influencer campaigns",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      metrics: { growth: "50M+", platform: "Social Media" },
      category: "Influencer Marketing",
      gradient: "from-pink-500 to-rose-500"
    },
    {
      title: "Home Decor Flipkart Success",
      description: "Became top-selling brand in category with strategic marketplace optimization",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      metrics: { growth: "#1", platform: "Flipkart" },
      category: "Marketplace",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      title: "Food Brand Multi-Platform Growth",
      description: "Scaled from startup to ₹10Cr revenue across Amazon, Flipkart, and direct sales",
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      metrics: { growth: "₹10Cr", platform: "Multi-Platform" },
      category: "Growth Strategy",
      gradient: "from-orange-500 to-red-500"
    },
    {
      title: "Electronics Brand Social Commerce",
      description: "Integrated influencer marketing with e-commerce for 400% ROI improvement",
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      metrics: { growth: "400%", platform: "Social Commerce" },
      category: "Digital Marketing",
      gradient: "from-indigo-500 to-purple-500"
    },
  ];

  return (
    <section id="work" ref={ref} className="py-16 md:py-24 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-accent/10 to-primary/10 rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-blue-400/10 to-purple-500/10 rounded-full blur-2xl animate-pulse"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`text-center mb-16 md:mb-20 transition-all duration-1000 ${isIntersecting ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="inline-flex items-center gap-3 glass-effect border border-primary/20 rounded-full px-6 py-3 mb-6 md:mb-8">
            <TrendingUp className="w-5 h-5 text-primary animate-bounce" />
            <span className="text-sm font-semibold text-gradient">Our Impact</span>
            <Star className="w-5 h-5 text-accent animate-pulse" />
          </div>
          
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black mb-8 md:mb-12 leading-tight">
            Our Success <span className="text-gradient">Stories</span>
          </h2>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Real results from real businesses. See how we've helped brands grow their online presence and boost sales exponentially.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {portfolioItems.map((item, index) => (
            <div
              key={index}
              className={`portfolio-item group glass-effect rounded-3xl overflow-hidden shadow-2xl hover:shadow-primary/20 transition-all duration-700 ${
                isIntersecting ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-56 md:h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                
                {/* Category badge */}
                <div className="absolute top-4 left-4">
                  <span className={`bg-gradient-to-r ${item.gradient} text-white px-4 py-2 rounded-full text-xs font-bold backdrop-blur-sm shadow-lg`}>
                    {item.category}
                  </span>
                </div>
                
                {/* Metrics */}
                <div className="absolute bottom-4 right-4 glass-effect rounded-2xl px-4 py-3 border border-white/20">
                  <div className="text-2xl font-black text-gradient">{item.metrics.growth}</div>
                  <div className="text-xs text-white/80 font-medium">{item.metrics.platform}</div>
                </div>

                {/* Floating icons */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className={`w-10 h-10 bg-gradient-to-r ${item.gradient} rounded-full flex items-center justify-center animate-bounce-gentle`}>
                    <Award className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>
              
              <div className="p-6 md:p-8">
                <h3 className="text-xl md:text-2xl font-bold mb-4 group-hover:text-gradient transition-colors duration-300">
                  {item.title}
                </h3>
                
                <p className="text-sm md:text-base text-muted-foreground mb-6 leading-relaxed">
                  {item.description}
                </p>
                
                <button className="inline-flex items-center text-primary hover:text-accent font-bold text-sm md:text-base transition-all duration-300 group/btn hover:scale-105">
                  View Case Study
                  <ExternalLink className="ml-3 w-4 h-4 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                </button>
              </div>

              {/* Hover effect overlay */}
              <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none rounded-3xl`}></div>
            </div>
          ))}
        </div>
        
        <div className={`text-center mt-16 md:mt-20 transition-all duration-1000 delay-700 ${isIntersecting ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <Button 
            size="lg" 
            className="bg-gradient-primary hover:scale-105 text-white px-10 py-6 text-lg font-bold transition-all duration-300 transform shadow-2xl hover:shadow-primary/25 rounded-2xl"
          >
            <Zap className="mr-3 w-6 h-6" />
            View All Success Stories
            <TrendingUp className="ml-3 w-6 h-6" />
          </Button>
        </div>
      </div>
    </section>
  );
}