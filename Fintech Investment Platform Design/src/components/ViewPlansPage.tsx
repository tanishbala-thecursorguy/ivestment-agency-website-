import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Check, 
  Star, 
  TrendingUp, 
  Shield, 
  Users, 
  Zap,
  BarChart3,
  Smartphone,
  Headphones,
  Globe,
  ArrowRight,
  DollarSign
} from 'lucide-react';

interface PlanProps {
  onPageChange: (page: string) => void;
}

export function ViewPlansPage({ onPageChange }: PlanProps) {
  const heroRef = useRef(null);
  const plansRef = useRef(null);
  const comparisonRef = useRef(null);
  const ctaRef = useRef(null);
  
  const heroInView = useInView(heroRef, { once: true });
  const plansInView = useInView(plansRef, { once: true, margin: "-100px" });
  const comparisonInView = useInView(comparisonRef, { once: true, margin: "-100px" });
  const ctaInView = useInView(ctaRef, { once: true, margin: "-100px" });

  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'annual'>('monthly');

  const investmentPlans = [
    {
      name: "Conservative",
      description: "Low-risk portfolio for steady, stable returns",
      monthlyPrice: "0.50",
      annualPrice: "5.00",
      managementFee: "0.25%",
      minInvestment: "$1,000",
      expectedReturn: "4-7%",
      riskLevel: "Low",
      color: "from-blue-50 to-blue-100",
      borderColor: "border-soft-blue/30",
      features: [
        "70% Bonds & Fixed Income",
        "20% Blue-chip Stocks",
        "10% Cash & Money Market",
        "Automatic rebalancing",
        "Tax-loss harvesting",
        "Goal-based investing"
      ],
      popular: false
    },
    {
      name: "Balanced",
      description: "Moderate risk portfolio balancing growth and stability",
      monthlyPrice: "0.65",
      annualPrice: "6.50",
      managementFee: "0.35%",
      minInvestment: "$1,000", 
      expectedReturn: "6-10%",
      riskLevel: "Moderate",
      color: "from-emerald-50 to-emerald-100",
      borderColor: "border-emerald/50",
      features: [
        "50% Diversified Stocks",
        "30% Bonds & Fixed Income",
        "15% International Markets",
        "5% Alternative Investments",
        "AI-powered optimization",
        "ESG investment options",
        "Advanced analytics"
      ],
      popular: true
    },
    {
      name: "Growth",
      description: "Higher-risk portfolio focused on maximum returns",
      monthlyPrice: "0.85",
      annualPrice: "8.50",
      managementFee: "0.45%",
      minInvestment: "$5,000",
      expectedReturn: "8-15%",
      riskLevel: "High",
      color: "from-purple-50 to-purple-100",
      borderColor: "border-purple-300",
      features: [
        "80% Growth Stocks",
        "10% Emerging Markets",
        "5% Crypto Assets",
        "5% Venture Capital",
        "Active trading strategies",
        "Sector rotation",
        "Options strategies",
        "Alternative investments"
      ],
      popular: false
    }
  ];

  const servicePlans = [
    {
      name: "Basic",
      price: "Free",
      description: "Perfect for DIY investors starting their journey",
      features: [
        "Portfolio tracking",
        "Basic market insights", 
        "Mobile app access",
        "Educational resources",
        "Email support"
      ],
      buttonText: "Start Free",
      buttonVariant: "outline" as const,
      popular: false
    },
    {
      name: "Pro",
      monthlyPrice: "29",
      annualPrice: "290",
      description: "Advanced tools for serious investors",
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
      description: "Tailored solutions for institutions",
      features: [
        "Everything in Pro",
        "Dedicated account manager",
        "Custom integrations",
        "White-label solutions",
        "Advanced security",
        "Compliance reporting",
        "API access"
      ],
      buttonText: "Contact Sales",
      buttonVariant: "outline" as const,
      popular: false
    }
  ];

  const comparisonFeatures = [
    { feature: "Portfolio Management", basic: true, pro: true, enterprise: true },
    { feature: "AI Insights", basic: false, pro: true, enterprise: true },
    { feature: "Tax Optimization", basic: false, pro: true, enterprise: true },
    { feature: "Priority Support", basic: false, pro: true, enterprise: true },
    { feature: "Custom Integrations", basic: false, pro: false, enterprise: true },
    { feature: "Dedicated Manager", basic: false, pro: false, enterprise: true },
    { feature: "White-label Solutions", basic: false, pro: false, enterprise: true }
  ];

  return (
    <div className="min-h-screen pt-20 bg-blue-white-blend">
      {/* Hero Section */}
      <section ref={heroRef} className="py-16 bg-gradient-to-br from-blue-white-blend to-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="bg-emerald text-white mb-6">Investment Plans</Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-navy mb-6">
              Choose Your <span className="text-emerald">Investment Strategy</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              From conservative to aggressive growth strategies, find the perfect investment plan 
              that matches your financial goals and risk tolerance.
            </p>
            <div className="flex items-center justify-center space-x-8 text-sm text-gray-500">
              <span className="flex items-center">
                <Shield className="w-4 h-4 text-emerald mr-2" />
                SIPC Protected
              </span>
              <span className="flex items-center">
                <Star className="w-4 h-4 text-emerald mr-2" />
                SEC Regulated
              </span>
              <span className="flex items-center">
                <TrendingUp className="w-4 h-4 text-emerald mr-2" />
                AI-Optimized
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Plans Tabs */}
      <section ref={plansRef} className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={plansInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
          >
            <Tabs defaultValue="investment" className="w-full">
              <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
                <TabsTrigger value="investment" className="text-sm">Investment Plans</TabsTrigger>
                <TabsTrigger value="platform" className="text-sm">Platform Plans</TabsTrigger>
              </TabsList>

              {/* Investment Plans */}
              <TabsContent value="investment" className="space-y-8">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-navy mb-4">Investment Portfolio Plans</h2>
                  <p className="text-gray-600 mb-6">Choose a professionally managed portfolio based on your risk tolerance</p>
                  
                  {/* Billing Toggle */}
                  <div className="inline-flex items-center bg-gray-100 rounded-lg p-1">
                    <button
                      onClick={() => setBillingPeriod('monthly')}
                      className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                        billingPeriod === 'monthly' 
                          ? 'bg-white text-navy shadow-sm' 
                          : 'text-gray-600 hover:text-navy'
                      }`}
                    >
                      Monthly Fees
                    </button>
                    <button
                      onClick={() => setBillingPeriod('annual')}
                      className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                        billingPeriod === 'annual' 
                          ? 'bg-white text-navy shadow-sm' 
                          : 'text-gray-600 hover:text-navy'
                      }`}
                    >
                      Annual Fees
                      <Badge className="ml-2 bg-emerald text-white text-xs">Save 15%</Badge>
                    </button>
                  </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                  {investmentPlans.map((plan, index) => (
                    <motion.div
                      key={plan.name}
                      initial={{ opacity: 0, y: 50 }}
                      animate={plansInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                      transition={{ duration: 0.6, delay: index * 0.2 }}
                      className="relative"
                    >
                      <Card className={`hover-lift h-full relative ${plan.borderColor} ${
                        plan.popular ? 'border-2 shadow-xl scale-105' : 'border'
                      }`}>
                        {plan.popular && (
                          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                            <Badge className="bg-emerald text-white px-4 py-1">
                              Most Popular
                            </Badge>
                          </div>
                        )}
                        
                        <CardContent className="p-8">
                          <div className={`w-full h-20 bg-gradient-to-r ${plan.color} rounded-lg mb-6 flex items-center justify-center`}>
                            <TrendingUp className="w-8 h-8 text-gray-600" />
                          </div>
                          
                          <h3 className="text-2xl font-bold text-navy mb-2">{plan.name}</h3>
                          <p className="text-gray-600 mb-4">{plan.description}</p>
                          
                          <div className="space-y-3 text-sm mb-6">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Management Fee:</span>
                              <span className="font-semibold text-navy">{plan.managementFee} annually</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Minimum Investment:</span>
                              <span className="font-semibold text-navy">{plan.minInvestment}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Expected Return:</span>
                              <span className="font-semibold text-emerald">{plan.expectedReturn} annually</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Risk Level:</span>
                              <span className="font-semibold text-navy">{plan.riskLevel}</span>
                            </div>
                          </div>

                          <ul className="space-y-3 mb-8">
                            {plan.features.map((feature, featureIndex) => (
                              <li key={featureIndex} className="flex items-start">
                                <Check className="w-4 h-4 text-emerald mr-3 mt-0.5 flex-shrink-0" />
                                <span className="text-gray-700 text-sm">{feature}</span>
                              </li>
                            ))}
                          </ul>

                          <Button 
                            className={`w-full py-3 ${
                              plan.popular
                                ? 'bg-emerald hover:bg-emerald/90 text-white'
                                : 'border-soft-blue text-soft-blue hover:bg-soft-blue hover:text-white'
                            }`}
                            variant={plan.popular ? 'default' : 'outline'}
                            onClick={() => onPageChange('get-started')}
                          >
                            Select {plan.name} Plan
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>

              {/* Platform Plans */}
              <TabsContent value="platform" className="space-y-8">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-navy mb-4">Platform Access Plans</h2>
                  <p className="text-gray-600">Choose the level of platform features and support you need</p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                  {servicePlans.map((plan, index) => (
                    <motion.div
                      key={plan.name}
                      initial={{ opacity: 0, y: 50 }}
                      animate={plansInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                      transition={{ duration: 0.6, delay: index * 0.2 }}
                      className="relative"
                    >
                      <Card className={`hover-lift h-full relative ${
                        plan.popular 
                          ? 'border-emerald border-2 shadow-xl scale-105' 
                          : 'border-gray-200'
                      }`}>
                        {plan.popular && (
                          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                            <Badge className="bg-emerald text-white px-4 py-1">
                              Most Popular
                            </Badge>
                          </div>
                        )}
                        
                        <CardContent className="p-8">
                          <div className="text-center mb-8">
                            <h3 className="text-2xl font-bold text-navy mb-2">{plan.name}</h3>
                            <div className="mb-4">
                              <span className="text-4xl font-bold text-navy">
                                {plan.price || `$${billingPeriod === 'monthly' ? plan.monthlyPrice : plan.annualPrice}`}
                              </span>
                              {plan.monthlyPrice && (
                                <span className="text-gray-500 ml-1">
                                  /{billingPeriod === 'monthly' ? 'month' : 'year'}
                                </span>
                              )}
                            </div>
                            <p className="text-gray-600">{plan.description}</p>
                          </div>

                          <ul className="space-y-4 mb-8">
                            {plan.features.map((feature, featureIndex) => (
                              <li key={featureIndex} className="flex items-start">
                                <Check className="w-5 h-5 text-emerald mr-3 mt-0.5 flex-shrink-0" />
                                <span className="text-gray-700">{feature}</span>
                              </li>
                            ))}
                          </ul>

                          <Button 
                            className={`w-full py-3 ${
                              plan.buttonVariant === 'default' 
                                ? 'bg-emerald hover:bg-emerald/90 text-white' 
                                : 'border-navy text-navy hover:bg-navy hover:text-white'
                            }`}
                            variant={plan.buttonVariant}
                            onClick={() => onPageChange('get-started')}
                          >
                            {plan.buttonText}
                          </Button>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section ref={comparisonRef} className="py-16 bg-blue-white-blend">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={comparisonInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-navy mb-4">Compare Platform Features</h2>
            <p className="text-gray-600">See what's included in each platform plan</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={comparisonInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="bg-white shadow-lg">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left p-6 font-semibold text-navy">Features</th>
                        <th className="text-center p-6 font-semibold text-navy">Basic</th>
                        <th className="text-center p-6 font-semibold text-navy bg-emerald/5">Pro</th>
                        <th className="text-center p-6 font-semibold text-navy">Enterprise</th>
                      </tr>
                    </thead>
                    <tbody>
                      {comparisonFeatures.map((item, index) => (
                        <tr key={index} className="border-b border-gray-100 last:border-b-0">
                          <td className="p-6 text-gray-700">{item.feature}</td>
                          <td className="p-6 text-center">
                            {item.basic ? (
                              <Check className="w-5 h-5 text-emerald mx-auto" />
                            ) : (
                              <span className="text-gray-300">-</span>
                            )}
                          </td>
                          <td className="p-6 text-center bg-emerald/5">
                            {item.pro ? (
                              <Check className="w-5 h-5 text-emerald mx-auto" />
                            ) : (
                              <span className="text-gray-300">-</span>
                            )}
                          </td>
                          <td className="p-6 text-center">
                            {item.enterprise ? (
                              <Check className="w-5 h-5 text-emerald mx-auto" />
                            ) : (
                              <span className="text-gray-300">-</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={ctaRef} className="py-16 bg-navy">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={ctaInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Start Investing?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of investors who trust FinTech with their financial future. 
              Start with any plan and upgrade anytime.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                className="bg-emerald hover:bg-emerald/90 text-white px-8 py-4 text-lg"
                onClick={() => onPageChange('get-started')}
              >
                Get Started Today
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button 
                variant="outline" 
                className="border-white text-white hover:bg-white/10 px-8 py-4 text-lg"
                onClick={() => onPageChange('contact')}
              >
                Talk to an Expert
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}