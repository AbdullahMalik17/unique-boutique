'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Truck, Shield, Heart } from 'lucide-react';
import Link from 'next/link';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/Button';

export default function HomePage() {
  const featuredProducts = products.filter(p => p.featured && p.inStock).slice(0, 3);

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background with overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-ivory via-cream to-ivory" />
        
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-gold/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-gold font-medium text-sm tracking-widest uppercase mb-4">
              Handcrafted Excellence
            </span>
            
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-charcoal mb-6 leading-tight px-4">
              Traditional Art,<br />
              <span className="text-gold">Modern Elegance</span>
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-8 px-6">
              Exquisite Gota, Mukesh, and Karahi embroidery crafted with love in Bahawalpur. 
              Each piece tells a story of heritage and craftsmanship.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4">
              <Button href="/shop" variant="primary" size="lg">
                Explore the Collection
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button href="/our-craft" variant="outline" size="lg">
                Our Story
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-charcoal/30 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1.5 h-3 bg-charcoal/50 rounded-full mt-2"
            />
          </div>
        </motion.div>
      </section>

      {/* Featured Categories */}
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
              Our Craftsmanship
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Three timeless techniques, each with its own unique beauty and heritage
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Gota Work',
                description: 'Traditional gold and silver ribbon embroidery that adds royal elegance',
                icon: '✨',
                color: 'from-yellow-100 to-ivory',
              },
              {
                name: 'Mukesh Work',
                description: 'Intricate metal thread embroidery creating stunning patterns',
                icon: '💫',
                color: 'from-amber-100 to-ivory',
              },
              {
                name: 'Karahi Work',
                description: 'Raised embroidery with metallic threads for dimensional beauty',
                icon: '⭐',
                color: 'from-orange-100 to-ivory',
              },
            ].map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <Link href={`/shop?category=${category.name.split(' ')[0].toLowerCase()}`}>
                  <div className={`bg-gradient-to-br ${category.color} p-8 rounded-sm hover:shadow-lg transition-all duration-300 h-full`}>
                    <div className="text-6xl mb-4">{category.icon}</div>
                    <h3 className="text-2xl font-serif font-semibold text-charcoal mb-3">
                      {category.name}
                    </h3>
                    <p className="text-gray-600 mb-4">{category.description}</p>
                    <span className="inline-flex items-center text-gold font-medium group-hover:translate-x-2 transition-transform">
                      Shop Now <ArrowRight className="ml-2 w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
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
              Curated Selection
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal mt-2 mb-4">
              Featured Pieces
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover our most exquisite creations, each a masterpiece of traditional artistry
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button href="/shop" variant="primary" size="lg">
              View All Products
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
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
              The Unique Promise
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Quality and authenticity in every stitch
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Sparkles,
                title: 'Handcrafted',
                description: 'Every piece is meticulously hand-embroidered by skilled artisans',
              },
              {
                icon: Truck,
                title: 'Nationwide Delivery',
                description: 'Safe and secure shipping across Pakistan',
              },
              {
                icon: Shield,
                title: 'Quality Guaranteed',
                description: 'Premium fabrics and authentic traditional work',
              },
              {
                icon: Heart,
                title: 'Made with Love',
                description: 'Each creation carries the passion of our craftsmen',
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-6"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-gold/20 rounded-full flex items-center justify-center">
                  <feature.icon className="w-8 h-8 text-gold" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-charcoal mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </motion.div>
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
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Ready to Own a Piece of Art?
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Browse our collection and find the perfect piece that speaks to your soul. 
              Each creation is unique, just like you.
            </p>
            <Button href="/shop" variant="secondary" size="lg">
              Shop the Collection
            </Button>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
