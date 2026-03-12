'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Instagram,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  Star,
  Sparkles,
  Leaf,
  Cake,
  Calendar,
  Heart,
  Menu,
  X,
  ChevronRight,
  Quote,
  ImageOff,
  Zap,
  ShoppingBag,
  Clock,
  Award
} from 'lucide-react';
import Image from 'next/image';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// --- UTILS ---
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- DATA ---
const BRAND = {
  name: "Haz Treats",
  tagline: "Great Taste, Great Filling.",
  description: "Indulge in artisanal gourmet yoghurt, handcrafted with premium local ingredients for the sophisticated palate in Lagos and Ibadan.",
  region: "Nigeria",
  currency: "₦"
};

const IMAGES = {
  hero: "/premium_hero_yoghurt_haz_treats_1773320137587.png",
  jars: "/artisanal_yoghurt_jars_haz_treats_1773320177528.png",
  about: "https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=1000&auto=format&fit=crop",
  products: [
    "/classic_berry_burst_yoghurt_haz_treats_1773320743100.png",
    "/mango_sunrise_parfait_haz_treats_1773320860197.png",
    "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?q=80&w=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=400&auto=format&fit=crop"
  ]
};

const PRODUCTS = [
  { name: "Classic Berry Burst", size: "500ml", description: "Slow-fermented creamy yoghurt with strawberry puree & whole raspberries.", price: "2,500", image: IMAGES.products[0] },
  { name: "Mango Sunrise Parfait", size: "750ml", description: "Layers of Nigerian mango chunks, Greek yoghurt, and honey granola.", price: "3,800", image: IMAGES.products[1] },
  { name: "Corporate Wellness Pack", size: "Sets of 10", description: "Assorted 250ml jars delivered fresh to your workspace.", price: "18,500", image: IMAGES.products[2] },
  { name: "Nutty Power Bowl", size: "350ml", description: "Almonds, walnuts, and local honey on a bed of thick yoghurt.", price: "3,100", image: IMAGES.products[3] }
];

const FEATURES = [
  { title: "Slow-Fermented", description: "Our artisan process takes 12-18 hours to achieve that perfect signature creaminess.", icon: <Clock className="text-gold" /> },
  { title: "Event Specialist", description: "Premium yoghurt bars and catering setups for weddings and corporate galas.", icon: <Award className="text-gold" /> },
  { title: "Farm to Bowl", description: "Sourcing only the finest organic dairy and seasonal fruits from local hubs.", icon: <Leaf className="text-gold" /> }
];

const TESTIMONIALS = [
  { name: "Tosin A.", text: "The office pack is a game changer. The quality is incomparable to anything else in Lagos.", role: "Operations Manager" },
  { name: "Funke M.", text: "Haz Treats catered my wedding reception. Elegant setup and delicious gourmet yoghurt bar.", role: "Bride" },
  { name: "Ibrahim K.", text: "Reliable delivery in Ibadan. The mango parfait is my daily guilty pleasure.", role: "Customer" }
];

// --- COMPONENTS ---

function SafeImage({ src, alt, fill, width, height, className, priority }: any) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={cn("flex items-center justify-center bg-primary/5", className)}>
        <ImageOff size={32} className="text-primary/20" />
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      width={!fill ? width : undefined}
      height={!fill ? height : undefined}
      className={className}
      priority={priority}
      onError={() => setError(true)}
    />
  );
}

const SectionWrapper = ({ children, className, id, bg = 'cream' }: { children: React.ReactNode, className?: string, id?: string, bg?: 'cream' | 'green' }) => {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      className={cn(
        "py-24 px-6 transition-all duration-1000 relative overflow-hidden",
        bg === 'cream' ? 'bg-cream text-primary' : 'bg-primary text-cream',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20',
        className
      )}
    >
      {children}
    </section>
  );
};

export default function Website() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [formData, setFormData] = useState({ name: '', phone: '', hub: 'Select Hub', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('loading');
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
      setFormData({ name: '', phone: '', hub: 'Select Hub', message: '' });
      // Reset back to idle after 3 seconds
      setTimeout(() => setFormStatus('idle'), 3000);
    }, 1500);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-cream selection:bg-gold selection:text-white">
      {/* NAVBAR */}
      <nav className={cn(
        "fixed top-0 w-full z-50 transition-all duration-500",
        scrolled ? "py-4 bg-cream/90 backdrop-blur-xl border-b border-primary/5 shadow-sm" : "py-8 bg-transparent"
      )}>
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center group-hover:bg-gold transition-colors duration-500">
              <span className="text-cream font-heading text-xl font-bold">H</span>
            </div>
            <span className="font-heading text-2xl font-black tracking-tight text-primary">Haz Treats</span>
          </a>

          <div className="hidden md:flex items-center gap-10">
            {["Home", "Menu", "Story", "Catering", "Contact"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-xs font-bold uppercase tracking-widest text-primary/60 hover:text-gold transition-colors"
              >
                {link}
              </a>
            ))}
            <a
              href="#contact"
              className="bg-primary text-cream px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-gold transition-all transform hover:scale-105 shadow-xl hover:shadow-gold/20"
            >
              Order Now
            </a>
          </div>

          <button className="md:hidden text-primary" onClick={() => setMenuOpen(true)}>
            <Menu size={28} />
          </button>
        </div>
      </nav>
      
      {/* MOBILE MENU OVERLAY */}
      <div className={cn(
        "fixed inset-0 z-[100] bg-primary transition-all duration-700 lg:hidden",
        menuOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
      )}>
        <button 
          className="absolute top-8 right-8 text-cream p-2 hover:rotate-90 transition-transform duration-500"
          onClick={() => setMenuOpen(false)}
        >
          <X size={32} />
        </button>
        
        <div className="h-full flex flex-col justify-center px-12 gap-12">
          {["Home", "Menu", "Story", "Catering", "Contact"].map((link, i) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className={cn(
                "font-heading text-5xl font-black text-cream hover:text-gold transition-colors block",
                menuOpen ? "animate-slideUp" : ""
              )}
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {link}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-8 bg-gold text-primary px-10 py-5 rounded-full font-bold text-sm uppercase tracking-widest text-center shadow-2xl hover:bg-cream transition-colors"
          >
            Order Now
          </a>
        </div>
      </div>

      {/* Hero Section - Split with overlap */}
      <section id="home" className="relative min-h-screen grid lg:grid-cols-2 bg-cream overflow-hidden pt-20">
        <div className="relative z-10 flex flex-col justify-center px-6 lg:px-20 py-20 order-2 lg:order-1">
          <div className="animate-slideUp delay-0">
            <span className="inline-block py-1 px-4 rounded-full border border-primary/20 text-xs font-bold uppercase tracking-[0.3em] mb-6">
              Artisanal & Handcrafted
            </span>
            <h1 className="font-heading text-6xl md:text-8xl font-black leading-[0.9] text-primary mb-8">
              Great Taste,<br />
              <span className="text-gold italic font-medium">Great Filling.</span>
            </h1>
            <p className="text-primary/70 text-lg md:text-xl max-w-lg mb-12 font-light leading-relaxed">
              {BRAND.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <a href="#contact" className="bg-primary text-cream px-10 py-5 rounded-full font-bold text-sm uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-gold transition-all shadow-2xl">
                WhatsApp Order <ArrowRight size={18} />
              </a>
              <a href="#menu" className="border border-primary/10 px-10 py-5 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-primary/5 transition-all text-center">
                Explore Menu
              </a>
            </div>
          </div>
        </div>

        <div className="relative h-[60vh] lg:h-full order-1 lg:order-2 overflow-hidden">
          <div className="absolute inset-0 bg-primary/5 -z-10" />
          <div className="absolute inset-0 flex items-center justify-center p-6 lg:p-20">
            <div className="relative w-full h-full rounded-[40px] overflow-hidden shadow-2xl-strong transform lg:rotate-2 animate-fadeIn transition-transform duration-1000 hover:rotate-0">
              <SafeImage
                src={IMAGES.hero}
                alt="Haz Treats Hero"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
          </div>
          {/* Decorative elements */}
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-gold/10 rounded-full blur-3xl animate-pulse" />
        </div>
      </section>

      {/* Value Proposition - Green Section (Catering) */}
      <SectionWrapper id="catering" bg="green" className="py-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-16">
            {FEATURES.map((f, i) => (
              <div key={i} className="group text-center">
                <div className="w-16 h-16 rounded-full bg-cream/10 flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-500">
                  {React.cloneElement(f.icon as React.ReactElement, { size: 32 })}
                </div>
                <h3 className="font-heading text-2xl font-bold mb-4">{f.title}</h3>
                <p className="text-cream/60 font-light leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Menu Highlights - Cream Section */}
      <SectionWrapper id="menu" className="bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-heading text-5xl md:text-7xl font-bold mb-6 italic text-primary">The Creamy Collection</h2>
            <div className="w-24 h-1 bg-gold mx-auto" />
          </div>
          
          <div className="relative group/marquee">
            <div className="flex gap-8 overflow-x-auto pb-10 hide-scrollbar cursor-grab active:cursor-grabbing scroll-smooth snap-x snap-mandatory lg:overflow-x-hidden">
              <div className="flex gap-8 animate-marquee group-hover/marquee:[animation-play-state:paused] whitespace-nowrap">
                {[...PRODUCTS, ...PRODUCTS].map((p, i) => (
                  <div key={i} className="flex-shrink-0 w-[320px] md:w-[400px] snap-center bg-white rounded-[32px] overflow-hidden border border-primary/5 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 whitespace-normal">
                    <div className="relative h-64 overflow-hidden">
                      <SafeImage src={p.image} alt={p.name} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                      <div className="absolute top-4 right-4 bg-cream/90 backdrop-blur-md px-4 py-1 rounded-full">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-primary">{p.size}</span>
                      </div>
                    </div>
                    <div className="p-8">
                      <h3 className="font-heading text-xl font-bold mb-3">{p.name}</h3>
                      <p className="text-primary/50 text-sm mb-8 leading-relaxed line-clamp-2">{p.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-black font-heading text-gold">₦{p.price}</span>
                        <a href="#contact" className="w-12 h-12 rounded-full border border-primary/10 flex items-center justify-center hover:bg-primary hover:text-cream transition-all group-hover:bg-primary group-hover:text-cream">
                          <ShoppingBag size={20} />
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Fade edges */}
            <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-cream to-transparent pointer-events-none z-10 hidden lg:block" />
            <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-cream to-transparent pointer-events-none z-10 hidden lg:block" />
          </div>
        </div>
      </SectionWrapper>

      {/* About/Showcase Section - S-Curve Green/Cream (Story) */}
      <section id="story" className="relative py-32 overflow-hidden bg-cream">
        {/* S-Shaped Background Divider */}
        <div className="absolute inset-0 pointer-events-none hidden lg:block">
          <svg className="h-full w-full text-primary" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M100 0 L 50 0 C 42 25, 58 75, 50 100 L 100 100 Z" fill="currentColor" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center relative z-10">
          <div className="relative group">
            <div className="relative aspect-[4/5] rounded-[60px] overflow-hidden shadow-2xl-strong z-10 transition-all duration-700 group-hover:scale-[1.03] group-hover:-rotate-1">
              <SafeImage 
                src={IMAGES.jars} 
                alt="Artisanal Quality" 
                fill 
                className="object-cover animate-float brightness-[1.08] contrast-[1.02] saturate-[1.1]" 
              />
            </div>
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-gold rounded-full -z-10 mix-blend-multiply opacity-20 blur-3xl animate-pulse" />
            <div className="absolute -bottom-10 -right-10 w-60 h-60 border-2 border-primary/10 rounded-full -z-10" />
          </div>
          <div className="relative z-20 pl-0 lg:pl-16">
            <h2 className="font-heading text-5xl md:text-6xl font-black text-primary lg:text-cream mb-10 leading-tight">
              Sourced with Care. <br />
              <span className="text-gold italic font-medium">Delivered with Love.</span>
            </h2>
            <p className="text-primary/70 lg:text-cream/80 text-lg mb-12 font-light leading-relaxed">
              Our dual-city reach across Lagos and Ibadan ensures your treats arrive fresh and chilled. Every jar is a commitment to artisanal quality and Nigerian craftsmanship.
            </p>
            <div className="grid grid-cols-2 gap-10">
              <div>
                <h4 className="text-gold font-heading text-4xl font-bold mb-2">100+</h4>
                <p className="text-xs uppercase tracking-widest font-bold text-primary/40 lg:text-cream/40">Events Catered</p>
              </div>
              <div>
                <h4 className="text-gold font-heading text-4xl font-bold mb-2">4yr+</h4>
                <p className="text-xs uppercase tracking-widest font-bold text-primary/40 lg:text-cream/40">Of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <SectionWrapper bg="green" className="py-32">
        <div className="max-w-4xl mx-auto text-center">
          <Sparkles className="text-gold mx-auto mb-10" size={48} />
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-16 italic">Loved by Professionals and Families alike</h2>
          <div className="grid md:grid-cols-1 gap-12">
            {TESTIMONIALS.slice(0, 1).map((t, i) => (
              <div key={i} className="relative">
                <Quote size={120} className="absolute -top-10 -left-10 text-cream/5 -z-10" />
                <p className="text-2xl md:text-4xl font-heading mb-12 leading-snug">"{t.text}"</p>
                <div className="flex flex-col items-center">
                  <div className="w-16 h-1 bg-gold mb-6" />
                  <h4 className="font-bold text-xl">{t.name}</h4>
                  <p className="text-cream/40 uppercase tracking-widest text-xs mt-1">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Contact Section */}
      <SectionWrapper id="contact" className="py-32">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <h2 className="font-heading text-6xl font-black text-primary mb-8">Let's Connect.</h2>
            <p className="text-primary/60 text-lg mb-12 font-light">
              For event inquiries, daily office supplies, or bulk orders across Lagos and Ibadan.
            </p>
            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-full border border-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-cream transition-all">
                  <Phone size={20} />
                </div>
                <span className="font-bold">+234 XXXXXXXXXX</span>
              </div>
              <a href="https://www.instagram.com/haz_treats/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-full border border-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-cream transition-all">
                  <Instagram size={20} />
                </div>
                <span className="font-bold">@haz_treats</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            {formStatus === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center p-12 bg-white rounded-[40px] shadow-2xl-strong border border-primary/5 text-center animate-fadeIn">
                <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center mb-6">
                  <Sparkles className="text-gold" size={40} />
                </div>
                <h3 className="font-heading text-3xl font-bold mb-4">Message Sent!</h3>
                <p className="text-primary/60 max-w-sm">
                  Thank you for reaching out. Our team in Lagos or Ibadan will contact you shortly to finalize your order.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 p-8 md:p-12 bg-white rounded-[40px] shadow-2xl-strong border border-primary/5">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-primary/5 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-gold outline-none transition-all" 
                />
                <input 
                  type="tel" 
                  placeholder="Phone Number" 
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full bg-primary/5 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-gold outline-none transition-all" 
                />
                <select 
                  value={formData.hub}
                  onChange={(e) => setFormData({...formData, hub: e.target.value})}
                  className="w-full bg-primary/5 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-gold outline-none transition-all md:col-span-2"
                >
                  <option disabled>Select Hub</option>
                  <option>Lagos Hub</option>
                  <option>Ibadan Hub</option>
                </select>
                <textarea 
                  placeholder="Tell us what you're looking for..." 
                  rows={4} 
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-primary/5 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-gold outline-none transition-all md:col-span-2" 
                />
                <button 
                  type="submit"
                  disabled={formStatus === 'loading'}
                  className="bg-primary text-cream py-5 rounded-2xl font-bold uppercase tracking-widest hover:bg-gold transition-all shadow-xl md:col-span-2 disabled:opacity-50 flex items-center justify-center gap-3"
                >
                  {formStatus === 'loading' ? (
                    <>
                      <div className="w-5 h-5 border-2 border-cream/30 border-t-cream rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : 'Send Inquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </SectionWrapper>

      {/* Footer */}
      <footer className="bg-cream border-t border-primary/5 py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-cream font-heading text-sm">H</span>
            </div>
            <span className="font-heading text-xl font-black text-primary">{BRAND.name}</span>
          </div>
          <p className="text-primary/40 text-xs uppercase tracking-[0.4em]">Handcrafted in Nigeria</p>
          <div className="flex gap-8">
            <a href="https://www.instagram.com/haz_treats/" target="_blank" rel="noopener noreferrer">
              <Instagram size={20} className="text-primary/40 hover:text-gold transition-colors cursor-pointer" />
            </a>
            <Mail size={20} className="text-primary/40 hover:text-gold transition-colors cursor-pointer" />
          </div>
        </div>
      </footer>
    </div>
  );
}
