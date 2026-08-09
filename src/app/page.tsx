'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Shield, Heart, Award, ChevronRight, MessageSquare, Star, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/Button';

export default function HomePage() {
  const featuredProducts = products.filter(p => p.featured && p.inStock).slice(0, 3);
  const bestSellers = products.filter(p => p.inStock).slice(0, 4);

  return (
    <main className="min-h-screen bg-ivory">
      {/* Section 1: Luxury Editorial Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cream via-ivory to-ivory" />
        
        {/* Subtle background glow */}
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-[30rem] h-[30rem] bg-gold/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
            className="space-y-6"
          >
            <span className="inline-block text-gold text-xs uppercase tracking-[0.3em] font-semibold border border-gold/30 px-4 py-1.5 rounded-full bg-gold/5">
              Handcrafted in Bahawalpur • Royal Heritage
            </span>
            
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-normal text-charcoal leading-[1.1] tracking-tight max-w-5xl mx-auto">
              Where Royal Tradition <br />
              <span className="italic font-light text-gold">Meets Modern Couture</span>
            </h1>
            
            <p className="text-base sm:text-lg text-muted-gray max-w-2xl mx-auto leading-relaxed font-sans">
              Exquisite Gota, delicate Mukesh, and intricate Karahi embroidery tailored for grand Barat, Walima, and festive celebrations.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button href="/shop" variant="primary" size="lg" className="shadow-luxury">
                Explore Spring Collection
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button href="/our-craft" variant="outline" size="lg">
                Discover Our Heritage
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Subtle Scroll Cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.2em] text-muted-gray">Scroll to Explore</span>
          <div className="w-5 h-8 border border-charcoal/20 rounded-full flex justify-center p-1">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.8 }}
              className="w-1 h-2 bg-gold rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Section 2: Three Master Crafts of Bahawalpur */}
      <section className="py-24 bg-cream/60 border-y border-stone/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-gold text-xs uppercase tracking-[0.3em] font-semibold">Artisanal Mastery</span>
            <h2 className="text-3xl md:text-5xl font-serif text-charcoal font-normal">
              Three Master Embroidery Crafts
            </h2>
            <p className="text-sm text-muted-gray">
              Each technique is painstakingly executed by third-generation master craftsmen in our Bahawalpur studio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Gota Ribbon Artistry',
                subtitle: 'Gold & Silver Metallic Edging',
                description: 'Traditional ribbon applique that creates a dazzling festive shimmer, ideal for Mehndi and Sangeet ensembles.',
                tag: 'Gota Work',
                link: '/shop?category=gota',
              },
              {
                title: 'Mukesh Metal Threading',
                subtitle: 'Micro Metal Point Embroidery',
                description: 'Meticulous metal thread pressing creating a starlight effect across tissue silk and crinkal chiffon dupattas.',
                tag: 'Mukesh Work',
                link: '/shop?category=mukesh',
              },
              {
                title: 'Karahi Dimensional Work',
                subtitle: 'Raised Metallic Thread Work',
                description: 'Heavy, textured embroidery using zardozi, dabka, and metallic threads designed for regal Barat gowns.',
                tag: 'Karahi Work',
                link: '/shop?category=karahi',
              },
            ].map((craft, idx) => (
              <motion.div
                key={craft.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-ivory p-8 rounded-2xl border border-stone/50 shadow-sm hover:shadow-luxury hover:border-gold/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center text-gold">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gold">{craft.tag}</span>
                    <h3 className="font-serif text-2xl text-charcoal font-semibold mt-1">{craft.title}</h3>
                    <p className="text-xs text-muted-gray mt-1 italic">{craft.subtitle}</p>
                  </div>
                  <p className="text-xs text-charcoal/70 leading-relaxed">{craft.description}</p>
                </div>

                <Link
                  href={craft.link}
                  className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-gold hover:text-deep-charcoal mt-6 group transition-colors"
                >
                  Explore Collection <ChevronRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Curated Featured Pieces */}
      <section className="py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-2">
              <span className="text-gold text-xs uppercase tracking-[0.3em] font-semibold">Boutique Selection</span>
              <h2 className="text-3xl md:text-5xl font-serif text-charcoal font-normal">
                Featured Couture Pieces
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-gold hover:text-deep-charcoal transition-colors group"
            >
              View Full Collection <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Atelier AI Styling Experience Banner */}
      <section className="py-20 bg-deep-charcoal text-ivory relative overflow-hidden border-y border-gold/30">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-gold font-semibold bg-gold/10 px-4 py-1.5 rounded-full border border-gold/20">
                <Sparkles className="w-4 h-4" /> Private Atelier Service
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal text-ivory leading-tight">
                Not sure which craft matches your ceremony? <br />
                <span className="italic font-light text-gold">Consult Our AI Stylist.</span>
              </h2>
              <p className="text-sm text-ivory/70 max-w-xl leading-relaxed">
                Describe your upcoming ceremony, preferred fabric, or budget constraint. Our Private Atelier Stylist will curate matched ensembles directly from our Bahawalpur inventory.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                {['Wedding Barat outfit under 30k', 'Gold Gota for Mehndi', 'Silver Mukesh Tissue Silk'].map((chip) => (
                  <button
                    key={chip}
                    onClick={() => {
                      if (typeof window !== 'undefined') {
                        const event = new CustomEvent('open-ai-stylist', { detail: { prompt: chip } });
                        window.dispatchEvent(event);
                      }
                    }}
                    className="text-xs bg-charcoal border border-gold/30 text-gold px-4 py-2.5 rounded-full hover:bg-gold hover:text-deep-charcoal transition-all font-medium"
                  >
                    &quot;{chip}&quot;
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-charcoal p-8 rounded-2xl border border-gold/30 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-gold/20 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center text-gold">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-sm text-ivory uppercase tracking-wider">Atelier AI Consultant</h4>
                    <span className="text-[10px] text-gold uppercase tracking-widest">Active & Standing By</span>
                  </div>
                </div>
              </div>

              <div className="bg-deep-charcoal p-4 rounded-xl text-xs text-ivory/80 leading-relaxed border border-gold/10 italic">
                &quot;Assalam-o-Alaikum! Tell me about your ceremony, budget, or fabric preference, and I will find your ideal handcrafted outfit.&quot;
              </div>

              <Button
                onClick={() => {
                  if (typeof window !== 'undefined') {
                    window.dispatchEvent(new CustomEvent('open-ai-stylist'));
                  }
                }}
                variant="primary"
                className="w-full justify-center"
              >
                Launch Private AI Stylist
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Best Sellers Grid */}
      <section className="py-24 bg-cream/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-gold text-xs uppercase tracking-[0.3em] font-semibold">Customer Favorites</span>
            <h2 className="text-3xl md:text-5xl font-serif text-charcoal font-normal">
              Most Loved Ensembles
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Brand Promise */}
      <section className="py-20 bg-ivory border-t border-stone/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Sparkles,
                title: '100% Handcrafted',
                desc: 'Meticulously embroidered by Bahawalpuri artisans.',
              },
              {
                icon: Award,
                title: 'Authentic Fabrics',
                desc: 'Pure Tissue Silk, Crinkal Chiffon & Raw Silk bases.',
              },
              {
                icon: Shield,
                title: 'Quality Guaranteed',
                desc: 'Rigorous 3-stage quality inspection before dispatch.',
              },
              {
                icon: Heart,
                title: 'Made with Passion',
                desc: 'Preserving generations of traditional Pakistani heritage.',
              },
            ].map((p) => (
              <div key={p.title} className="text-center p-6 space-y-3 bg-cream/50 rounded-2xl border border-stone/30">
                <div className="w-12 h-12 bg-gold/15 rounded-full flex items-center justify-center mx-auto text-gold">
                  <p.icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg text-charcoal font-semibold">{p.title}</h3>
                <p className="text-xs text-muted-gray leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
