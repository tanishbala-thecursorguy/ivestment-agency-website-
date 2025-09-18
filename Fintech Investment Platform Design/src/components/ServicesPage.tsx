import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  TrendingUp, 
  Shield, 
  BarChart3, 
  Users, 
  Globe, 
  Zap, 
  Brain, 
  Lock,
  PieChart,
  Smartphone,
  Headphones,
  Award
} from 'lucide-react';

export function ServicesPage() {
  const heroRef = useRef(null);
  const servicesRef = useRef(null);
  const featuresRef = useRef(null);
  const ctaRef = useRef(null);
  
  const heroInView = useInView(heroRef, { once: true });
  const servicesInView = useInView(servicesRef, { once: true, margin: "-100px" });
  const featuresInView = useInView(featuresRef, { once: true, margin: "-100px" });
  const ctaInView = useInView(ctaRef, { once: true, margin: "-100px" });

  const mainServices = [
    {
      icon: TrendingUp,
      title: "Wealth Management",
      description: "Professional portfolio management tailored to your financial goals and risk tolerance.",
      features: [
        "Personalized investment strategies",
        "Risk assessment and optimization",
        "Regular portfolio rebalancing",
        "Tax-efficient investing"
      ],
      image: "https://images.unsplash.com/photo-1618044733300-9472054094ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBmaW5hbmNlJTIwY2hhcnRzfGVufDF8fHx8MTc1Nzk0NjM0MXww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      icon: Brain,
      title: "AI-Powered Insights",
      description: "Leverage advanced machine learning for smarter investment decisions and market predictions.",
      features: [
        "Real-time market analysis",
        "Predictive analytics",
        "Sentiment analysis",
        "Pattern recognition"
      ],
      image: "https://images.unsplash.com/photo-1733503747506-773e56e4078f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjB0ZWNobm9sb2d5JTIwbW9kZXJuJTIwb2ZmaWNlfGVufDF8fHx8MTc1Nzk0NjMzOHww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      icon: Shield,
      title: "Crypto Portfolio Management",
      description: "Secure and strategic cryptocurrency investments with institutional-grade security.",
      features: [
        "Multi-currency support",
        "Cold storage security",
        "DeFi opportunities",
        "Regulatory compliance"
      ],
      image: "https://images.unsplash.com/photo-1657049671938-3e5988228df3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcnlwdG9jdXJyZW5jeSUyMHRyYWRpbmclMjBwbGF0Zm9ybXxlbnwxfHx8fDE3NTc5NDYzNDd8MA&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ];

  const additionalFeatures = [
    {
      icon: PieChart,
      title: "Portfolio Analytics",
      description: "Comprehensive performance tracking and detailed analytics for all your investments."
    },
    {
      icon: Smartphone,
      title: "Mobile Trading",
      description: "Trade on the go with our secure mobile app featuring real-time data and notifications."
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Round-the-clock customer support from our team of financial experts and advisors."
    },
    {
      icon: Lock,
      title: "Bank-Level Security",
      description: "Your assets are protected with military-grade encryption and multi-factor authentication."
    },
    {
      icon: Globe,
      title: "Global Markets",
      description: "Access to international markets and opportunities across 15+ countries worldwide."
    },
    {
      icon: Award,
      title: "Regulatory Compliance",
      description: "Fully licensed and regulated, ensuring the highest standards of financial protection."
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section ref={heroRef} className="py-24 bg-hero-gradient">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 50 }}
            animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Our <span className="text-emerald">Services</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto">
              Comprehensive financial solutions designed to help you achieve your investment goals 
              with cutting-edge technology and expert guidance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Services */}
      <section ref={servicesRef} className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="space-y-24">
            {mainServices.map((service, index) => (
              <motion.div
                key={service.title}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:grid-cols-2' : ''
                }`}
                initial={{ opacity: 0, y: 50 }}
                animate={servicesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="w-16 h-16 bg-emerald/10 rounded-full flex items-center justify-center mb-6">
                    <service.icon className="w-8 h-8 text-emerald" />
                  </div>
                  <h2 className="text-4xl font-bold text-navy mb-6">{service.title}</h2>
                  <p className="text-xl text-gray-600 mb-8">{service.description}</p>
                  
                  <ul className="space-y-4 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <div className="w-2 h-2 bg-emerald rounded-full mr-3" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    className="bg-emerald hover:bg-emerald/90 text-white px-8 py-3"
                    onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'get-started' }))}
                  >
                    Learn More
                  </Button>
                </div>
                
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                    <ImageWithFallback
                      src={service.image}
                      alt={service.title}
                      className="w-full h-96 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/20 to-transparent" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Features */}
      <section ref={featuresRef} className="py-24 bg-blue-white-blend">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={featuresInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-navy mb-6">Why Choose Us</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We provide everything you need for successful investing, backed by industry-leading technology and expertise.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {additionalFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                animate={featuresInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="hover-lift bg-white border border-gray-200 h-full">
                  <CardContent className="p-8 text-center">
                    <div className="w-14 h-14 bg-emerald/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      <feature.icon className="w-7 h-7 text-emerald" />
                    </div>
                    <h3 className="text-xl font-bold text-navy mb-4">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={ctaRef} className="py-24 bg-navy">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={ctaInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of investors who trust us with their financial future. 
              Start your journey to smarter investing today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                className="bg-emerald hover:bg-emerald/90 text-white px-8 py-4 text-lg"
                onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'get-started' }))}
              >
                Start Investing
              </Button>
              <Button 
                variant="outline" 
                className="border-white text-white hover:bg-white/10 px-8 py-4 text-lg"
                onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'contact' }))}
              >
                Schedule Consultation
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}