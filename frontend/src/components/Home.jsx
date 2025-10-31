import React, { useState, useEffect } from 'react';
import { Sparkles, Mail, Phone, MapPin, Star, Award, Users, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card } from './ui/card';
import { useToast } from '../hooks/use-toast';
import { jewelryCollection, categories, aboutContent, craftsmanshipContent, submitContactForm } from '../mock';

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState('Alle');
  const [filteredCollection, setFilteredCollection] = useState(jewelryCollection);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [currentSlide, setCurrentSlide] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    if (selectedCategory === 'Alle') {
      setFilteredCollection(jewelryCollection);
    } else {
      setFilteredCollection(jewelryCollection.filter(item => item.category === selectedCategory));
    }
    setCurrentSlide(0);
  }, [selectedCategory]);

  // Auto-slide carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % Math.ceil(filteredCollection.length / 4));
    }, 5000);
    return () => clearInterval(interval);
  }, [filteredCollection.length]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Bitte füllen Sie alle Pflichtfelder aus",
        variant: "destructive"
      });
      return;
    }
    submitContactForm(formData);
    toast({
      title: "Nachricht erfolgreich gesendet!",
      description: "Wir melden uns innerhalb von 24 Stunden bei Ihnen."
    });
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const scrollToCollection = () => {
    document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(filteredCollection.length / 4));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + Math.ceil(filteredCollection.length / 4)) % Math.ceil(filteredCollection.length / 4));
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200">
        <div className="container mx-auto px-6 py-4">
          {/* Logo - mittig */}
          <div className="flex justify-center mb-3">
            <span className="text-black font-serif text-2xl tracking-wider">MEHDI' DELUXE</span>
          </div>
          {/* Navigation - unter dem Logo */}
          <nav className="flex justify-center space-x-8" style={{ fontFamily: 'Franklin Gothic, Arial, sans-serif' }}>
            <a href="#home" className="text-gray-700 hover:text-[#B38E55] transition-colors duration-300">Startseite</a>
            <a href="#about" className="text-gray-700 hover:text-[#B38E55] transition-colors duration-300">Über Mehdi' Deluxe</a>
            <a href="#collection" className="text-gray-700 hover:text-[#B38E55] transition-colors duration-300">Kollektion</a>
            <a href="#contact" className="text-gray-700 hover:text-[#B38E55] transition-colors duration-300">Kontakt</a>
            <a href="#service" className="text-gray-700 hover:text-[#B38E55] transition-colors duration-300">Kundenservice</a>
          </nav>
        </div>
      </header>

      {/* Hero Sektion mit Luxus Hintergrundbild */}
      <section id="home" className="relative h-screen flex items-center justify-center pt-20">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBqZXdlbHJ5fGVufDB8fHx8MTc2MTkxNjU2Nnww&ixlib=rb-4.1.0&q=85)',
          }}
        >
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        <div className="relative text-center z-10 px-6">
          <h1 className="text-6xl md:text-8xl font-serif text-white mb-6 tracking-wide animate-fade-in-up" style={{ fontFamily: 'Playfair Display, serif' }}>
            MEHDI' DELUXE
          </h1>
          <p className="text-3xl md:text-4xl text-[#B38E55] mb-10 animate-fade-in-up font-serif" style={{ animationDelay: '0.2s', fontFamily: 'Playfair Display, serif' }}>
            JUWELIER
          </p>
          <Button 
            onClick={scrollToCollection}
            className="bg-[#B38E55] hover:bg-[#9a7647] text-white px-10 py-6 text-lg rounded-none transition-all duration-300 animate-fade-in-up"
            style={{ animationDelay: '0.4s' }}
          >
            Kollektion ansehen
          </Button>
        </div>
      </section>

      {/* Über uns Sektion */}
      <section id="about" className="py-24 px-6 bg-gray-50">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[3/4] bg-gray-200 rounded-none overflow-hidden flex items-center justify-center">
                <div className="text-center p-8">
                  <Award className="w-24 h-24 text-[#B38E55] mx-auto mb-4" />
                  <p className="text-gray-600 text-lg">Ihr Porträt hier</p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-[#B38E55] text-white p-6 shadow-2xl">
                <p className="text-3xl font-bold">{aboutContent.experience}</p>
                <p className="text-sm opacity-90">Exzellenz</p>
              </div>
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-serif text-black mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                {aboutContent.title}
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-8">
                {aboutContent.description}
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white p-6 border border-gray-200">
                  <Star className="w-8 h-8 text-[#B38E55] mb-3" />
                  <p className="text-2xl font-bold text-black mb-1">{aboutContent.pieces}</p>
                  <p className="text-gray-600 text-sm">Einzigartige Kreationen</p>
                </div>
                <div className="bg-white p-6 border border-gray-200">
                  <Users className="w-8 h-8 text-[#B38E55] mb-3" />
                  <p className="text-2xl font-bold text-black mb-1">1000+</p>
                  <p className="text-gray-600 text-sm">Zufriedene Kunden</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kollektion mit Carousel - APM Monaco Style */}
      <section id="collection" className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-black mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Unsere Kollektion
            </h2>
            <p className="text-gray-600 text-lg">Entdecken Sie Stücke, die zu Ihrer Seele sprechen</p>
          </div>

          {/* Kategorie Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 border-2 transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-black border-black text-white'
                    : 'bg-white border-gray-300 text-gray-700 hover:border-black'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Carousel Container */}
          <div className="relative">
            {/* Navigation Buttons */}
            <button 
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white p-3 shadow-lg transition-all duration-300"
            >
              <ChevronLeft className="w-6 h-6 text-black" />
            </button>
            <button 
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white p-3 shadow-lg transition-all duration-300"
            >
              <ChevronRight className="w-6 h-6 text-black" />
            </button>

            {/* Sliding Products */}
            <div className="overflow-hidden">
              <div 
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {filteredCollection.map((item, index) => (
                  <div key={item.id} className="min-w-[25%] px-3">
                    <Card className="bg-white border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-500 group">
                      <div className="aspect-square overflow-hidden bg-gray-50 relative">
                        {item.image === 'placeholder' ? (
                          <div className="w-full h-full flex items-center justify-center">
                            <Sparkles className="w-16 h-16 text-[#B38E55]/50" />
                          </div>
                        ) : (
                          <img 
                            src={item.image} 
                            alt={item.name} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                        )}
                      </div>
                      <div className="p-6">
                        <p className="text-[#B38E55] text-xs uppercase tracking-wider mb-2">{item.category}</p>
                        <h3 className="text-black text-lg font-serif mb-2">{item.name}</h3>
                        <p className="text-gray-600 text-sm mb-4">{item.description}</p>
                        <p className="text-black text-lg font-bold">{item.price}</p>
                      </div>
                    </Card>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Slide Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {Array.from({ length: Math.ceil(filteredCollection.length / 4) }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 transition-all duration-300 ${
                  currentSlide === index ? 'w-8 bg-black' : 'w-2 bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Handwerkskunst Sektion */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="container mx-auto max-w-4xl text-center">
          <Sparkles className="w-12 h-12 text-[#B38E55] mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-serif text-black mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            {craftsmanshipContent.title}
          </h2>
          <p className="text-2xl text-[#B38E55] mb-6">{craftsmanshipContent.subtitle}</p>
          <p className="text-gray-700 text-lg leading-relaxed max-w-3xl mx-auto">
            {craftsmanshipContent.description}
          </p>
        </div>
      </section>

      {/* Kontakt Sektion */}
      <section id="contact" className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-black mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Kontakt aufnehmen
            </h2>
            <p className="text-gray-600 text-lg">Lassen Sie uns etwas Außergewöhnliches für Sie kreieren</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="bg-gray-50 border border-gray-200 p-8 mb-6">
                <Mail className="w-8 h-8 text-[#B38E55] mb-4" />
                <h3 className="text-black text-xl font-semibold mb-2">E-Mail</h3>
                <p className="text-gray-600">kontakt@mehdideluxe.de</p>
              </div>
              <div className="bg-gray-50 border border-gray-200 p-8 mb-6">
                <Phone className="w-8 h-8 text-[#B38E55] mb-4" />
                <h3 className="text-black text-xl font-semibold mb-2">Telefon</h3>
                <p className="text-gray-600">+49 (0) 123 456-7890</p>
              </div>
              <div className="bg-gray-50 border border-gray-200 p-8">
                <MapPin className="w-8 h-8 text-[#B38E55] mb-4" />
                <h3 className="text-black text-xl font-semibold mb-2">Standort</h3>
                <p className="text-gray-600">Luxusallee 123, 10115 Berlin, Deutschland</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="bg-gray-50 border border-gray-200 p-8">
              <div className="mb-6">
                <label className="text-black mb-2 block">Name *</label>
                <Input 
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="bg-white border-gray-300 text-black"
                  placeholder="Ihr Name"
                  required
                />
              </div>
              <div className="mb-6">
                <label className="text-black mb-2 block">E-Mail *</label>
                <Input 
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="bg-white border-gray-300 text-black"
                  placeholder="ihre@email.de"
                  required
                />
              </div>
              <div className="mb-6">
                <label className="text-black mb-2 block">Telefon</label>
                <Input 
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="bg-white border-gray-300 text-black"
                  placeholder="+49 (0) 123 456-7890"
                />
              </div>
              <div className="mb-6">
                <label className="text-black mb-2 block">Nachricht *</label>
                <Textarea 
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="bg-white border-gray-300 text-black min-h-[120px]"
                  placeholder="Erzählen Sie uns von Ihrem Traumstück..."
                  required
                />
              </div>
              <Button 
                type="submit"
                className="w-full bg-black hover:bg-gray-800 text-white py-6 transition-all duration-300"
              >
                Nachricht senden
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Kundenservice Sektion */}
      <section id="service" className="py-24 px-6 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-black mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Kundenservice
            </h2>
            <p className="text-gray-600 text-lg">Wir sind für Sie da</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white border border-gray-200 p-8 text-center">
              <div className="w-16 h-16 bg-[#B38E55]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-[#B38E55]" />
              </div>
              <h3 className="text-xl font-semibold text-black mb-3">2 Jahre Garantie</h3>
              <p className="text-gray-600">
                Auf alle Schmuckstücke gewähren wir eine umfassende 2-Jahres-Garantie für Ihre Sicherheit.
              </p>
            </div>

            <div className="bg-white border border-gray-200 p-8 text-center">
              <div className="w-16 h-16 bg-[#B38E55]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-8 h-8 text-[#B38E55]" />
              </div>
              <h3 className="text-xl font-semibold text-black mb-3">Kostenlose Reinigung</h3>
              <p className="text-gray-600">
                Bringen Sie Ihre Schmuckstücke jederzeit zu uns für eine professionelle Reinigung.
              </p>
            </div>

            <div className="bg-white border border-gray-200 p-8 text-center">
              <div className="w-16 h-16 bg-[#B38E55]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Star className="w-8 h-8 text-[#B38E55]" />
              </div>
              <h3 className="text-xl font-semibold text-black mb-3">Maßanfertigung</h3>
              <p className="text-gray-600">
                Lassen Sie Ihr Traumstück nach Ihren persönlichen Wünschen anfertigen.
              </p>
            </div>
          </div>

          <div className="mt-12 bg-white border border-gray-200 p-8">
            <h3 className="text-2xl font-semibold text-black mb-6">Häufig gestellte Fragen</h3>
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-black mb-2">Wie kann ich einen Termin vereinbaren?</h4>
                <p className="text-gray-600">
                  Sie können uns telefonisch unter +49 (0) 123 456-7890 erreichen oder eine E-Mail an kontakt@mehdideluxe.de senden.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-black mb-2">Bieten Sie Reparaturservices an?</h4>
                <p className="text-gray-600">
                  Ja, wir bieten umfassende Reparatur- und Restaurierungsservices für alle Arten von Schmuck an.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-black mb-2">Kann ich meinen Schmuck umtauschen?</h4>
                <p className="text-gray-600">
                  Innerhalb von 30 Tagen nach Kauf können Sie Ihren Schmuck gegen einen anderen umtauschen.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200 py-12 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Sparkles className="w-6 h-6 text-[#B38E55]" />
                <span className="text-black font-serif text-lg">MEHDI' DELUXE</span>
              </div>
              <p className="text-gray-600 text-sm">Zeitlose Eleganz seit 1990</p>
            </div>
            <div>
              <h4 className="text-black font-semibold mb-4">Schnellzugriff</h4>
              <div className="space-y-2">
                <a href="#about" className="block text-gray-600 hover:text-[#B38E55] transition-colors duration-300">Über uns</a>
                <a href="#collection" className="block text-gray-600 hover:text-[#B38E55] transition-colors duration-300">Kollektion</a>
                <a href="#contact" className="block text-gray-600 hover:text-[#B38E55] transition-colors duration-300">Kontakt</a>
              </div>
            </div>
            <div>
              <h4 className="text-black font-semibold mb-4">Öffnungszeiten</h4>
              <p className="text-gray-600 text-sm mb-2">Montag - Freitag: 10:00 - 19:00 Uhr</p>
              <p className="text-gray-600 text-sm mb-2">Samstag: 11:00 - 18:00 Uhr</p>
              <p className="text-gray-600 text-sm">Sonntag: Nach Vereinbarung</p>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-8 text-center">
            <p className="text-gray-600 text-sm">&copy; 2025 MEHDI' DELUXE JUWELIER. Alle Rechte vorbehalten.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;