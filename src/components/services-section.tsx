import { Users, Search, ShoppingCart, Store, TrendingUp, Star, Zap, Rocket } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

export default function ServicesSection() {
  const { ref, isIntersecting } = useIntersectionObserver();

  const services = [
    {
      icon: Users,
      title: "Influencer Marketing",
      description: "Connect with top influencers and content creators to amplify your brand reach. We manage campaigns from strategy to execution across all social platforms.",
      features: ["Micro & Macro Influencers", "Campaign Management", "ROI Tracking"],
      gradient: "from-purple-500 to-pink-500",
      delay: "0s"
    },
    {
      icon: Search,
      title: "SEO Optimization",
      description: "Dominate search rankings with our comprehensive SEO strategies. We optimize your website, content, and technical structure for maximum visibility.",
      features: ["Keyword Research", "Technical SEO", "Content Strategy"],
      gradient: "from-blue-500 to-cyan-500",
      delay: "0.1s"
    },
    {
      icon: ShoppingCart,
      title: "Amazon Listing Optimization",
      description: "Maximize your Amazon sales with optimized listings, A+ content, PPC campaigns, and inventory management to boost your marketplace presence.",
      features: ["Product Listings", "PPC Management", "A+ Content"],
      gradient: "from-orange-500 to-red-500",
      delay: "0.2s"
    },
    {
      icon: Store,
      title: "Flipkart & E-commerce Management",
      description: "Complete marketplace management for Flipkart, Myntra, and other platforms. We handle listings, promotions, and customer engagement.",
      features: ["Multi-platform Management", "Inventory Control", "Sales Analytics"],
      gradient: "from-green-500 to-emerald-500",
      delay: "0.3s"
    },
    {
      icon: TrendingUp,
      title: "Digital Marketing Growth",
      description: "Accelerate your online growth with data-driven marketing strategies, conversion optimization, and performance tracking across all channels.",
      features: ["Growth Hacking", "Conversion Optimization", "Analytics"],
      gradient: "from-indigo-500 to-purple-500",
      delay: "0.4s"
    },
    {
      icon: Star,
      title: "Brand & Content Strategy",
      description: "Build a compelling brand presence with strategic content creation, social media management, and reputation enhancement services.",
      features: ["Brand Development", "Content Creation", "Social Media"],
      gradient: "from-pink-500 to-rose-500",
      delay: "0.5s"
    },
  ];

  return (
    <section id="services" ref={ref} className="py-16 md:py-24 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-64 h-64 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-gradient-to-r from-accent/10 to-primary/10 rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-gradient-to-r from-blue-400/10 to-purple-500/10 rounded-full blur-2xl animate-pulse"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`text-center mb-16 md:mb-20 transition-all duration-1000 ${isIntersecting ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="inline-flex items-center gap-3 glass-effect border border-primary/20 rounded-full px-6 py-3 mb-6 md:mb-8">
            <Rocket className="w-5 h-5 text-primary animate-bounce" />
            <span className="text-sm font-semibold text-gradient">Our Expertise</span>
            <Zap className="w-5 h-5 text-accent animate-pulse" />
          </div>
          
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black mb-8 md:mb-12 leading-tight">
            Our <span className="text-gradient">E-commerce Solutions</span>
          </h2>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            From influencer partnerships to marketplace optimization, we offer comprehensive digital marketing services to grow your online business exponentially.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className={`service-card group p-8 md:p-10 rounded-3xl transition-all duration-700 hover:shadow-2xl ${
                isIntersecting ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: service.delay }}
            >
              <div className="mb-8">
                <div className={`w-16 h-16 md:w-20 md:h-20 bg-gradient-to-r ${service.gradient} rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                  <service.icon className="text-white h-8 w-8 md:h-10 md:w-10" />
                </div>
                
                <h3 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6 group-hover:text-gradient transition-all duration-300">
                  {service.title}
                </h3>
                
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-6 md:mb-8">
                  {service.description}
                </p>
                
                <div className="space-y-3 mb-6">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className={`w-2 h-2 bg-gradient-to-r ${service.gradient} rounded-full animate-pulse`}></div>
                      <span className="text-sm md:text-base text-muted-foreground font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="pt-6 border-t border-border/50">
                <button className="inline-flex items-center text-primary hover:text-accent font-bold text-base md:text-lg transition-all duration-300 group/btn hover:scale-105">
                  Learn More
                  <span className="ml-3 transition-transform group-hover/btn:translate-x-2">→</span>
                </button>
              </div>

              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className={`text-center mt-16 md:mt-20 transition-all duration-1000 delay-700 ${isIntersecting ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <button className="inline-flex items-center gap-3 bg-gradient-primary hover:scale-105 text-white px-8 py-4 text-lg font-bold rounded-2xl transition-all duration-300 shadow-2xl hover:shadow-primary/25">
            <Rocket className="w-6 h-6" />
            Start Your Growth Journey
            <Zap className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
}