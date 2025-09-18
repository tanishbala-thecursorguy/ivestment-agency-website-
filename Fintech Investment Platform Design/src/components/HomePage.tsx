import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { AnimatedCounter } from './AnimatedCounter';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { TrendingUp, Shield, Zap, BarChart3, Users, Globe } from 'lucide-react';

export function HomePage() {
  const servicesRef = useRef(null);
  const statsRef = useRef(null);
  const insightsRef = useRef(null);
  const testimonialsRef = useRef(null);
  
  const servicesInView = useInView(servicesRef, { once: true, margin: "-100px" });
  const statsInView = useInView(statsRef, { once: true, margin: "-100px" });
  const insightsInView = useInView(insightsRef, { once: true, margin: "-100px" });
  const testimonialsInView = useInView(testimonialsRef, { once: true, margin: "-100px" });

  const services = [
    {
      icon: TrendingUp,
      title: "Wealth Management",
      description: "Professional portfolio management with AI-driven insights to maximize your returns while minimizing risk."
    },
    {
      icon: BarChart3,
      title: "AI Insights",
      description: "Advanced analytics and machine learning algorithms provide real-time market intelligence and predictions."
    },
    {
      icon: Shield,
      title: "Crypto Portfolios",
      description: "Secure cryptocurrency investment strategies with institutional-grade security and diversification."
    }
  ];

  const stats = [
    { value: 2, suffix: "B+", label: "Assets Managed", prefix: "$" },
    { value: 100, suffix: "K+", label: "Active Clients" },
    { value: 15, suffix: "+", label: "Countries" },
    { value: 98, suffix: "%", label: "Client Satisfaction" }
  ];

  const insights = [
    {
      title: "Market Outlook: AI Revolution in Finance",
      category: "Technology",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1733503747506-773e56e4078f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjB0ZWNobm9sb2d5JTIwbW9kZXJuJTIwb2ZmaWNlfGVufDF8fHx8MTc1Nzk0NjMzOHww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      title: "Crypto Trends: What to Watch in 2024",
      category: "Cryptocurrency",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1657049671938-3e5988228df3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcnlwdG9jdXJyZW5jeSUyMHRyYWRpbmclMjBwbGF0Zm9ybXxlbnwxfHx8fDE3NTc5NDYzNDd8MA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      title: "ESG Investing: Sustainable Returns",
      category: "Sustainable Finance",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1618044733300-9472054094ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBmaW5hbmNlJTIwY2hhcnRzfGVufDF8fHx8MTc1Nzk0NjM0MXww&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "CEO, TechStartup Inc.",
      quote: "FinTech has transformed how we manage our company's investments. The AI insights are incredibly accurate."
    },
    {
      name: "Michael Rodriguez",
      role: "Investment Manager",
      quote: "The platform's intuitive design and powerful analytics have streamlined our entire portfolio management process."
    },
    {
      name: "Emily Watson",
      role: "Financial Advisor",
      quote: "Outstanding customer service and cutting-edge technology. My clients have seen remarkable returns."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-hero-gradient min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0,50 Q25,20 50,50 T100,50" stroke="currentColor" strokeWidth="0.5" fill="none" />
            <path d="M0,60 Q25,30 50,60 T100,60" stroke="currentColor" strokeWidth="0.3" fill="none" />
            <path d="M0,40 Q25,10 50,40 T100,40" stroke="currentColor" strokeWidth="0.2" fill="none" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Smarter Investing
              <span className="block text-emerald">Starts Here</span>
            </h1>
            
            <motion.p 
              className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              A modern platform built to help you grow and protect your wealth with AI-driven insights and professional management.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Button 
                className="bg-emerald hover:bg-emerald/90 text-white px-8 py-4 text-lg rounded-lg font-medium"
                onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'get-started' }))}
              >
                Get Started
              </Button>
              <Button 
                variant="outline" 
                className="border-white text-white hover:bg-white/10 px-8 py-4 text-lg rounded-lg font-medium"
                onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'view-plans' }))}
              >
                View Plans
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section ref={servicesRef} className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={servicesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-navy mb-6">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive financial solutions powered by cutting-edge technology and expert insights.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                animate={servicesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="hover-lift bg-white border border-gray-200 h-full cursor-pointer">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-emerald/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      <service.icon className="w-8 h-8 text-emerald" />
                    </div>
                    <h3 className="text-2xl font-bold text-navy mb-4">{service.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{service.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Real-time Stats */}
      <section ref={statsRef} className="py-24 bg-blue-white-blend">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={statsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-navy mb-6">Trusted Globally</h2>
            <p className="text-xl text-gray-600">Join thousands of investors who trust us with their financial future.</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={statsInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="text-4xl md:text-5xl font-bold text-emerald mb-2">
                  <AnimatedCounter 
                    endValue={stat.value} 
                    prefix={stat.prefix} 
                    suffix={stat.suffix}
                  />
                </div>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Market Insights Preview */}
      <section ref={insightsRef} className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={insightsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-navy mb-6">Market Insights</h2>
            <p className="text-xl text-gray-600">Stay ahead with our expert analysis and market intelligence.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {insights.map((insight, index) => (
              <motion.div
                key={insight.title}
                initial={{ opacity: 0, y: 50 }}
                animate={insightsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="hover-lift overflow-hidden cursor-pointer group">
                  <div className="relative overflow-hidden">
                    <ImageWithFallback
                      src={insight.image}
                      alt={insight.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-emerald text-white px-3 py-1 rounded-full text-sm font-medium">
                        {insight.category}
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-navy mb-3 group-hover:text-emerald transition-colors duration-300">
                      {insight.title}
                    </h3>
                    <p className="text-gray-500 text-sm">{insight.readTime}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section ref={testimonialsRef} className="py-24 bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={testimonialsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">What Our Clients Say</h2>
            <p className="text-xl text-gray-300">Hear from the professionals who trust us with their investments.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 50 }}
                animate={testimonialsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover-lift">
                  <CardContent className="p-8">
                    <div className="text-emerald mb-4">
                      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                      </svg>
                    </div>
                    <p className="text-white mb-6 italic">"{testimonial.quote}"</p>
                    <div>
                      <h4 className="text-white font-bold">{testimonial.name}</h4>
                      <p className="text-gray-300 text-sm">{testimonial.role}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}