'use client';

import Link from 'next/link';
import { Instagram, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-deep-charcoal text-ivory border-t border-gold/20 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Brand Narrative & Newsletter Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-white/10 pb-16">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs uppercase tracking-[0.3em] font-medium text-gold">The House of Heritage</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ivory">
              Handcrafted in Bahawalpur. <br />
              <span className="italic font-light text-gold-light">Cherished Worldwide.</span>
            </h2>
            <p className="text-sm text-ivory/60 max-w-md leading-relaxed">
              Every garment is a testament to centuries of royal embroidery techniques, merging Gota, Mukesh, and Karahi artistry with contemporary silhouettes.
            </p>
          </div>

          <div className="lg:col-span-6 bg-charcoal/60 p-8 rounded-2xl border border-gold/20 space-y-4">
            <h3 className="font-serif text-xl text-ivory font-medium">Join the Private Atelier Gazette</h3>
            <p className="text-xs text-ivory/60">Receive private previews of new bridal suites, craft stories, and bespoke styling advice.</p>
            <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email address..."
                className="flex-1 bg-deep-charcoal border border-stone/30 rounded-xl px-4 py-3 text-xs text-ivory placeholder-ivory/40 focus:outline-none focus:border-gold"
              />
              <button
                type="submit"
                className="bg-gold hover:bg-gold-light text-deep-charcoal font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-xl transition-all flex items-center gap-1"
              >
                Subscribe <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* 4-Column Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold tracking-tight text-ivory">
              UNIQUE <span className="text-gold italic font-light">BOUTIQUE</span>
            </h3>
            <p className="text-xs text-ivory/60 leading-relaxed">
              Authentic Pakistani luxury formalwear, hand-stitched in the heart of Punjab by master artisans.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-gold">Navigation</h4>
            <ul className="space-y-2.5 text-xs text-ivory/70 font-medium">
              <li>
                <Link href="/shop" className="hover:text-gold transition-colors">
                  Shop All Collections
                </Link>
              </li>
              <li>
                <Link href="/our-craft" className="hover:text-gold transition-colors">
                  Our Craftsmanship
                </Link>
              </li>
              <li>
                <Link href="/orders/track" className="hover:text-gold transition-colors">
                  Track Your Atelier Order
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold transition-colors">
                  Private Consultation
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-gold">Master Crafts</h4>
            <ul className="space-y-2.5 text-xs text-ivory/70 font-medium">
              <li>
                <Link href="/shop?category=gota" className="hover:text-gold transition-colors">
                  Gota Ribbon Artistry
                </Link>
              </li>
              <li>
                <Link href="/shop?category=mukesh" className="hover:text-gold transition-colors">
                  Mukesh Metallic Threading
                </Link>
              </li>
              <li>
                <Link href="/shop?category=karahi" className="hover:text-gold transition-colors">
                  Karahi Dimensional Work
                </Link>
              </li>
              <li>
                <Link href="/shop?category=mixed" className="hover:text-gold transition-colors">
                  Mixed Heritage Techniques
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-gold">Bahawalpur Studio</h4>
            <ul className="space-y-2.5 text-xs text-ivory/70">
              <li className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0" />
                <span>Bahawalpur, Punjab, Pakistan</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <span>+92 323 0723602</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <span>uniqueboutique.pk@gmail.com</span>
              </li>
            </ul>

            <div className="pt-2">
              <a
                href="https://www.instagram.com/uni.queboutique1/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-gold hover:underline font-bold"
              >
                <Instagram className="w-4 h-4" /> Follow @uni.queboutique1
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-ivory/40 gap-4">
          <p>&copy; {new Date().getFullYear()} Unique Boutique. All Rights Reserved.</p>
          <p className="italic">Excellence in Handcrafted Pakistani Fashion</p>
        </div>
      </div>
    </footer>
  );
}
