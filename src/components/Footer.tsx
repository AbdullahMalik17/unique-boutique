'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Instagram, Facebook, Mail, Phone, MapPin, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/components/ui/Toast';
import { WHATSAPP_DISPLAY } from '@/lib/site';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { showToast } = useToast();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    showToast(
      'Welcome to the Atelier Gazette',
      `Your email (${email.trim()}) is now registered for private Bahawalpur collection previews.`
    );
    setEmail('');
  };

  return (
    <footer className="bg-[#141210] text-[#FAF8F5] border-t border-[#D4AF37]/25 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Brand Narrative & Gazette Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-white/10 pb-14">
          <div className="lg:col-span-6 space-y-3.5">
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#FAF8F5]">
              Handcrafted in Bahawalpur.{' '}
              <span className="italic font-light text-[#F3E5AB]">Cherished Worldwide.</span>
            </h2>
            <p className="text-sm text-[#B8AFA2] max-w-[52ch] leading-relaxed">
              Every garment honors centuries of royal Bahawalpur embroidery—merging Gota Patti, Mukesh badla wire, and Karahi artistry with modern heirloom silhouettes.
            </p>
          </div>

          <div className="lg:col-span-6 bg-[#1C1917] p-7 sm:p-8 rounded-sm border border-[#D4AF37]/25 space-y-4">
            <h3 className="font-serif text-xl text-[#FAF8F5] font-normal">
              Subscribe to the Private Atelier Gazette
            </h3>
            <p className="text-xs text-[#B8AFA2]">
              Receive early access to seasonal bridal suites, small-vat dye releases, and trunk show notes.
            </p>
            {subscribed ? (
              <div
                role="status"
                className="flex items-center gap-2.5 text-xs text-[#F3E5AB] bg-[#24201D] border border-[#D4AF37]/35 px-4 py-3.5 rounded-sm"
              >
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] flex-shrink-0" aria-hidden="true" />
                <span>
                  Thank you for joining our private list. You will receive our next Bahawalpur lookbook release.
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5">
                <label htmlFor="atelier-gazette-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="atelier-gazette-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  className="flex-1 bg-[#141210] border border-[#E2D9C8]/30 rounded-sm px-4 py-3 text-base sm:text-xs text-[#FAF8F5] placeholder-[#B8AFA2]/70 focus:outline-none focus:border-[#D4AF37]"
                />
                <button
                  type="submit"
                  className="atelier-press bg-[#D4AF37] hover:bg-[#F3E5AB] text-[#1C1917] font-semibold text-xs uppercase tracking-wider px-6 py-3 min-h-[44px] rounded-sm flex items-center justify-center gap-1.5"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* 4-Column Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-11 h-11 rounded-full overflow-hidden border border-[#D4AF37]/55 flex-shrink-0">
                <Image
                  src="/icon-192.png"
                  alt="Unique Boutique Official Emblem"
                  fill
                  className="object-cover"
                  sizes="44px"
                />
              </div>
              <div>
                <span className="text-lg font-serif font-semibold tracking-tight text-[#FAF8F5] group-hover:text-[#F3E5AB] transition-colors block">
                  UNIQUE <span className="text-[#D4AF37] italic font-light">BOUTIQUE</span>
                </span>
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#B8AFA2] block">
                  Est. 1998 • Bahawalpur
                </span>
              </div>
            </Link>
            <p className="text-xs text-[#B8AFA2] leading-relaxed">
              Authentic Pakistani bridal and formal couture, hand-worked in Punjab with COD, JazzCash, Easypaisa, Card, and insured worldwide DHL Express delivery.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#F3E5AB]">
              Atelier Directory
            </h3>
            <ul className="space-y-2.5 text-xs text-[#E2D9C8]">
              <li>
                <Link href="/shop" className="hover:text-[#F3E5AB] transition-colors">
                  Shop All Collections
                </Link>
              </li>
              <li>
                <Link href="/#bespoke-configurator" className="hover:text-[#F3E5AB] transition-colors">
                  Bespoke Dyeing &amp; Sizing Studio
                </Link>
              </li>
              <li>
                <Link href="/our-craft" className="hover:text-[#F3E5AB] transition-colors">
                  Our Bahawalpur Heritage
                </Link>
              </li>
              <li>
                <Link href="/orders/track" className="hover:text-[#F3E5AB] transition-colors">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#F3E5AB] transition-colors">
                  Private Consultation
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#F3E5AB]">
              Signature Crafts
            </h3>
            <ul className="space-y-2.5 text-xs text-[#E2D9C8]">
              <li>
                <Link href="/shop?category=mukesh" className="hover:text-[#F3E5AB] transition-colors">
                  Mukesh Badla Wirework
                </Link>
              </li>
              <li>
                <Link href="/shop?category=gota" className="hover:text-[#F3E5AB] transition-colors">
                  Pure 80g Chiffon Gota Patti
                </Link>
              </li>
              <li>
                <Link href="/shop?category=karahi" className="hover:text-[#F3E5AB] transition-colors">
                  Fine Karahi &amp; Zardozi
                </Link>
              </li>
              <li>
                <Link href="/shop?category=mixed" className="hover:text-[#F3E5AB] transition-colors">
                  Mixed Heritage Couture
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#F3E5AB]">
              Bahawalpur Studio
            </h3>
            <ul className="space-y-2.5 text-xs text-[#E2D9C8]">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#D4AF37] flex-shrink-0" aria-hidden="true" />
                <span>Bahawalpur, Punjab, Pakistan</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D4AF37] flex-shrink-0" aria-hidden="true" />
                <a href="tel:+923230723602" className="hover:text-[#F3E5AB] transition-colors">
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#D4AF37] flex-shrink-0" aria-hidden="true" />
                <a
                  href="mailto:uniqueboutique.pk@gmail.com"
                  className="hover:text-[#F3E5AB] transition-colors break-all"
                >
                  uniqueboutique.pk@gmail.com
                </a>
              </li>
            </ul>

            <div className="pt-2 space-y-2">
              <a
                href="https://www.instagram.com/uni.queboutique1/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#F3E5AB] hover:text-white transition-colors font-semibold"
              >
                <Instagram className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                <span>@uni.queboutique1</span>
              </a>
              <a
                href="https://www.facebook.com/share/1HpwNo9Le5/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#E2D9C8] hover:text-[#F3E5AB] transition-colors font-medium"
              >
                <Facebook className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                <span>Official Facebook Page</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Payment Assurance Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#B8AFA2] gap-4">
          <p>&copy; {new Date().getFullYear()} Unique Boutique Bahawalpur. All Rights Reserved.</p>
          <p>COD • JazzCash • Easypaisa • Card • Insured Global DHL Express</p>
        </div>
      </div>
    </footer>
  );
}
