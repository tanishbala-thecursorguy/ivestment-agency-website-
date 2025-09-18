import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Calendar, Clock, User, Filter } from 'lucide-react';

export function InsightsPage() {
  const heroRef = useRef(null);
  const articlesRef = useRef(null);
  
  const heroInView = useInView(heroRef, { once: true });
  const articlesInView = useInView(articlesRef, { once: true, margin: "-100px" });

  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Market Analysis', 'Technology', 'Cryptocurrency', 'ESG Investing', 'Risk Management'];

  const articles = [
    {
      id: 1,
      title: "The Future of AI in Financial Markets: Opportunities and Challenges",
      excerpt: "Exploring how artificial intelligence is revolutionizing investment strategies and what it means for the future of finance.",
      category: "Technology",
      author: "Dr. Sarah Chen",
      date: "January 15, 2024",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1733503747506-773e56e4078f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjB0ZWNobm9sb2d5JTIwbW9kZXJuJTIwb2ZmaWNlfGVufDF8fHx8MTc1Nzk0NjMzOHww&ixlib=rb-4.1.0&q=80&w=1080",
      featured: true
    },
    {
      id: 2,
      title: "Cryptocurrency Market Trends: What to Watch in 2024",
      excerpt: "A comprehensive analysis of emerging cryptocurrency trends and their potential impact on traditional investment portfolios.",
      category: "Cryptocurrency",
      author: "Michael Rodriguez",
      date: "January 12, 2024",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1657049671938-3e5988228df3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcnlwdG9jdXJyZW5jeSUyMHRyYWRpbmclMjBwbGF0Zm9ybXxlbnwxfHx8fDE3NTc5NDYzNDd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      featured: false
    },
    {
      id: 3,
      title: "ESG Investing: Building Sustainable Wealth for the Future",
      excerpt: "How environmental, social, and governance factors are reshaping investment strategies and creating long-term value.",
      category: "ESG Investing",
      author: "Emily Watson",
      date: "January 10, 2024",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1618044733300-9472054094ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBmaW5hbmNlJTIwY2hhcnRzfGVufDF8fHx8MTc1Nzk0NjM0MXww&ixlib=rb-4.1.0&q=80&w=1080",
      featured: false
    },
    {
      id: 4,
      title: "Global Market Outlook: Navigating Uncertainty in 2024",
      excerpt: "Expert insights on global economic trends and strategies for managing portfolio risk in volatile markets.",
      category: "Market Analysis",
      author: "David Kim",
      date: "January 8, 2024",
      readTime: "10 min read",
      image: "https://images.unsplash.com/photo-1733503747506-773e56e4078f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjB0ZWNobm9sb2d5JTIwbW9kZXJuJTIwb2ZmaWNlfGVufDF8fHx8MTc1Nzk0NjMzOHww&ixlib=rb-4.1.0&q=80&w=1080",
      featured: false
    },
    {
      id: 5,
      title: "Risk Management Strategies for Modern Portfolios",
      excerpt: "Advanced techniques for identifying, measuring, and mitigating investment risks in today's complex markets.",
      category: "Risk Management",
      author: "Lisa Thompson",
      date: "January 5, 2024",
      readTime: "9 min read",
      image: "https://images.unsplash.com/photo-1618044733300-9472054094ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBmaW5hbmNlJTIwY2hhcnRzfGVufDF8fHx8MTc1Nzk0NjM0MXww&ixlib=rb-4.1.0&q=80&w=1080",
      featured: false
    },
    {
      id: 6,
      title: "The Rise of DeFi: Opportunities and Risks",
      excerpt: "Understanding decentralized finance protocols and their role in the evolving financial landscape.",
      category: "Cryptocurrency",
      author: "Alex Chen",
      date: "January 3, 2024",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1657049671938-3e5988228df3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcnlwdG9jdXJyZW5jeSUyMHRyYWRpbmclMjBwbGF0Zm9ybXxlbnwxfHx8fDE3NTc5NDYzNDd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      featured: false
    }
  ];

  const filteredArticles = selectedCategory === 'All' 
    ? articles 
    : articles.filter(article => article.category === selectedCategory);

  const featuredArticle = articles.find(article => article.featured);
  const regularArticles = filteredArticles.filter(article => !article.featured);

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
              Market <span className="text-emerald">Insights</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8">
              Stay ahead with expert analysis, market intelligence, and investment strategies 
              from our team of financial professionals.
            </p>
            <Button className="bg-emerald hover:bg-emerald/90 text-white px-8 py-4 text-lg">
              Subscribe to Newsletter
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap items-center gap-4">
            <Filter className="w-5 h-5 text-gray-500" />
            <span className="text-gray-700 font-medium">Filter by category:</span>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                  selectedCategory === category
                    ? 'bg-emerald text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {featuredArticle && selectedCategory === 'All' && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={articlesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="bg-emerald text-white mb-6">Featured Article</Badge>
              <Card className="overflow-hidden hover-lift cursor-pointer group">
                <div className="grid lg:grid-cols-2 gap-0">
                  <div className="relative overflow-hidden">
                    <ImageWithFallback
                      src={featuredArticle.image}
                      alt={featuredArticle.title}
                      className="w-full h-64 lg:h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-8 lg:p-12">
                    <Badge className="bg-emerald/10 text-emerald mb-4">
                      {featuredArticle.category}
                    </Badge>
                    <h2 className="text-3xl font-bold text-navy mb-4 group-hover:text-emerald transition-colors duration-300">
                      {featuredArticle.title}
                    </h2>
                    <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                      {featuredArticle.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center space-x-4">
                        <span className="flex items-center">
                          <User className="w-4 h-4 mr-1" />
                          {featuredArticle.author}
                        </span>
                        <span className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {featuredArticle.date}
                        </span>
                      </div>
                      <span className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {featuredArticle.readTime}
                      </span>
                    </div>
                  </CardContent>
                </div>
              </Card>
            </motion.div>
          </div>
        </section>
      )}

      {/* Articles Grid */}
      <section ref={articlesRef} className="py-16 bg-blue-white-blend">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            animate={articlesInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            {regularArticles.map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 50 }}
                animate={articlesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover-lift cursor-pointer group bg-white">
                  <div className="relative overflow-hidden">
                    <ImageWithFallback
                      src={article.image}
                      alt={article.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-emerald text-white">
                        {article.category}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-navy mb-3 group-hover:text-emerald transition-colors duration-300 line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center space-x-3">
                        <span className="flex items-center">
                          <User className="w-3 h-3 mr-1" />
                          {article.author}
                        </span>
                        <span className="flex items-center">
                          <Calendar className="w-3 h-3 mr-1" />
                          {article.date}
                        </span>
                      </div>
                      <span className="flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {article.readTime}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Load More Button */}
          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 30 }}
            animate={articlesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <Button variant="outline" className="border-navy text-navy hover:bg-navy hover:text-white px-8 py-3">
              Load More Articles
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-navy">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={articlesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Stay Updated with Market Insights
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Get weekly market analysis and investment tips delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald"
              />
              <Button className="bg-emerald hover:bg-emerald/90 text-white px-6 py-3">
                Subscribe
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}