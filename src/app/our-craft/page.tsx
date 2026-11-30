'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, MapPin, Users } from 'lucide-react';
import { products, Product } from '@/data/products';
import { ProductCardLuxury } from '@/components/ProductCardLuxury';
import { WhatsAppOrderModal } from '@/components/WhatsAppOrderModal';

export default function OurCraftPage() {
  const [selectedProductForModal, setSelectedProductForModal] = useState<Product | null>(null);
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);

  const handleOpenConsultation = (prod?: Product) => {
    setSelectedProductForModal(prod || null);
    setIsWhatsAppModalOpen(true);
  };

  return (
    <main className="min-h-screen pt-12 pb-24 bg-[#FAFAF9]">
      {/* Editorial Hero */}
      <section className="relative bg-[#FAF8F5] py-20 border-b border-[#E2D9C8]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            <span className="text-gold-editorial text-xs uppercase tracking-[0.3em] font-semibold border border-[#D4AF37]/40 px-4 py-1.5 rounded-full bg-white">
              The House of Heritage • Bahawalpur
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-normal text-[#1C1917] leading-tight">
              Handcrafted with Soul, <br />
              <span className="italic font-light text-gold-editorial">Cherished Across Generations</span>
            </h1>
            <p className="text-base text-muted-on-light max-w-2xl mx-auto leading-relaxed font-sans">
              Every stitch carries the quiet mastery of Bahawalpur&apos;s royal artisan lineage. We preserve centuries-old Gota, Mukesh, and Karahi techniques.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Asymmetric Storytelling Section */}
      <section className="py-24 bg-[#FAFAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 bg-white p-8 sm:p-12 rounded-sm border border-[#E2D9C8] space-y-6 shadow-sm"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-gold-editorial">
                Origin &amp; Legacy
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#1C1917] leading-tight">
                From Bahawalpur&apos;s Artisan Bazaars to Your Royal Wardrobe
              </h2>
              <p className="text-sm text-[#1C1917]/75 leading-relaxed font-sans">
                Our story begins in the historic bazaars of Bahawalpur, where generations of embroidery families have honed micro-wire pressing and hand-cut ribbon appliqué.
              </p>
              <p className="text-sm text-[#1C1917]/75 leading-relaxed font-sans">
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
                <div
                  key={item.title}
                  className="flex items-start gap-4 p-5 bg-white rounded-sm border border-[#E2D9C8] shadow-sm"
                >
                  <div className="w-10 h-10 bg-[#D4AF37]/15 rounded-full flex items-center justify-center text-gold-editorial flex-shrink-0 mt-0.5">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-[#1C1917]">{item.title}</h3>
                    <p className="text-xs text-muted-on-light leading-relaxed mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Craft Techniques Detail */}
      <section className="py-24 bg-[#FAF8F5] border-y border-[#E2D9C8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-gold-editorial text-xs uppercase tracking-[0.3em] font-semibold">
              Artisanal Specifications
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-[#1C1917] font-normal">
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
              <div
                key={craft.name}
                className="bg-white p-8 rounded-sm border border-[#E2D9C8] shadow-sm space-y-6 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-gold-editorial">
                    Craft 0{idx + 1}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">{craft.name}</h3>
                  <p className="text-xs text-muted-on-light leading-relaxed font-sans">{craft.desc}</p>
                </div>

                <div className="pt-4 border-t border-[#E2D9C8] space-y-2 text-xs text-muted-on-light font-medium">
                  <div className="flex justify-between">
                    <span>Stitching Time:</span>
                    <strong className="text-[#1C1917]">{craft.time}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Expertise Required:</span>
                    <strong className="text-gold-editorial">{craft.difficulty}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Craft Showcase Grid */}
      <section className="py-24 bg-[#FAFAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-gold-editorial text-xs uppercase tracking-[0.3em] font-semibold">
              Artisan Catalog
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-[#1C1917] font-normal">
              Featured Handcrafted Suits
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, 6).map((product) => (
              <ProductCardLuxury
                key={product.id}
                product={product}
                onOpenWhatsAppModal={handleOpenConsultation}
              />
            ))}
          </div>
        </div>
      </section>

      <WhatsAppOrderModal
        isOpen={isWhatsAppModalOpen}
        onClose={() => setIsWhatsAppModalOpen(false)}
        product={selectedProductForModal}
      />
    </main>
  );
}
