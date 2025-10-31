import React, { useState, useEffect } from 'react';
import { Sparkles, Mail, Phone, MapPin, Star, Award, Users } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card } from './ui/card';
import { useToast } from '../hooks/use-toast';
import { jewelryCollection, categories, aboutContent, craftsmanshipContent, submitContactForm } from '../mock';

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [filteredCollection, setFilteredCollection] = useState(jewelryCollection);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const { toast } = useToast();

  useEffect(() => {
    if (selectedCategory === 'All') {
      setFilteredCollection(jewelryCollection);
    } else {
      setFilteredCollection(jewelryCollection.filter(item => item.category === selectedCategory));
    }
  }, [selectedCategory]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Please fill all required fields",
        variant: "destructive"
      });
      return;
    }
    submitContactForm(formData);
    toast({
      title: "Message Sent Successfully!",
      description: "We'll get back to you within 24 hours."
    });
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const scrollToCollection = () => {
    document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      {/* Animated Gradient Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1f3a] via-[#2a2f4a] to-[#d97706] animate-gradient"></div>
        <div className="floating-particles"></div>
      </div>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-md border-b border-[#B38E55]/20">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <Sparkles className="w-6 h-6 text-[#B38E55]" />
            <span className="text-white font-serif text-lg tracking-wider">MEHDI' DELUXE</span>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="text-white/90 hover:text-[#B38E55] transition-colors duration-300">Home</a>
            <a href="#about" className="text-white/90 hover:text-[#B38E55] transition-colors duration-300">About</a>
            <a href="#collection" className="text-white/90 hover:text-[#B38E55] transition-colors duration-300">Collection</a>
            <a href="#contact" className="text-white/90 hover:text-[#B38E55] transition-colors duration-300">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative pt-20">
        <div className="text-center z-10 px-6">
          <div className="mb-8 flex justify-center">
            <img 
              src="https://customer-assets.emergentagent.com/job_prestige-jewel/artifacts/sgzor6ko_ChatGPT%20Image%2031.%20Okt.%202025%2C%2013_38_50.png" 
              alt="MEHDI' DELUXE JEWELER Logo" 
              className="w-64 h-64 object-contain drop-shadow-2xl animate-fade-in"
            />
          </div>
          <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 tracking-wide animate-fade-in-up" style={{ fontFamily: 'Playfair Display, serif' }}>
            Exquisite Craftsmanship
          </h1>
          <p className="text-2xl md:text-3xl text-white/90 mb-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            in Every Detail
          </p>
          <p className="text-lg text-white/70 mb-10 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            Discover timeless luxury and unparalleled elegance in our handcrafted jewelry collection
          </p>
          <Button 
            onClick={scrollToCollection}
            className="bg-[#B38E55] hover:bg-[#9a7647] text-white px-8 py-6 text-lg rounded-none border-2 border-[#B38E55] hover:shadow-[0_0_30px_rgba(179,142,85,0.5)] transition-all duration-300 animate-fade-in-up"
            style={{ animationDelay: '0.6s' }}
          >
            View Collection
          </Button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[3/4] bg-gradient-to-br from-[#B38E55]/20 to-[#d97706]/20 rounded-sm overflow-hidden border-2 border-[#B38E55]/30 backdrop-blur-sm flex items-center justify-center">
                <div className="text-center p-8">
                  <Award className="w-24 h-24 text-[#B38E55] mx-auto mb-4" />
                  <p className="text-white/70 text-lg">Your Portrait Here</p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-[#B38E55] text-white p-6 rounded-sm shadow-2xl">
                <p className="text-3xl font-bold">{aboutContent.experience}</p>
                <p className="text-sm opacity-90">of Excellence</p>
              </div>
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-serif text-white mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                {aboutContent.title}
              </h2>
              <p className="text-white/80 text-lg leading-relaxed mb-8">
                {aboutContent.description}
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white/5 backdrop-blur-sm p-6 rounded-sm border border-[#B38E55]/30">
                  <Star className="w-8 h-8 text-[#B38E55] mb-3" />
                  <p className="text-2xl font-bold text-white mb-1">{aboutContent.pieces}</p>
                  <p className="text-white/70 text-sm">Unique Creations</p>
                </div>
                <div className="bg-white/5 backdrop-blur-sm p-6 rounded-sm border border-[#B38E55]/30">
                  <Users className="w-8 h-8 text-[#B38E55] mb-3" />
                  <p className="text-2xl font-bold text-white mb-1">1000+</p>
                  <p className="text-white/70 text-sm">Happy Clients</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Collection Gallery */}
      <section id="collection" className="py-24 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Our Collection
            </h2>
            <p className="text-white/70 text-lg">Discover pieces that speak to your soul</p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-none border-2 transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-[#B38E55] border-[#B38E55] text-white shadow-[0_0_20px_rgba(179,142,85,0.4)]'
                    : 'bg-white/5 border-[#B38E55]/30 text-white/80 hover:border-[#B38E55] hover:bg-white/10'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Collection Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredCollection.map((item, index) => (
              <Card 
                key={item.id} 
                className="bg-white/5 backdrop-blur-sm border-2 border-[#B38E55]/20 rounded-none overflow-hidden hover:border-[#B38E55] hover:shadow-[0_0_30px_rgba(179,142,85,0.3)] transition-all duration-500 group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="aspect-square overflow-hidden bg-gradient-to-br from-[#B38E55]/10 to-[#d97706]/10 relative">
                  {item.image === 'placeholder' ? (
                    <div className="w-full h-full flex items-center justify-center">
                      <Sparkles className="w-16 h-16 text-[#B38E55]/50" />
                    </div>
                  ) : (
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <div className="p-6">
                  <p className="text-[#B38E55] text-sm mb-2">{item.category}</p>
                  <h3 className="text-white text-xl font-serif mb-2">{item.name}</h3>
                  <p className="text-white/60 text-sm mb-4">{item.description}</p>
                  <p className="text-[#B38E55] text-lg font-bold">{item.price}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Craftsmanship Section */}
      <section className="py-24 px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50"></div>
        <div className="container mx-auto max-w-4xl relative z-10 text-center">
          <Sparkles className="w-12 h-12 text-[#B38E55] mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            {craftsmanshipContent.title}
          </h2>
          <p className="text-2xl text-[#B38E55] mb-6">{craftsmanshipContent.subtitle}</p>
          <p className="text-white/80 text-lg leading-relaxed max-w-3xl mx-auto">
            {craftsmanshipContent.description}
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Get in Touch
            </h2>
            <p className="text-white/70 text-lg">Let us create something extraordinary for you</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="bg-white/5 backdrop-blur-sm border-2 border-[#B38E55]/20 rounded-sm p-8 mb-6">
                <Mail className="w-8 h-8 text-[#B38E55] mb-4" />
                <h3 className="text-white text-xl font-semibold mb-2">Email</h3>
                <p className="text-white/70">contact@mehdideluxe.com</p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border-2 border-[#B38E55]/20 rounded-sm p-8 mb-6">
                <Phone className="w-8 h-8 text-[#B38E55] mb-4" />
                <h3 className="text-white text-xl font-semibold mb-2">Phone</h3>
                <p className="text-white/70">+1 (555) 123-4567</p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border-2 border-[#B38E55]/20 rounded-sm p-8">
                <MapPin className="w-8 h-8 text-[#B38E55] mb-4" />
                <h3 className="text-white text-xl font-semibold mb-2">Location</h3>
                <p className="text-white/70">123 Luxury Avenue, New York, NY 10001</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="bg-white/5 backdrop-blur-sm border-2 border-[#B38E55]/20 rounded-sm p-8">
              <div className="mb-6">
                <label className="text-white mb-2 block">Name *</label>
                <Input 
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="bg-white/10 border-[#B38E55]/30 text-white rounded-none focus:border-[#B38E55] focus:ring-[#B38E55]"
                  placeholder="Your name"
                  required
                />
              </div>
              <div className="mb-6">
                <label className="text-white mb-2 block">Email *</label>
                <Input 
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="bg-white/10 border-[#B38E55]/30 text-white rounded-none focus:border-[#B38E55] focus:ring-[#B38E55]"
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div className="mb-6">
                <label className="text-white mb-2 block">Phone</label>
                <Input 
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="bg-white/10 border-[#B38E55]/30 text-white rounded-none focus:border-[#B38E55] focus:ring-[#B38E55]"
                  placeholder="+1 (555) 123-4567"
                />
              </div>
              <div className="mb-6">
                <label className="text-white mb-2 block">Message *</label>
                <Textarea 
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="bg-white/10 border-[#B38E55]/30 text-white rounded-none focus:border-[#B38E55] focus:ring-[#B38E55] min-h-[120px]"
                  placeholder="Tell us about your dream piece..."
                  required
                />
              </div>
              <Button 
                type="submit"
                className="w-full bg-[#B38E55] hover:bg-[#9a7647] text-white py-6 rounded-none border-2 border-[#B38E55] hover:shadow-[0_0_30px_rgba(179,142,85,0.5)] transition-all duration-300"
              >
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/40 backdrop-blur-sm border-t border-[#B38E55]/20 py-12 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Sparkles className="w-6 h-6 text-[#B38E55]" />
                <span className="text-white font-serif text-lg">MEHDI' DELUXE</span>
              </div>
              <p className="text-white/60 text-sm">Crafting timeless elegance since 1990</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <a href="#about" className="block text-white/60 hover:text-[#B38E55] transition-colors duration-300">About Us</a>
                <a href="#collection" className="block text-white/60 hover:text-[#B38E55] transition-colors duration-300">Collection</a>
                <a href="#contact" className="block text-white/60 hover:text-[#B38E55] transition-colors duration-300">Contact</a>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Hours</h4>
              <p className="text-white/60 text-sm mb-2">Monday - Friday: 10am - 7pm</p>
              <p className="text-white/60 text-sm mb-2">Saturday: 11am - 6pm</p>
              <p className="text-white/60 text-sm">Sunday: By Appointment</p>
            </div>
          </div>
          <div className="border-t border-[#B38E55]/20 pt-8 text-center">
            <p className="text-white/60 text-sm">&copy; 2025 MEHDI' DELUXE JEWELER. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;