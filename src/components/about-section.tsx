import { ArrowRight, Award, Users, Target, TrendingUp, Zap } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

export default function AboutSection() {
  const { ref, isIntersecting } = useIntersectionObserver();

  const stats = [
    { icon: Users, number: "500+", label: "Happy Clients", color: "from-primary to-accent" },
    { icon: Award, number: "98%", label: "Success Rate", color: "from-accent to-primary" },
    { icon: Target, number: "50M+", label: "Revenue Generated", color: "from-primary to-blue-400" },
    { icon: TrendingUp, number: "300%", label: "Average Growth", color: "from-blue-400 to-accent" },
  ];

  return (
    <section id="about" ref={ref} className="py-16 md:py-24 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-gradient-to-r from-accent/10 to-primary/10 rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-primary/5 to-accent/5 rounded-full blur-3xl animate-pulse"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`text-center mb-16 md:mb-20 transition-all duration-1000 ${isIntersecting ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="inline-flex items-center gap-3 glass-effect border border-primary/20 rounded-full px-6 py-3 mb-6 md:mb-8">
            <Award className="w-5 h-5 text-primary animate-pulse" />
            <span className="text-sm font-semibold text-gradient">What defines us</span>
            <Zap className="w-5 h-5 text-accent animate-pulse" />
          </div>
          
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black mb-8 md:mb-12 leading-tight">
            We're <span className="text-gradient">e-commerce experts</span> at heart and <span className="text-gradient">growth hackers</span> by nature.
          </h2>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className={`transition-all duration-1000 delay-300 ${isIntersecting ? 'animate-slide-in-left' : 'opacity-0'}`}>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 md:mb-8 leading-tight">
              We're e-commerce specialists at heart, SEO experts by design, marketplace optimizers in practice, and <span className="text-gradient">growth-focused</span> at our core.
            </h3>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 md:mb-10">
              We're on a mission to help businesses dominate the digital marketplace. From Amazon listing optimization to influencer marketing campaigns, we combine data-driven strategies with creative excellence to boost your online presence and drive measurable growth across all major e-commerce platforms.
            </p>
            
            {/* Enhanced Stats Grid */}
            <div className="grid grid-cols-2 gap-6 md:gap-8 mb-8 md:mb-10">
              {stats.map((stat, index) => (
                <div key={index} className={`glass-effect p-6 md:p-8 rounded-2xl border border-primary/20 hover:border-primary/40 transition-all duration-500 hover:scale-105 group animate-scale-in`} style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className={`w-12 h-12 md:w-16 md:h-16 bg-gradient-to-r ${stat.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <stat.icon className="w-6 h-6 md:w-8 md:h-8 text-white" />
                  </div>
                  <div className="text-2xl md:text-3xl font-black text-gradient mb-2">{stat.number}</div>
                  <div className="text-sm md:text-base text-muted-foreground font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
            
            <button className="inline-flex items-center text-lg font-bold text-gradient hover:scale-105 transition-all duration-300 group">
              Explore our approach
              <ArrowRight className="ml-3 h-6 w-6 transition-transform group-hover:translate-x-2" />
            </button>
          </div>
          
          <div className={`relative transition-all duration-1000 delay-500 ${isIntersecting ? 'animate-slide-in-right' : 'opacity-0'}`}>
            <div className="relative group">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Modern creative agency workspace" 
                className="rounded-3xl shadow-2xl w-full h-auto group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-accent/20 rounded-3xl group-hover:opacity-80 transition-opacity duration-500"></div>
              
              {/* Enhanced Floating elements */}
              <div className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-r from-accent to-primary rounded-3xl flex items-center justify-center shadow-2xl animate-bounce-gentle">
                <Target className="w-10 h-10 text-white" />
              </div>
              
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-r from-primary to-accent rounded-3xl flex items-center justify-center shadow-2xl animate-bounce-gentle" style={{ animationDelay: '1s' }}>
                <Award className="w-12 h-12 text-white" />
              </div>

              {/* Glowing orbs */}
              <div className="absolute top-10 left-10 w-4 h-4 bg-gradient-to-r from-primary to-accent rounded-full animate-pulse"></div>
              <div className="absolute bottom-20 right-20 w-6 h-6 bg-gradient-to-r from-accent to-primary rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}