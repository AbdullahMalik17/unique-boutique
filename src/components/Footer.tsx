import Link from 'next/link';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-deep-charcoal text-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold">
              Unique<span className="text-gold">Boutique</span>
            </h3>
            <p className="text-sm text-gray-300">
              Handcrafted traditional embroidery with modern elegance. Each piece tells a story of heritage and craftsmanship.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-serif font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/shop" className="text-gray-300 hover:text-gold transition-colors">
                  Shop Collection
                </Link>
              </li>
              <li>
                <Link href="/our-craft" className="text-gray-300 hover:text-gold transition-colors">
                  Our Craft
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-gold transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/orders/track" className="text-gray-300 hover:text-gold transition-colors">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="text-gray-300 hover:text-gold transition-colors">
                  Shipping Info
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-lg font-serif font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/shop?category=gota" className="text-gray-300 hover:text-gold transition-colors">
                  Gota Work
                </Link>
              </li>
              <li>
                <Link href="/shop?category=mukesh" className="text-gray-300 hover:text-gold transition-colors">
                  Mukesh Work
                </Link>
              </li>
              <li>
                <Link href="/shop?category=karahi" className="text-gray-300 hover:text-gold transition-colors">
                  Karahi Work
                </Link>
              </li>
              <li>
                <Link href="/shop?category=mixed" className="text-gray-300 hover:text-gold transition-colors">
                  Mixed Techniques
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-serif font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-gold" />
                <span>Bahawalpur, Pakistan</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-gold" />
                <span>0323 0723602</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-gold" />
                <span>uniqueboutique.pk@gmail.com</span>
              </li>
            </ul>

            {/* Social Media */}
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-gray-300 hover:text-gold transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/uni.queboutique1/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-gold transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-gold transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Unique Boutique. All rights reserved.</p>
          <p className="mt-2">Crafted with ❤️ in Pakistan</p>
        </div>
      </div>
    </footer>
  );
}
