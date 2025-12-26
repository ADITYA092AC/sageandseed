import { useState, useEffect } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import {
  Heart,
  Users,
  Calendar,
  MessageCircle,
  Music,
  Gamepad2,
  Palette,
  Shield,
  ChevronRight,
  Menu,
  X,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  BookOpen,
  Newspaper,
  Sparkles
} from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const APP_URL = "https://helping-buddy-fe-9o6r.vercel.app/";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#how-it-works", label: "How It Works" },
    { href: "#benefits", label: "Benefits" },
    { href: "#offerings", label: "Offerings" },
    { href: "#news", label: "News & Research" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "glass-header shadow-md" : "bg-transparent"
      }`}
      data-testid="header"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#" className="flex items-center space-x-2" data-testid="logo">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl md:text-2xl font-bold text-foreground font-serif">
              Sage & Seed
            </span>
          </a>

          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-foreground/80 hover:text-primary transition-colors text-sm font-medium"
                data-testid={`nav-${link.label.toLowerCase().replace(/ & /g, "-")}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center space-x-4">
            <a href={APP_URL} target="_blank" rel="noopener noreferrer">
              <Button className="rounded-full btn-accent" data-testid="cta-get-started">
                Get Started
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </a>
          </div>

          <button
            className="lg:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="mobile-menu-toggle"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-border">
          <nav className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block text-foreground/80 hover:text-primary transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="block pt-4">
              <Button className="w-full rounded-full btn-accent" data-testid="mobile-cta">
                Get Started
              </Button>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

const HeroSection = () => (
  <section className="hero-section pt-24 md:pt-32 pb-16 md:pb-24" data-testid="hero-section">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 animate-fade-in-up">
          <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium">
            <Heart className="w-4 h-4 mr-2" />
            Connecting Generations, Nurturing Minds
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
            Gentle Social Engagement for
            <span className="text-primary"> Seniors</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-lg">
            Sage & Seed connects seniors in living facilities with caring young volunteers
            for meaningful one-on-one conversations, fostering joy, connection, and dignity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href={APP_URL} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="rounded-full btn-accent text-lg px-8" data-testid="hero-cta-primary">
                Start Your Journey
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </a>
            <a href="#how-it-works">
              <Button size="lg" variant="outline" className="rounded-full text-lg px-8" data-testid="hero-cta-secondary">
                Learn More
              </Button>
            </a>
          </div>
        </div>
        <div className="relative animate-fade-in-up animation-delay-200">
          <div className="organic-shape">
            <img
              src="https://images.unsplash.com/photo-1752084794888-0b27a762b6fd?crop=entropy&cs=srgb&fm=jpg&q=85&w=600"
              alt="Happy senior woman enjoying a conversation"
              className="w-full h-[400px] lg:h-[500px] object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-lg p-4 animate-fade-in-up animation-delay-400">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">500+ Connections</p>
                <p className="text-sm text-muted-foreground">Made with care</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const AboutSection = () => (
  <section id="about" className="py-20 md:py-24 bg-white" data-testid="about-section">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="order-2 lg:order-1">
          <img
            src="https://images.unsplash.com/photo-1649567449513-d7f75c13caee?crop=entropy&cs=srgb&fm=jpg&q=85&w=600"
            alt="Volunteer connecting with a senior"
            className="rounded-2xl shadow-lg w-full h-[400px] object-cover"
          />
        </div>
        <div className="order-1 lg:order-2 space-y-6">
          <span className="text-primary font-medium">About Sage & Seed</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            A Bridge Between Generations
          </h2>
          <p className="text-lg text-muted-foreground">
            Sage & Seed is a unique social engagement program designed to enhance the
            well-being of seniors with neurodegenerative conditions through meaningful
            intergenerational connections.
          </p>
          <p className="text-lg text-muted-foreground">
            Our trained high-school volunteers provide gentle, respectful conversations
            and light activities, creating moments of joy, connection, and dignity for
            seniors while developing valuable empathy and communication skills.
          </p>
          <div className="grid grid-cols-2 gap-6 pt-4">
            <div className="flex items-center space-x-3">
              <Shield className="w-8 h-8 text-primary" />
              <div>
                <p className="font-semibold">Privacy First</p>
                <p className="text-sm text-muted-foreground">No clinical data collected</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Heart className="w-8 h-8 text-accent" />
              <div>
                <p className="font-semibold">Dignity Focused</p>
                <p className="text-sm text-muted-foreground">Respectful engagement</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const HowItWorksSection = () => {
  const roles = [
    {
      title: "For Patients",
      icon: Heart,
      color: "bg-primary",
      steps: [
        "Register through a caregiver or facility",
        "Browse available student volunteers",
        "Request a scheduling with preferred student",
        "Enjoy weekly video conversations"
      ]
    },
    {
      title: "For Students",
      icon: Users,
      color: "bg-accent",
      steps: [
        "Sign up and complete brief training",
        "Get matched with seniors by our team",
        "Join video sessions with helpful tools",
        "Build meaningful connections weekly"
      ]
    },
    {
      title: "For Admins",
      icon: Calendar,
      color: "bg-secondary",
      steps: [
        "Manage user registrations",
        "Review and approve scheduling requests",
        "Match patients with best-fit students",
        "Monitor and support all connections"
      ]
    }
  ];

  return (
    <section id="how-it-works" className="py-20 md:py-24 bg-muted/30" data-testid="how-it-works-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-medium">How It Works</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-2">
            Simple Steps to Connect
          </h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            Our platform makes it easy for patients, students, and administrators to
            create meaningful connections.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {roles.map((role, index) => (
            <Card key={index} className="card-hover bg-white border-0 shadow-sm" data-testid={`role-card-${index}`}>
              <CardHeader>
                <div className={`w-14 h-14 ${role.color} rounded-2xl flex items-center justify-center mb-4`}>
                  <role.icon className="w-7 h-7 text-white" />
                </div>
                <CardTitle className="text-xl">{role.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {role.steps.map((step, stepIndex) => (
                    <li key={stepIndex} className="flex items-start space-x-3">
                      <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-sm flex items-center justify-center flex-shrink-0 mt-0.5">
                        {stepIndex + 1}
                      </span>
                      <span className="text-muted-foreground">{step}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href={APP_URL} target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="rounded-full btn-primary" data-testid="how-it-works-cta">
              Join Our Community
              <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

const BenefitsSection = () => {
  const benefits = [
    {
      category: "For Seniors",
      icon: Heart,
      items: [
        "Improved mood and reduced feelings of loneliness",
        "Reduced depressive symptoms through regular connection",
        "Enhanced quality of life and sense of self",
        "Potential slowing of cognitive decline"
      ]
    },
    {
      category: "For Students",
      icon: Users,
      items: [
        "Develop deep listening and communication skills",
        "Gain valuable perspective on aging and life",
        "Build empathy and emotional intelligence",
        "Find purpose through meaningful service"
      ]
    },
    {
      category: "For Caregivers",
      icon: Shield,
      items: [
        "Light-touch support that fits into routines",
        "Positive weekly touchpoint for loved ones",
        "Peace of mind knowing trained volunteers help",
        "Additional social engagement for residents"
      ]
    }
  ];

  return (
    <section id="benefits" className="py-20 md:py-24 bg-white" data-testid="benefits-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-medium">Benefits</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-2">
            Everyone Gains from Connection
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="space-y-6" data-testid={`benefit-card-${index}`}>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <benefit.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">{benefit.category}</h3>
              </div>
              <ul className="space-y-4">
                {benefit.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const OfferingsSection = () => {
  const offerings = [
    { icon: MessageCircle, title: "Conversation Circles", description: "Topic cards covering family, travel, food, and cherished memories" },
    { icon: BookOpen, title: "Story Share", description: "Photo and prompt-guided storytelling sessions" },
    { icon: Gamepad2, title: "Memory Games", description: "Picture match, name-that-tune, and finish-the-proverb" },
    { icon: Music, title: "Music Moments", description: "Shared listening, singing along, and tune identification" },
    { icon: Heart, title: "Gentle Movement", description: "Seated stretches and mirror gesture activities" },
    { icon: Palette, title: "Creative Time", description: "Doodling and coloring focused on presence, not performance" }
  ];

  return (
    <section id="offerings" className="py-20 md:py-24 bg-muted/30" data-testid="offerings-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-medium">Our Offerings</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-2">
            Activities Designed with Care
          </h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            Every session is tailored to the senior's preferences and comfort level.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {offerings.map((offering, index) => (
            <Card key={index} className="card-hover bg-white border-0 shadow-sm" data-testid={`offering-card-${index}`}>
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <offering.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{offering.title}</h3>
                <p className="text-muted-foreground">{offering.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

const NewsResearchSection = () => {
  const [news, setNews] = useState([]);
  const [research, setResearch] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [newsRes, researchRes] = await Promise.all([
          axios.get(`${API}/news`),
          axios.get(`${API}/research`)
        ]);
        setNews(newsRes.data);
        setResearch(researchRes.data);
      } catch (error) {
        console.error("Error fetching news/research:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <section id="news" className="py-20 md:py-24 bg-white" data-testid="news-research-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-medium">Stay Informed</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-2">
            News & Research
          </h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            Latest updates and research on dementia care and intergenerational programs.
          </p>
        </div>

        <Tabs defaultValue="news" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="news" className="rounded-full" data-testid="news-tab">
              <Newspaper className="w-4 h-4 mr-2" /> News
            </TabsTrigger>
            <TabsTrigger value="research" className="rounded-full" data-testid="research-tab">
              <BookOpen className="w-4 h-4 mr-2" /> Research
            </TabsTrigger>
          </TabsList>

          <TabsContent value="news">
            {loading ? (
              <div className="flex justify-center py-12">
                <div className="spinner"></div>
              </div>
            ) : news.length === 0 ? (
              <Card className="bg-muted/50 border-0">
                <CardContent className="p-8 text-center">
                  <Newspaper className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No news articles yet. Check back soon!</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {news.map((article) => (
                  <Card key={article.id} className="card-hover bg-white border shadow-sm" data-testid={`news-article-${article.id}`}>
                    <CardHeader>
                      <CardDescription>{article.date}</CardDescription>
                      <CardTitle className="text-lg">{article.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground line-clamp-3">{article.content}</p>
                      {article.source && (
                        <p className="text-sm text-primary mt-4">Source: {article.source}</p>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="research">
            {loading ? (
              <div className="flex justify-center py-12">
                <div className="spinner"></div>
              </div>
            ) : research.length === 0 ? (
              <Card className="bg-muted/50 border-0">
                <CardContent className="p-8 text-center">
                  <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No research papers yet. Check back soon!</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                {research.map((paper) => (
                  <Card key={paper.id} className="card-hover bg-white border shadow-sm" data-testid={`research-paper-${paper.id}`}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardDescription>{paper.date} | {paper.authors}</CardDescription>
                          <CardTitle className="text-lg mt-1">{paper.title}</CardTitle>
                        </div>
                        {paper.link && (
                          <a href={paper.link} target="_blank" rel="noopener noreferrer">
                            <Button variant="outline" size="sm" className="rounded-full">
                              <ExternalLink className="w-4 h-4" />
                            </Button>
                          </a>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{paper.abstract}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await axios.post(`${API}/contact`, formData);
      toast.success("Message sent successfully! We'll get back to you soon.");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-24 bg-muted/30" data-testid="contact-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <span className="text-primary font-medium">Get in Touch</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-2">
                We'd Love to Hear From You
              </h2>
              <p className="text-lg text-muted-foreground mt-4">
                Have questions about Sage & Seed? Want to become a volunteer or register
                your facility? Reach out to us!
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Email Us</p>
                  <a href="mailto:rayan.ashish@icloud.com" className="text-muted-foreground hover:text-primary">
                    rayan.ashish@icloud.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          <Card className="bg-white border-0 shadow-lg">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Name</label>
                    <Input
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="rounded-xl"
                      data-testid="contact-name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Email</label>
                    <Input
                      type="email"
                      placeholder="Your email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="rounded-xl"
                      data-testid="contact-email"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Subject</label>
                  <Input
                    placeholder="What's this about?"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    required
                    className="rounded-xl"
                    data-testid="contact-subject"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Message</label>
                  <Textarea
                    placeholder="Tell us more..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className="rounded-xl"
                    data-testid="contact-message"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full rounded-full btn-accent"
                  disabled={submitting}
                  data-testid="contact-submit"
                >
                  {submitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-foreground text-white py-12" data-testid="footer">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-3 gap-8">
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold font-serif">Sage & Seed</span>
          </div>
          <p className="text-white/70">
            Connecting generations, nurturing minds, and fostering dignity through
            meaningful social engagement.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-white/70">
            <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
            <li><a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a></li>
            <li><a href="#benefits" className="hover:text-white transition-colors">Benefits</a></li>
            <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Get Started</h4>
          <p className="text-white/70 mb-4">
            Ready to make a difference? Join our community of caregivers and volunteers.
          </p>
          <a href={APP_URL} target="_blank" rel="noopener noreferrer">
            <Button className="rounded-full btn-accent" data-testid="footer-cta">
              Launch App
              <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
          </a>
        </div>
      </div>

      <div className="border-t border-white/20 mt-8 pt-8 text-center text-white/50">
        <p>&copy; {new Date().getFullYear()} Sage & Seed. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

const HomePage = () => {
  return (
    <div className="min-h-screen" data-testid="home-page">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <HowItWorksSection />
        <BenefitsSection />
        <OfferingsSection />
        <NewsResearchSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;