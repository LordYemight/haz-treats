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
  Zap
} from 'lucide-react';
import Image from 'next/image';

// --- DATA ---
const BRAND = {
  name: "Haz Treats",
  tagline: "BEST YOGHURT IN LAGOS.",
  description: "Indulge in the freshest, creamiest gourmet yoghurt creations and premium catering services designed for celebrations and corporate wellness across Lagos and Ibadan.",
  region: "Nigeria",
  currency: "₦"
};

const IMAGES = {
  hero: "https://picsum.photos/seed/food0/1920/1080",
  about: "https://picsum.photos/seed/food1/800/600",
  catering: "https://picsum.photos/seed/food6/1200/800",
  reach: "https://picsum.photos/seed/food10/1200/800",
  products: [
    "https://picsum.photos/seed/food2/800/600",
    "https://picsum.photos/seed/food3/800/600",
    "https://picsum.photos/seed/food4/800/600",
    "https://picsum.photos/seed/food5/800/600"
  ]
};

const PRODUCTS = [
  { name: "Classic Berry Burst (500ml)", description: "Our signature creamy yoghurt blended with fresh strawberry and raspberry puree. Perfect for a daily treat.", price: "₦2,500", image: IMAGES.products[0] },
  { name: "Mango Sunrise Parfait (750ml)", description: "Thick, tangy yoghurt layered with caramelized Nigerian mango chunks and crunchy granola.", price: "₦3,800", image: IMAGES.products[1] },
  { name: "Corporate Wellness Pack (x10)", description: "A curated box of assorted 250ml yoghurts delivered fresh to your office every morning.", price: "₦18,500", image: IMAGES.products[2] },
  { name: "Nutty Power Bowl (350ml)", description: "Greek-style yoghurt topped with almonds, walnuts, and a drizzle of pure local honey.", price: "₦3,100", image: IMAGES.products[3] }
];

const FEATURES = [
  { title: "Unmatched Creaminess", description: "We use a proprietary slow-fermentation process to achieve a texture that melts in your mouth.", icon: <Sparkles className="text-accent" /> },
  { title: "Event Ready Service", description: "Professional, timely, and aesthetically pleasing catering setups for weddings, birthdays, and corporate events.", icon: <Cake className="text-accent" /> },
  { title: "Fresh Local Ingredients", description: "Sourcing the best dairy and seasonal fruits from sustainable Nigerian farms.", icon: <Leaf className="text-accent" /> }
];

const TESTIMONIALS = [
  { name: "Tosin A.", text: "The office pack saved our morning meetings! The quality is incomparable to anything else in Lagos.", role: "Operations Manager, Tech Startup" },
  { name: "Funke M.", text: "Haz Treats catered my wedding reception. Elegant setup, delicious yoghurt bar, and the staff were fantastic.", role: "Bride" },
  { name: "Ibrahim K.", text: "Reliable delivery in Ibadan every time. The mango parfait is my guilty pleasure.", role: "Individual Customer" }
];

const STATS = [
  { number: "4+", label: "Years in Business", icon: <Calendar size={20} /> },
  { number: "5,500+", label: "Instagram Followers", icon: <Heart size={20} /> },
  { number: "100+", label: "Events Catered", icon: <Star size={20} /> }
];

// --- COMPONENTS ---

function SafeImage({ src, alt, fill, width, height, className, priority }: any) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-zinc-900/50 ${className}`}>
        <ImageOff size={32} className="text-white/20" />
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

const useScrollReveal = () => {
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
  return { ref, isVisible };
};

const SectionWrapper = ({ children, className, id }: { children: React.ReactNode, className?: string, id?: string }) => {
  const { ref, isVisible } = useScrollReveal();
  return (
    <section
      id={id}
      ref={ref}
      className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'} ${className}`}
    >
      {children}
    </section>
  );
};

export default function Website() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-primary text-white">
      {/* NAVBAR */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-primary/95 backdrop-blur-md shadow-2xl py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3 group">
            <span className="font-heading text-3xl font-black text-accent tracking-tighter">HT</span>
            <span className="text-white/80 text-[10px] font-mono tracking-[0.3em] uppercase hidden sm:block">HAZ TREATS</span>
          </a>

          <div className="hidden md:flex items-center gap-10">
            {["Home", "Menu", "Catering", "Locations", "Contact"].map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-sm font-medium tracking-wide hover:text-accent transition-colors">
                {link}
              </a>
            ))}
            <a href="#contact" className="bg-accent text-primary px-6 py-2.5 rounded-full font-bold text-sm hover:brightness-110 transition-all transform hover:scale-105">
              Order Now
            </a>
          </div>

          <button className="md:hidden text-white" onClick={() => setMenuOpen(true)}>
            <Menu size={28} />
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div className={`fixed inset-0 z-[100] transition-all duration-500 ${menuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
        <div className={`absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity ${menuOpen ? 'opacity-100' : 'opacity-0'}`} onClick={() => setMenuOpen(false)} />
        <div className={`absolute right-0 top-0 h-full w-[80%] max-w-sm bg-primary p-10 transition-transform duration-500 ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <button className="absolute top-6 right-6" onClick={() => setMenuOpen(false)}>
            <X size={32} />
          </button>
          <div className="flex flex-col gap-8 mt-20">
            {["Home", "Menu", "Catering", "Locations", "Contact"].map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-2xl font-heading font-bold" onClick={() => setMenuOpen(false)}>
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* HERO SECTION */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-20">
        <SafeImage src={IMAGES.hero} alt="Premium Yoghurt" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary" />
        <div className="relative z-10 text-center max-w-4xl px-6 animate-slideUp">
          <h1 className="font-heading text-6xl md:text-8xl font-bold leading-[0.9] text-white">
            Great Taste,<br />Great Filling.
          </h1>
          <p className="mt-8 text-white/80 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
            {BRAND.description}
          </p>
          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact" className="bg-accent text-primary px-10 py-4 rounded-full font-bold text-lg hover:brightness-110 transition transform hover:scale-105 flex items-center justify-center gap-2">
              Order via WhatsApp <ArrowRight size={20} />
            </a>
            <a href="#products" className="border-2 border-white/30 backdrop-blur-md px-10 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-primary transition flex items-center justify-center">
              View Menu
            </a>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <SectionWrapper id="features" className="py-24 px-6 bg-zinc-950/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold">Why Haz Treats?</h2>
            <p className="text-white/50 mt-4 max-w-xl mx-auto">Experience the pinnacle of dairy delight and professional service.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURES.map((f, i) => (
              <div key={i} className="bg-white/5 border border-white/10 p-10 rounded-3xl hover:bg-white/10 transition-all group">
                <div className="w-14 h-14 rounded-2xl bg-accent/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {f.icon}
                </div>
                <h3 className="font-heading text-2xl font-bold mb-4">{f.title}</h3>
                <p className="text-white/60 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* PRODUCTS SECTION */}
      <SectionWrapper id="products" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="font-heading text-4xl md:text-5xl font-bold">The Creamy Collection</h2>
              <p className="text-white/50 mt-4">Our most popular yoghurt flavors and sizes.</p>
            </div>
            <div className="h-px flex-1 bg-white/10 mx-10 hidden md:block" />
            <span className="text-accent font-mono text-sm tracking-widest uppercase">LAGOS & IBADAN</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.map((p, i) => (
              <div key={i} className="group bg-white/5 rounded-3xl overflow-hidden border border-white/5 hover:border-accent/30 transition-all flex flex-col h-full">
                <div className="relative h-64 w-full overflow-hidden">
                  <SafeImage src={p.image} alt={p.name} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-heading text-xl font-bold mb-2 group-hover:text-accent transition-colors">{p.name}</h3>
                  <p className="text-white/50 text-sm line-clamp-3 mb-6 flex-1">{p.description}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-xl font-bold text-white">{p.price}</span>
                    <a href="#contact" className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent hover:bg-accent hover:text-primary transition-colors">
                      <ChevronRight size={20} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ABOUT SECTION + STATS */}
      <SectionWrapper id="about" className="py-24 px-6 bg-accent/5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
            <SafeImage src={IMAGES.about} alt="Artisanal Quality" fill className="object-cover" />
            <div className="absolute inset-0 bg-primary/20" />
          </div>
          <div>
            <h2 className="font-heading text-4xl md:text-6xl font-bold mb-8">Our Dual-City Promise</h2>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              Since 2018, Haz Treats has committed to bringing artisanal quality to the rapidly growing food scene in Nigeria. We ensure every order, whether a single tub or a massive catering event, meets our high standard of freshness and presentation.
            </p>
            <p className="text-accent/80 font-medium italic mb-12">
              Sharp delivery wey go loud across Lagos and Ibadan hubs.
            </p>
            <div className="grid grid-cols-3 gap-6">
              {STATS.map((s, i) => (
                <div key={i} className="text-center md:text-left">
                  <div className="text-accent mb-2 flex justify-center md:justify-start">{s.icon}</div>
                  <div className="text-3xl font-black font-heading text-white">{s.number}</div>
                  <div className="text-xs text-white/40 uppercase tracking-widest mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* CATERING SECTION */}
      <SectionWrapper id="catering_showcase" className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/90 z-10" />
        <SafeImage src={IMAGES.catering} alt="Catering" fill className="object-cover opacity-30" />
        <div className="max-w-4xl mx-auto relative z-20 text-center">
          <h2 className="font-heading text-4xl md:text-6xl font-bold mb-6 italic">Event & Office Catering</h2>
          <p className="text-white/80 text-xl leading-relaxed mb-10 font-light">
            From elegant dessert stations at weddings to daily healthy snacks for your employees, our catering division handles every detail with precision. Great for Individuals, Offices, and Large Events.
          </p>
          <a href="#contact" className="bg-white text-primary px-12 py-5 rounded-full font-black text-lg hover:brightness-110 transition transform hover:scale-105 inline-flex items-center gap-3">
            Book A Consultation <Zap size={20} fill="currentColor" />
          </a>
        </div>
      </SectionWrapper>

      {/* LOCATION REACH */}
      <SectionWrapper id="location_reach" className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-accent font-mono text-sm tracking-[0.3em] uppercase">Service Area</span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mt-4 mb-6">Dual-City Reach</h2>
            <p className="text-white/60 text-lg leading-relaxed mb-8">
              We maintain dedicated logistics teams in both Lagos and Ibadan to ensure prompt, chilled delivery for all our products and services. Wherever the celebration is, we arrive fresh.
            </p>
            <div className="space-y-4 mb-8">
              {["Island & Mainland Coverage (Lagos)", "Core Ibadan Metro Zones", "Same-day Bulk Delivery", "Temperature Controlled Logistics"].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                    <ChevronRight size={14} />
                  </div>
                  <span className="text-white/80 font-medium">{item}</span>
                </div>
              ))}
            </div>
            <a href="#contact" className="text-accent font-bold flex items-center gap-2 hover:gap-4 transition-all">
              View Delivery Zones <ArrowRight size={20} />
            </a>
          </div>
          <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
            <SafeImage src={IMAGES.reach} alt="Lagos & Ibadan Hubs" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
          </div>
        </div>
      </SectionWrapper>

      {/* TESTIMONIALS */}
      <SectionWrapper id="testimonials" className="py-24 px-6 bg-zinc-950/40">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold">What Our Clients Say</h2>
          </div>
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="break-inside-avoid bg-white/5 p-8 rounded-3xl border border-white/10 relative group hover:bg-white/10 transition-colors">
                <Quote size={40} className="text-accent/20 absolute top-6 right-6" />
                <div className="flex text-accent mb-4 gap-0.5">
                  {[1, 2, 3, 4, 5].map(n => <Star key={n} size={14} fill="currentColor" />)}
                </div>
                <p className="text-white/80 text-lg leading-relaxed mb-8 italic">"{t.text}"</p>
                <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold text-lg">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{t.name}</h4>
                    <p className="text-white/40 text-xs uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* CONTACT SECTION */}
      <SectionWrapper id="contact" className="py-24 px-6">
        <div className="max-w-5xl mx-auto bg-zinc-900 rounded-[3rem] overflow-hidden shadow-2xl border border-white/5">
          <div className="grid md:grid-cols-2">
            <div className="p-12 md:p-16 bg-accent text-primary">
              <h2 className="font-heading text-4xl font-bold mb-6">Ready to Indulge?</h2>
              <p className="text-primary/70 mb-10 text-lg">Get in touch for orders, event bookings, or corporate packages.</p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Phone className="mt-1" size={20} />
                  <div>
                    <p className="font-bold">Call/WhatsApp</p>
                    <p className="text-primary/80">{BRAND.name}: +234 XXXXXXXXXX</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="mt-1" size={20} />
                  <div>
                    <p className="font-bold">Email Us</p>
                    <p className="text-primary/80">orders@haztreats.ng</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="mt-1" size={20} />
                  <div>
                    <p className="font-bold">Our Hubs</p>
                    <p className="text-primary/80">Lagos & Ibadan, Nigeria</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-12">
                <a href="https://instagram.com" className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors">
                  <Instagram size={20} />
                </a>
              </div>
            </div>

            <div className="p-12 md:p-16 flex flex-col justify-center bg-zinc-900">
              {formSubmitted ? (
                <div className="text-center animate-fadeIn">
                  <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6 text-accent">
                    <Sparkles size={40} />
                  </div>
                  <h3 className="text-2xl font-heading font-bold mb-2">Message Sent!</h3>
                  <p className="text-white/50">We will get back to you shortly to confirm your order.</p>
                </div>
              ) : (
                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setFormSubmitted(true); }}>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-white/40">Name</label>
                      <input type="text" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent transition-colors" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-white/40">Phone</label>
                      <input type="tel" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent transition-colors" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/40">Location</label>
                    <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent transition-colors">
                      <option className="bg-zinc-900">Lagos</option>
                      <option className="bg-zinc-900">Ibadan</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/40">Your Order / Inquiry</label>
                    <textarea rows={4} required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent transition-colors" />
                  </div>
                  <button type="submit" className="w-full bg-accent text-primary font-bold py-4 rounded-xl hover:brightness-110 transition transform active:scale-[0.98]">
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* FOOTER */}
      <footer className="bg-zinc-950 py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <a href="#home" className="flex items-center gap-3 mb-6">
                <span className="font-heading text-3xl font-black text-accent tracking-tighter">HT</span>
                <span className="text-white/80 text-[10px] font-mono tracking-[0.3em] uppercase">HAZ TREATS</span>
              </a>
              <p className="text-white/40 text-sm leading-relaxed mb-6">
                Premium gourmet yoghurt and catering experiences, handcrafted with love for the sophisticated palate in Nigeria.
              </p>
              <div className="flex gap-4">
                <a href="https://instagram.com" className="text-white/40 hover:text-accent transition-colors">
                  <Instagram size={20} />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-widest">Navigation</h4>
              <ul className="space-y-4 text-white/50 text-sm">
                <li><a href="#home" className="hover:text-accent transition-colors">Home</a></li>
                <li><a href="#products" className="hover:text-accent transition-colors">Menu</a></li>
                <li><a href="#catering_showcase" className="hover:text-accent transition-colors">Catering</a></li>
                <li><a href="#contact" className="hover:text-accent transition-colors">Order Now</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-widest">Support</h4>
              <ul className="space-y-4 text-white/50 text-sm">
                <li><a href="#contact" className="hover:text-accent transition-colors">FAQs</a></li>
                <li><a href="#contact" className="hover:text-accent transition-colors">Delivery Zones</a></li>
                <li><a href="#contact" className="hover:text-accent transition-colors">Bulk Orders</a></li>
                <li><a href="#contact" className="hover:text-accent transition-colors">Terms of Service</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-widest">Stay Updated</h4>
              <p className="text-white/40 text-xs mb-4">Join our community for wellness tips and flavor drops.</p>
              <div className="relative">
                <input type="email" placeholder="Email address" className="w-full bg-white/5 border border-white/10 rounded-full px-5 py-3 text-sm focus:outline-none focus:border-accent" />
                <button className="absolute right-2 top-2 bg-accent text-primary p-1.5 rounded-full hover:brightness-110">
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
          
          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-white/20 text-xs tracking-widest uppercase">
              &copy; {new Date().getFullYear()} {BRAND.name}. All Rights Reserved.
            </p>
            <div className="flex gap-8 text-[10px] text-white/20 uppercase tracking-widest">
              <span>Crafted for Excellence</span>
              <span>Lagos / Ibadan</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}