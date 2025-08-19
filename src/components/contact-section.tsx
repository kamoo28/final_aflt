import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  MapPin,
  Phone,
  Mail,
  Linkedin,
  Twitter,
  Instagram,
  Facebook,
  Send,
  MessageCircle,
  Zap,
  Rocket
} from "lucide-react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

export default function ContactSection() {
  const { ref, isIntersecting } = useIntersectionObserver();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    message: "",
  });

  const [status, setStatus] = useState<{
    type: "success" | "error" | "";
    message: string;
  }>({ type: "", message: "" });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.firstName || !formData.lastName || !formData.email || !formData.message) {
      setStatus({ type: "error", message: "Please fill in all required fields." });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          access_key: "e69753e0-4956-44ea-b2f3-3ee4966b8421",
          from_name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          subject: "New Contact Message from Website",
          message: `Company: ${formData.company}\n\nMessage:\n${formData.message}`,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus({ type: "success", message: "Message sent successfully! We'll get back to you soon." });
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          company: "",
          message: "",
        });
      } else {
        setStatus({ type: "error", message: result.message || "Something went wrong. Please try again later." });
      }
    } catch (error) {
      console.error("Submission error:", error);
      setStatus({ type: "error", message: "An unexpected error occurred. Please try again." });
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setStatus({ type: "", message: "" }), 6000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" ref={ref} className="py-16 md:py-24 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-80 h-80 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-gradient-to-r from-accent/10 to-primary/10 rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-gradient-to-r from-blue-400/5 to-purple-500/5 rounded-full blur-3xl animate-pulse"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`text-center mb-16 md:mb-20 transition-all duration-1000 ${isIntersecting ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="inline-flex items-center gap-3 glass-effect border border-primary/20 rounded-full px-6 py-3 mb-6 md:mb-8">
            <MessageCircle className="w-5 h-5 text-primary animate-bounce" />
            <span className="text-sm font-semibold text-gradient">Let's Connect</span>
            <Zap className="w-5 h-5 text-accent animate-pulse" />
          </div>
          
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black mb-8 md:mb-12 leading-tight">
            Ready to <span className="text-gradient">Scale Your Business?</span>
          </h2>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Let's discuss how we can boost your e-commerce sales, improve your SEO rankings, and connect you with the right influencers to transform your business.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 md:gap-16">
          {/* Contact Form */}
          <div className={`glass-effect p-8 md:p-10 rounded-3xl border border-primary/20 shadow-2xl transition-all duration-1000 ${isIntersecting ? 'animate-slide-in-left' : 'opacity-0'}`}>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-gradient-primary rounded-2xl flex items-center justify-center">
                <Send className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-gradient">Send us a message</h3>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="firstName" className="text-muted-foreground font-semibold mb-2 block">First Name *</Label>
                  <Input
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="John"
                    className="glass-effect border-primary/30 focus:border-primary transition-all duration-300 rounded-xl h-12"
                  />
                </div>
                <div>
                  <Label htmlFor="lastName" className="text-muted-foreground font-semibold mb-2 block">Last Name *</Label>
                  <Input
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Doe"
                    className="glass-effect border-primary/30 focus:border-primary transition-all duration-300 rounded-xl h-12"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="email" className="text-muted-foreground font-semibold mb-2 block">Email *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="glass-effect border-primary/30 focus:border-primary transition-all duration-300 rounded-xl h-12"
                />
              </div>
              
              <div>
                <Label htmlFor="company" className="text-muted-foreground font-semibold mb-2 block">Company</Label>
                <Input
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Your Company"
                  className="glass-effect border-primary/30 focus:border-primary transition-all duration-300 rounded-xl h-12"
                />
              </div>
              
              <div>
                <Label htmlFor="message" className="text-muted-foreground font-semibold mb-2 block">Message *</Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project..."
                  rows={5}
                  className="glass-effect border-primary/30 focus:border-primary transition-all duration-300 resize-none rounded-xl"
                />
              </div>
              
              <Button
                type="submit"
                className="w-full bg-gradient-primary hover:scale-105 text-white px-8 py-6 text-lg font-bold transition-all duration-300 transform shadow-2xl hover:shadow-primary/25 rounded-2xl"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Sending...
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <Rocket className="w-6 h-6" />
                    Send Message
                    <Send className="w-6 h-6" />
                  </div>
                )}
              </Button>
              
              {status.message && (
                <div className={`text-center mt-6 p-4 rounded-2xl font-semibold ${
                  status.type === "success" 
                    ? "bg-green-500/20 text-green-400 border border-green-500/30" 
                    : "bg-red-500/20 text-red-400 border border-red-500/30"
                }`}>
                  {status.message}
                </div>
              )}
            </form>
          </div>
          
          {/* Contact Info */}
          <div className={`space-y-8 transition-all duration-1000 ${isIntersecting ? 'animate-slide-in-right' : 'opacity-0'}`} style={{ animationDelay: '300ms' }}>
            <div className="glass-effect p-8 md:p-10 rounded-3xl border border-primary/20 shadow-2xl">
              <h3 className="text-2xl md:text-3xl font-bold mb-8 text-gradient">Get in touch</h3>
              
              <div className="space-y-8">
                <div className="flex items-start space-x-6 group">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-primary rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <MapPin className="text-white h-7 w-7" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-2 text-foreground text-lg">Mumbai Office</h4>
                    <p className="text-muted-foreground">Bhandup, Mumbai, Maharashtra, India</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-6 group">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-primary rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Phone className="text-white h-7 w-7" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-2 text-foreground text-lg">Phone</h4>
                    <p className="text-muted-foreground">+91 9892590355</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-6 group">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-primary rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Mail className="text-white h-7 w-7" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-2 text-foreground text-lg">Email</h4>
                    <p className="text-muted-foreground">info@growthexa.com</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="glass-effect p-8 md:p-10 rounded-3xl border border-primary/20 shadow-2xl">
              <h4 className="font-bold mb-8 text-foreground text-xl">Follow us</h4>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { Icon: Linkedin, name: "LinkedIn", color: "from-blue-600 to-blue-700" },
                  { Icon: Twitter, name: "Twitter", color: "from-blue-400 to-blue-500" },
                  { Icon: Instagram, name: "Instagram", color: "from-pink-500 to-purple-600" },
                  { Icon: Facebook, name: "Facebook", color: "from-blue-600 to-blue-800" }
                ].map(({ Icon, name, color }, i) => (
                  <a
                    key={i}
                    href="#"
                    className={`flex items-center gap-3 p-4 glass-effect hover:bg-gradient-to-r ${color} text-muted-foreground hover:text-white rounded-2xl transition-all duration-300 transform hover:scale-105 group`}
                  >
                    <Icon className="h-6 w-6 group-hover:animate-bounce" />
                    <span className="font-semibold text-sm">{name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}