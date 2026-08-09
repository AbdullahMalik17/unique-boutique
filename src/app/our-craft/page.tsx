'use client';

import { motion } from 'framer-motion';
import { Heart, MapPin, Award, Users, Sparkles, Clock } from 'lucide-react';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';

export default function OurCraftPage() {
  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-cream via-ivory to-cream py-20 md:py-32">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-64 h-64 bg-gold rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold font-medium text-sm tracking-widest uppercase">
              Our Story
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-charcoal mt-4 mb-6">
              Crafted with Heritage,<br />
              <span className="text-gold">Worn with Pride</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Every stitch tells a story of tradition, every pattern carries the legacy of Bahawalpur&apos;s 
              rich craftsmanship heritage.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Journey */}
      <section className="py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-gradient-to-br from-cream to-ivory p-8 md:p-12 rounded-sm">
                <div className="text-6xl mb-6">🏛️</div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-charcoal mb-6">
                  From Bahawalpur&apos;s Markets to Your Wardrobe
                </h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Our journey begins in the bustling markets of Bahawalpur, where the air is filled 
                  with the rich heritage of centuries-old craftsmanship. We personally source the 
                  finest unstitched fabrics, selecting each one for its quality, texture, and 
                  ability to showcase the intricate embroidery work.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  What started as a passion for preserving traditional art forms has grown into a 
                  mission to bring authentic, handcrafted embroidery to discerning customers who 
                  appreciate the beauty of handmade excellence.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-charcoal mb-2">
                    Sourced from Bahawalpur
                  </h3>
                  <p className="text-gray-600">
                    We personally visit the markets to select premium fabrics that meet our 
                    exacting standards for quality and authenticity.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-charcoal mb-2">
                    Master Artisans
                  </h3>
                  <p className="text-gray-600">
                    Our skilled craftsmen have inherited techniques passed down through 
                    generations, ensuring authentic traditional work in every piece.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Heart className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-charcoal mb-2">
                    Handcrafted with Love
                  </h3>
                  <p className="text-gray-600">
                    Each piece undergoes meticulous hand-embroidery, taking hours of dedicated 
                    work to create the intricate patterns you see.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Craftsmanship Techniques */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-gold font-medium text-sm tracking-widest uppercase">
              Traditional Techniques
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal mt-2 mb-4">
              The Art Behind the Craft
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Three distinct embroidery styles, each with its own unique heritage and beauty
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '✨',
                name: 'Gota Work',
                description: 'An ancient art form where gold and silver ribbons are meticulously appliquéd onto fabric to create stunning patterns. Our artisans skillfully cut, fold, and stitch each piece of gota, creating designs that shimmer with royal elegance.',
                time: '20 to 30 days per piece',
                difficulty: 'Advanced',
              },
              {
                icon: '💫',
                name: 'Mukesh Work',
                description: 'A delicate technique using fine metal threads to create intricate embroidery patterns. The mukesh threads are woven through the fabric with precision, resulting in designs that catch light beautifully and add sophistication to any garment.',
                time: '30 to 60 days per piece',
                difficulty: 'Expert',
              },
              {
                icon: '⭐',
                name: 'Karahi Work',
                description: 'A raised embroidery technique that creates dimensional patterns using metallic threads. The karahi method involves building up layers of stitching to create texture and depth, resulting in truly three-dimensional artwork.',
                time: '15 to 25 per piece',
                difficulty: 'Advanced',
              },
            ].map((technique, index) => (
              <motion.div
                key={technique.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-ivory p-8 rounded-sm"
              >
                <div className="text-5xl mb-4">{technique.icon}</div>
                <h3 className="text-2xl font-serif font-semibold text-charcoal mb-4">
                  {technique.name}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {technique.description}
                </p>
                <div className="space-y-2 pt-4 border-t">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500 flex items-center">
                      <Clock className="w-4 h-4 mr-2" />
                      Time Required
                    </span>
                    <span className="font-medium text-charcoal">{technique.time}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500 flex items-center">
                      <Award className="w-4 h-4 mr-2" />
                      Skill Level
                    </span>
                    <span className="font-medium text-charcoal">{technique.difficulty}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal mb-4">
              From Fabric to Masterpiece
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The journey of creating each piece involves careful attention at every step
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Fabric Selection',
                description: 'Handpicking premium quality fabrics from Bahawalpur\'s finest markets',
                icon: '🧵',
              },
              {
                step: '02',
                title: 'Design Planning',
                description: 'Creating intricate patterns that honor traditional motifs',
                icon: '✏️',
              },
              {
                step: '03',
                title: 'Hand Embroidery',
                description: 'Skilled artisans bring designs to life with meticulous handwork',
                icon: '🪡',
              },
              {
                step: '04',
                title: 'Quality Check',
                description: 'Final inspection to ensure every stitch meets our standards',
                icon: '✅',
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center relative"
              >
                {index < 3 && (
                  <div className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-gold/50 to-transparent" />
                )}
                <div className="relative z-10">
                  <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-gold/20 to-cream rounded-full flex items-center justify-center">
                    <span className="text-4xl">{item.icon}</span>
                  </div>
                  <div className="text-gold font-bold text-sm mb-2">Step {item.step}</div>
                  <h3 className="font-serif text-xl font-semibold text-charcoal mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Craft Products */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-gold font-medium text-sm tracking-widest uppercase">
              Craft Showcase
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal mt-2 mb-4">
              Highlights from Our Artisan Collection
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Curated selection of handcrafted outfits with real rates and detailed craft descriptions.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, 6).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-charcoal to-deep-charcoal text-ivory">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Sparkles className="w-12 h-12 mx-auto mb-6 text-gold" />
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Own a Piece of Tradition
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Each creation from Unique Boutique carries the soul of Pakistani craftsmanship. 
              Discover the perfect piece that speaks to your heritage and style.
            </p>
            <a href="/shop">
              <span className="inline-flex items-center px-8 py-4 bg-gold text-charcoal font-medium text-lg hover:bg-yellow-500 transition-colors">
                Explore the Collection
              </span>
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
