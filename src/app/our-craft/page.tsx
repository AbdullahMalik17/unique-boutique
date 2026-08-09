'use client';

import { motion } from 'framer-motion';
import { Heart, MapPin, Award, Users, Sparkles, Clock, ArrowRight } from 'lucide-react';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';

export default function OurCraftPage() {
  return (
    <main className="min-h-screen pt-28 pb-24 bg-ivory">
      {/* Editorial Hero */}
      <section className="relative bg-cream/70 py-24 border-b border-stone/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <span className="text-gold text-xs uppercase tracking-[0.3em] font-semibold border border-gold/30 px-4 py-1.5 rounded-full bg-ivory">
              The House of Heritage • Bahawalpur
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-normal text-charcoal leading-tight">
              Handcrafted with Soul, <br />
              <span className="italic font-light text-gold">Cherished Across Generations</span>
            </h1>
            <p className="text-base text-muted-gray max-w-2xl mx-auto leading-relaxed font-sans">
              Every stitch carries the quiet mastery of Bahawalpur&apos;s royal artisan lineage. We preserve centuries-old Gota, Mukesh, and Karahi techniques.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Asymmetric Storytelling Section */}
      <section className="py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 bg-cream/50 p-8 sm:p-12 rounded-2xl border border-stone/40 space-y-6 shadow-sm"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-gold">Origin & Legacy</span>
              <h2 className="text-3xl sm:text-4xl font-serif font-normal text-charcoal leading-tight">
                From Bahawalpur&apos;s Artisan Bazaars to Your Royal Wardrobe
              </h2>
              <p className="text-sm text-charcoal/70 leading-relaxed font-sans">
                Our story begins in the historic bazaars of Bahawalpur, where generations of embroidery families have honed micro-wire pressing and hand-cut ribbon appliqué.
              </p>
              <p className="text-sm text-charcoal/70 leading-relaxed font-sans">
                We personally inspect every unstitched bolt of pure tissue silk and crinkal chiffon, ensuring the ground fabric is strong enough to bear heavy metallic handwork without losing drape.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 space-y-6"
            >
              {[
                {
                  icon: MapPin,
                  title: 'Direct Bahawalpur Atelier Sourcing',
                  desc: 'We partner directly with master embroidery families, cutting out mass factory intermediaries.',
                },
                {
                  icon: Users,
                  title: 'Third-Generation Artisans',
                  desc: 'Every garment is stitched by artisans who learned zardozi and gota work from their fathers and grandfathers.',
                },
                {
                  icon: Heart,
                  title: 'Single-Piece Quality Inspection',
                  desc: 'Prior to dispatch, each suit undergoes a 3-stage inspection for thread tension, metal shine, and hem finish.',
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4 p-5 bg-cream/30 rounded-xl border border-stone/30">
                  <div className="w-10 h-10 bg-gold/15 rounded-full flex items-center justify-center text-gold flex-shrink-0 mt-0.5">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-charcoal">{item.title}</h3>
                    <p className="text-xs text-muted-gray leading-relaxed mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Craft Techniques Detail */}
      <section className="py-24 bg-cream/40 border-y border-stone/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-gold text-xs uppercase tracking-[0.3em] font-semibold">Artisanal Specifications</span>
            <h2 className="text-3xl md:text-5xl font-serif text-charcoal font-normal">
              The Three Traditional Crafts
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Gota Ribbon Artistry',
                desc: 'An ancient art form where gold and silver metallic ribbons are cut, folded into floral motifs, and hand-stitched onto fabric.',
                time: '20 to 30 days of handwork',
                difficulty: 'Master Level',
              },
              {
                name: 'Mukesh Micro-Metal Work',
                desc: 'Intricate metal wire pressed point by point into silk, creating a celestial starlight shimmer under evening ceremony lights.',
                time: '30 to 60 days of handwork',
                difficulty: 'Grand Master Level',
              },
              {
                name: 'Karahi Dimensional Work',
                desc: 'Raised metallic thread embroidery utilizing zardozi, dabka, and tilla wire for heavy Barat gowns and formal suits.',
                time: '15 to 25 days of handwork',
                difficulty: 'Senior Master Level',
              },
            ].map((craft, idx) => (
              <div key={craft.name} className="bg-ivory p-8 rounded-2xl border border-stone/40 shadow-sm space-y-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-gold">Craft 0{idx + 1}</span>
                  <h3 className="font-serif text-2xl font-semibold text-charcoal">{craft.name}</h3>
                  <p className="text-xs text-charcoal/70 leading-relaxed font-sans">{craft.desc}</p>
                </div>

                <div className="pt-4 border-t border-stone/30 space-y-2 text-xs text-muted-gray font-medium">
                  <div className="flex justify-between">
                    <span>Stitching Time:</span>
                    <strong className="text-charcoal">{craft.time}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Expertise Required:</span>
                    <strong className="text-gold">{craft.difficulty}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Craft Showcase Grid */}
      <section className="py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-gold text-xs uppercase tracking-[0.3em] font-semibold">Artisan Catalog</span>
            <h2 className="text-3xl md:text-5xl font-serif text-charcoal font-normal">
              Featured Handcrafted Suits
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, 6).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
