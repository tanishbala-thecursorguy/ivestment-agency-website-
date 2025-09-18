import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Check, Star } from 'lucide-react';

export function PricingPage() {
  const heroRef = useRef(null);
  const pricingRef = useRef(null);
  const faqRef = useRef(null);
  
  const heroInView = useInView(heroRef, { once: true });
  const pricingInView = useInView(pricingRef, { once: true, margin: "-100px" });
  const faqInView = useInView(faqRef, { once: true, margin: "-100px" });

  const pricingTiers = [
    {
      name: "Basic",
      price: "Free",
      description: "Perfect for beginners starting their investment journey",
      features: [
        "Portfolio tracking",
        "Basic market insights",
        "Mobile app access",
        "Email support",
        "Educational resources"
      ],
      buttonText: "Get Started",
      buttonVariant: "outline" as const,
      popular: false
    },
    {
      name: "Pro",
      price: "$29",
      period: "/month",
      description: "Advanced tools for serious investors and traders",
      features: [
        "Everything in Basic",
        "AI-powered insights",
        "Advanced analytics",
        "Priority support",
        "Custom alerts",
        "Tax optimization",
        "Multi-asset portfolios"
      ],
      buttonText: "Start Pro Trial",
      buttonVariant: "default" as const,
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "Tailored solutions for institutions and high-net-worth individuals",
      features: [
        "Everything in Pro",
        "Dedicated account manager",
        "Custom integrations",
        "White-label solutions",
        "Advanced security",
        "Compliance reporting",
        "API access",
        "Custom training"
      ],
      buttonText: "Contact Sales",
      buttonVariant: "outline" as const,
      popular: false
    }
  ];

  const faqs = [
    {
      question: "Can I change my plan at any time?",
      answer: "Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle."
    },
    {
      question: "Is there a free trial available?",
      answer: "We offer a 14-day free trial for our Pro plan. No credit card required to start your trial."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, PayPal, and bank transfers for Enterprise customers."
    },
    {
      question: "Are there any setup fees?",
      answer: "No, there are no setup fees for any of our plans. You only pay the monthly or annual subscription fee."
    },
    {
      question: "Can I cancel my subscription?",
      answer: "Yes, you can cancel your subscription at any time. You'll continue to have access until the end of your current billing period."
    },
    {
      question: "Do you offer volume discounts?",
      answer: "Yes, we offer custom pricing for large teams and institutions. Contact our sales team for more information."
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section ref={heroRef} className="py-24 bg-hero-gradient">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Simple, Transparent <span className="text-emerald">Pricing</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8">
              Choose the plan that fits your investment goals. Start free and upgrade as you grow.
            </p>
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
              <Star className="w-5 h-5 text-yellow-400 mr-2" />
              <span className="text-white">14-day free trial on Pro plan</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section ref={pricingRef} className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingTiers.map((tier, index) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 50 }}
                animate={pricingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative"
              >
                <Card className={`hover-lift h-full relative ${
                  tier.popular 
                    ? 'border-emerald border-2 shadow-xl scale-105' 
                    : 'border-gray-200'
                }`}>
                  {tier.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-emerald text-white px-4 py-1">
                        Most Popular
                      </Badge>
                    </div>
                  )}
                  
                  <CardContent className="p-8">
                    <div className="text-center mb-8">
                      <h3 className="text-2xl font-bold text-navy mb-2">{tier.name}</h3>
                      <div className="mb-4">
                        <span className="text-4xl font-bold text-navy">{tier.price}</span>
                        {tier.period && (
                          <span className="text-gray-500 ml-1">{tier.period}</span>
                        )}
                      </div>
                      <p className="text-gray-600">{tier.description}</p>
                    </div>

                    <ul className="space-y-4 mb-8">
                      {tier.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start">
                          <Check className="w-5 h-5 text-emerald mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button 
                      className={`w-full py-3 ${
                        tier.buttonVariant === 'default' 
                          ? 'bg-emerald hover:bg-emerald/90 text-white' 
                          : 'border-navy text-navy hover:bg-navy hover:text-white'
                      }`}
                      variant={tier.buttonVariant}
                      onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'get-started' }))}
                    >
                      {tier.buttonText}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Additional Info */}
          <motion.div
            className="text-center mt-16"
            initial={{ opacity: 0, y: 30 }}
            animate={pricingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <p className="text-gray-600 mb-6">
              All plans include bank-level security, 99.9% uptime, and access to our mobile app.
            </p>
            <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-gray-500">
              <span className="flex items-center">
                <Check className="w-4 h-4 text-emerald mr-2" />
                No setup fees
              </span>
              <span className="flex items-center">
                <Check className="w-4 h-4 text-emerald mr-2" />
                Cancel anytime
              </span>
              <span className="flex items-center">
                <Check className="w-4 h-4 text-emerald mr-2" />
                24/7 support
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section ref={faqRef} className="py-24 bg-blue-white-blend">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={faqInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-navy mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Have questions? We've got answers. Contact us if you need more help.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={faqInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-white border border-gray-200 h-full">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-navy mb-3">{faq.question}</h3>
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 30 }}
            animate={faqInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <p className="text-gray-600 mb-6">Still have questions?</p>
            <Button 
              className="bg-emerald hover:bg-emerald/90 text-white px-8 py-3"
              onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'contact' }))}
            >
              Contact Support
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}