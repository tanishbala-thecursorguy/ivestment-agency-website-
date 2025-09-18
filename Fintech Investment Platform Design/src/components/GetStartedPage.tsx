import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  User, 
  Mail, 
  Phone, 
  Building, 
  DollarSign, 
  Target, 
  Shield, 
  TrendingUp,
  CheckCircle,
  ArrowRight,
  FileText,
  Calendar
} from 'lucide-react';

export function GetStartedPage() {
  const heroRef = useRef(null);
  const stepsRef = useRef(null);
  const formRef = useRef(null);
  const benefitsRef = useRef(null);
  
  const heroInView = useInView(heroRef, { once: true });
  const stepsInView = useInView(stepsRef, { once: true, margin: "-100px" });
  const formInView = useInView(formRef, { once: true, margin: "-100px" });
  const benefitsInView = useInView(benefitsRef, { once: true, margin: "-100px" });

  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    investmentAmount: '',
    investmentGoals: '',
    riskTolerance: 'moderate'
  });

  const steps = [
    {
      id: 1,
      title: "Personal Information",
      description: "Tell us about yourself",
      icon: User
    },
    {
      id: 2,
      title: "Investment Profile",
      description: "Define your investment goals",
      icon: Target
    },
    {
      id: 3,
      title: "Verification",
      description: "Secure your account",
      icon: Shield
    },
    {
      id: 4,
      title: "Start Investing",
      description: "Begin your journey",
      icon: TrendingUp
    }
  ];

  const benefits = [
    {
      icon: Shield,
      title: "Bank-Level Security",
      description: "Your investments are protected with military-grade encryption and SIPC insurance up to $500K."
    },
    {
      icon: TrendingUp,
      title: "AI-Powered Insights",
      description: "Get personalized investment recommendations based on advanced machine learning algorithms."
    },
    {
      icon: FileText,
      title: "Transparent Reporting",
      description: "Real-time portfolio tracking with detailed performance analytics and tax-efficient strategies."
    },
    {
      icon: Calendar,
      title: "24/7 Support",
      description: "Round-the-clock customer support from certified financial advisors and investment specialists."
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="mt-2 border-soft-blue/30 focus:border-emerald"
                  required
                />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="mt-2 border-soft-blue/30 focus:border-emerald"
                  required
                />
              </div>
            </div>
            <div>
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                className="mt-2 border-soft-blue/30 focus:border-emerald"
                required
              />
            </div>
            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleInputChange}
                className="mt-2 border-soft-blue/30 focus:border-emerald"
              />
            </div>
            <div>
              <Label htmlFor="company">Company (Optional)</Label>
              <Input
                id="company"
                name="company"
                value={formData.company}
                onChange={handleInputChange}
                className="mt-2 border-soft-blue/30 focus:border-emerald"
              />
            </div>
          </div>
        );
      
      case 2:
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="investmentAmount">Initial Investment Amount *</Label>
              <select
                id="investmentAmount"
                name="investmentAmount"
                value={formData.investmentAmount}
                onChange={handleInputChange}
                className="mt-2 w-full px-3 py-2 border border-soft-blue/30 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald focus:border-emerald"
                required
              >
                <option value="">Select investment amount</option>
                <option value="1000-5000">$1,000 - $5,000</option>
                <option value="5000-25000">$5,000 - $25,000</option>
                <option value="25000-100000">$25,000 - $100,000</option>
                <option value="100000-500000">$100,000 - $500,000</option>
                <option value="500000+">$500,000+</option>
              </select>
            </div>
            <div>
              <Label htmlFor="investmentGoals">Investment Goals *</Label>
              <select
                id="investmentGoals"
                name="investmentGoals"
                value={formData.investmentGoals}
                onChange={handleInputChange}
                className="mt-2 w-full px-3 py-2 border border-soft-blue/30 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald focus:border-emerald"
                required
              >
                <option value="">Select your primary goal</option>
                <option value="growth">Long-term Growth</option>
                <option value="income">Generate Income</option>
                <option value="balanced">Balanced Growth & Income</option>
                <option value="preservation">Capital Preservation</option>
                <option value="retirement">Retirement Planning</option>
              </select>
            </div>
            <div>
              <Label htmlFor="riskTolerance">Risk Tolerance *</Label>
              <select
                id="riskTolerance"
                name="riskTolerance"
                value={formData.riskTolerance}
                onChange={handleInputChange}
                className="mt-2 w-full px-3 py-2 border border-soft-blue/30 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald focus:border-emerald"
                required
              >
                <option value="conservative">Conservative - Lower risk, steady returns</option>
                <option value="moderate">Moderate - Balanced risk and growth</option>
                <option value="aggressive">Aggressive - Higher risk, maximum growth</option>
              </select>
            </div>
            <div className="bg-ice-blue p-4 rounded-lg">
              <h4 className="font-semibold text-navy mb-2">Investment Time Horizon</h4>
              <p className="text-sm text-gray-600">
                Based on your selections, we recommend a diversified portfolio with a 5-10 year investment horizon 
                for optimal results.
              </p>
            </div>
          </div>
        );
      
      case 3:
        return (
          <div className="space-y-6 text-center">
            <div className="w-20 h-20 bg-emerald/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Shield className="w-10 h-10 text-emerald" />
            </div>
            <h3 className="text-2xl font-bold text-navy">Account Verification</h3>
            <p className="text-gray-600 max-w-md mx-auto">
              To comply with financial regulations and ensure your security, we need to verify your identity. 
              This process typically takes 1-2 business days.
            </p>
            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-3 text-emerald">
                <CheckCircle className="w-5 h-5" />
                <span>Government-issued ID verification</span>
              </div>
              <div className="flex items-center justify-center space-x-3 text-emerald">
                <CheckCircle className="w-5 h-5" />
                <span>Address confirmation</span>
              </div>
              <div className="flex items-center justify-center space-x-3 text-emerald">
                <CheckCircle className="w-5 h-5" />
                <span>Bank account linking</span>
              </div>
            </div>
            <div className="bg-blue-white-blend p-4 rounded-lg">
              <p className="text-sm text-navy">
                <strong>Your information is secure:</strong> We use bank-level encryption and never store 
                sensitive documents on our servers.
              </p>
            </div>
          </div>
        );
      
      case 4:
        return (
          <div className="space-y-6 text-center">
            <div className="w-20 h-20 bg-emerald/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <TrendingUp className="w-10 h-10 text-emerald" />
            </div>
            <h3 className="text-2xl font-bold text-navy">Welcome to FinTech!</h3>
            <p className="text-gray-600 max-w-md mx-auto">
              Congratulations! Your account setup is complete. You're now ready to start your investment 
              journey with our AI-powered platform.
            </p>
            <div className="grid md:grid-cols-2 gap-4 max-w-lg mx-auto">
              <Card className="p-4 bg-ice-blue border-soft-blue/20">
                <CardContent className="p-0 text-center">
                  <DollarSign className="w-6 h-6 text-emerald mx-auto mb-2" />
                  <h4 className="font-semibold text-navy text-sm">Portfolio Value</h4>
                  <p className="text-2xl font-bold text-emerald">$0</p>
                </CardContent>
              </Card>
              <Card className="p-4 bg-ice-blue border-soft-blue/20">
                <CardContent className="p-0 text-center">
                  <Target className="w-6 h-6 text-emerald mx-auto mb-2" />
                  <h4 className="font-semibold text-navy text-sm">Goal Progress</h4>
                  <p className="text-2xl font-bold text-emerald">0%</p>
                </CardContent>
              </Card>
            </div>
            <div className="space-y-3">
              <Button className="w-full bg-emerald hover:bg-emerald/90 text-white py-3">
                Fund Your Account
              </Button>
              <Button variant="outline" className="w-full border-soft-blue text-soft-blue hover:bg-soft-blue hover:text-white py-3">
                Explore Dashboard
              </Button>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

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
            <Badge className="bg-emerald text-white mb-6">Start Your Journey</Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-navy mb-6">
              Get Started with <span className="text-emerald">FinTech</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Join thousands of investors who trust us with their financial future. 
              Set up your account in minutes and start investing smarter today.
            </p>
            <div className="flex items-center justify-center space-x-8 text-sm text-gray-500">
              <span className="flex items-center">
                <CheckCircle className="w-4 h-4 text-emerald mr-2" />
                No minimum deposit
              </span>
              <span className="flex items-center">
                <CheckCircle className="w-4 h-4 text-emerald mr-2" />
                SEC regulated
              </span>
              <span className="flex items-center">
                <CheckCircle className="w-4 h-4 text-emerald mr-2" />
                SIPC protected
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Progress Steps */}
      <section ref={stepsRef} className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={stepsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-between mb-8">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-colors duration-300 ${
                    currentStep >= step.id 
                      ? 'bg-emerald border-emerald text-white' 
                      : currentStep === step.id 
                        ? 'border-emerald text-emerald bg-emerald/10'
                        : 'border-gray-300 text-gray-400'
                  }`}>
                    {currentStep > step.id ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <step.icon className="w-6 h-6" />
                    )}
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`hidden md:block w-24 h-0.5 mx-4 transition-colors duration-300 ${
                      currentStep > step.id ? 'bg-emerald' : 'bg-gray-300'
                    }`} />
                  )}
                </div>
              ))}
            </div>
            
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-navy mb-2">
                Step {currentStep}: {steps[currentStep - 1].title}
              </h2>
              <p className="text-gray-600">{steps[currentStep - 1].description}</p>
            </div>

            <Progress value={(currentStep / steps.length) * 100} className="mb-8" />
          </motion.div>
        </div>
      </section>

      {/* Form Section */}
      <section ref={formRef} className="py-16 bg-blue-white-blend">
        <div className="max-w-2xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={formInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-white shadow-xl border-0">
              <CardContent className="p-8">
                {renderStepContent()}
                
                <div className="flex justify-between mt-8">
                  <Button
                    variant="outline"
                    onClick={handlePrevStep}
                    disabled={currentStep === 1}
                    className="border-soft-blue text-soft-blue hover:bg-soft-blue hover:text-white"
                  >
                    Previous
                  </Button>
                  <Button
                    onClick={handleNextStep}
                    disabled={currentStep === 4}
                    className="bg-emerald hover:bg-emerald/90 text-white"
                  >
                    {currentStep === 4 ? 'Complete Setup' : 'Next Step'}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section ref={benefitsRef} className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={benefitsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-navy mb-6">Why Choose FinTech?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the future of investing with our comprehensive platform designed for modern investors.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 50 }}
                animate={benefitsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="hover-lift bg-gradient-to-br from-ice-blue to-white border-soft-blue/20 h-full">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 bg-emerald/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <benefit.icon className="w-6 h-6 text-emerald" />
                    </div>
                    <h3 className="font-bold text-navy mb-3">{benefit.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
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