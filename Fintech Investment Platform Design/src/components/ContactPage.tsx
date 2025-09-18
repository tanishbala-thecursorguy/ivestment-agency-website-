import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  MessageCircle, 
  Calendar,
  Users,
  Globe
} from 'lucide-react';

export function ContactPage() {
  const heroRef = useRef(null);
  const formRef = useRef(null);
  const officesRef = useRef(null);
  
  const heroInView = useInView(heroRef, { once: true });
  const formInView = useInView(formRef, { once: true, margin: "-100px" });
  const officesInView = useInView(officesRef, { once: true, margin: "-100px" });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: 'General Inquiry',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  const contactMethods = [
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Chat with our support team",
      action: "Start chat now",
      available: "24/7"
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "Send us an email",
      action: "support@fintech.com",
      available: "Response within 24h"
    },
    {
      icon: Phone,
      title: "Phone Support",
      description: "Call our experts",
      action: "+1 (555) 123-4567",
      available: "Mon-Fri 9AM-6PM EST"
    },
    {
      icon: Calendar,
      title: "Schedule Meeting",
      description: "Book a consultation",
      action: "Schedule now",
      available: "Flexible timing"
    }
  ];

  const offices = [
    {
      city: "New York",
      address: "123 Wall Street, Suite 500",
      zipCode: "New York, NY 10005",
      phone: "+1 (555) 123-4567",
      email: "ny@fintech.com"
    },
    {
      city: "London",
      address: "45 Canary Wharf, Floor 12",
      zipCode: "London E14 5AB, UK",
      phone: "+44 20 7123 4567",
      email: "london@fintech.com"
    },
    {
      city: "Singapore",
      address: "1 Marina Bay Drive, Level 8",
      zipCode: "Singapore 018989",
      phone: "+65 6123 4567",
      email: "singapore@fintech.com"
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
              Get in <span className="text-emerald">Touch</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8">
              Have questions about our platform? Our team of experts is here to help you 
              achieve your investment goals.
            </p>
            <div className="flex items-center justify-center space-x-8 text-white">
              <div className="flex items-center">
                <Users className="w-5 h-5 mr-2 text-emerald" />
                <span>Expert Support</span>
              </div>
              <div className="flex items-center">
                <Globe className="w-5 h-5 mr-2 text-emerald" />
                <span>Global Presence</span>
              </div>
              <div className="flex items-center">
                <Clock className="w-5 h-5 mr-2 text-emerald" />
                <span>24/7 Available</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, index) => (
              <motion.div
                key={method.title}
                initial={{ opacity: 0, y: 30 }}
                animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="hover-lift text-center cursor-pointer group">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-emerald/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald group-hover:text-white transition-colors duration-300">
                      <method.icon className="w-6 h-6 text-emerald group-hover:text-white" />
                    </div>
                    <h3 className="font-bold text-navy mb-2">{method.title}</h3>
                    <p className="text-gray-600 text-sm mb-3">{method.description}</p>
                    <p className="text-emerald font-medium text-sm">{method.action}</p>
                    <p className="text-gray-500 text-xs mt-1">{method.available}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section ref={formRef} className="py-24 bg-light-gray">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={formInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-navy mb-6">
                Send us a Message
              </h2>
              <p className="text-gray-600 mb-8">
                Fill out the form below and we'll get back to you as soon as possible.
              </p>

              <Card className="bg-white">
                <CardContent className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="mt-2 border-emerald/20 focus:border-emerald"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="mt-2 border-emerald/20 focus:border-emerald"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="company">Company (Optional)</Label>
                      <Input
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="mt-2 border-emerald/20 focus:border-emerald"
                      />
                    </div>

                    <div>
                      <Label htmlFor="subject">Subject *</Label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="mt-2 w-full px-3 py-2 border border-emerald/20 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald focus:border-emerald"
                        required
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Technical Support">Technical Support</option>
                        <option value="Sales Question">Sales Question</option>
                        <option value="Partnership">Partnership</option>
                        <option value="Media Inquiry">Media Inquiry</option>
                      </select>
                    </div>

                    <div>
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        className="mt-2 border-emerald/20 focus:border-emerald"
                        rows={5}
                        required
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full bg-emerald hover:bg-emerald/90 text-white py-3"
                    >
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Map Placeholder */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={formInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-navy mb-6">
                Find Us
              </h2>
              <p className="text-gray-600 mb-8">
                Visit our offices worldwide or connect with us virtually.
              </p>

              <Card className="bg-white overflow-hidden">
                <CardContent className="p-0">
                  {/* Map Placeholder */}
                  <div className="h-80 bg-gradient-to-br from-emerald/10 to-navy/10 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-12 h-12 text-emerald mx-auto mb-4" />
                      <h3 className="font-bold text-navy mb-2">Interactive Map</h3>
                      <p className="text-gray-600">Global office locations</p>
                    </div>
                  </div>
                  
                  {/* Quick Contact Info */}
                  <div className="p-6 bg-gray-50">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center">
                        <Mail className="w-4 h-4 text-emerald mr-2" />
                        <span>support@fintech.com</span>
                      </div>
                      <div className="flex items-center">
                        <Phone className="w-4 h-4 text-emerald mr-2" />
                        <span>+1 (555) 123-4567</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section ref={officesRef} className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={officesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-navy mb-6">
              Our Global Offices
            </h2>
            <p className="text-xl text-gray-600">
              With offices around the world, we're always close to our clients.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {offices.map((office, index) => (
              <motion.div
                key={office.city}
                initial={{ opacity: 0, y: 50 }}
                animate={officesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="hover-lift">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-emerald/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      <MapPin className="w-8 h-8 text-emerald" />
                    </div>
                    <h3 className="text-2xl font-bold text-navy mb-4">{office.city}</h3>
                    <div className="space-y-3 text-gray-600">
                      <p>{office.address}</p>
                      <p>{office.zipCode}</p>
                      <div className="pt-4 border-t border-gray-200">
                        <p className="flex items-center justify-center mb-2">
                          <Phone className="w-4 h-4 mr-2 text-emerald" />
                          {office.phone}
                        </p>
                        <p className="flex items-center justify-center">
                          <Mail className="w-4 h-4 mr-2 text-emerald" />
                          {office.email}
                        </p>
                      </div>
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