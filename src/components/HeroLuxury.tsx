'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { WhatsAppHairlineIcon } from '@/components/AtelierIcons';

interface HeroLuxuryProps {
  onOpenConsultation?: () => void;
}

export function HeroLuxury({ onOpenConsultation }: HeroLuxuryProps) {
  const handleWhatsAppConsultation = () => {
    if (onOpenConsultation) {
      onOpenConsultation();
      return;
    }

    const phone = '923230723602';
    const text = encodeURIComponent(
      'Assalam-o-Alaikum! I am visiting Unique Boutique in Bahawalpur and would like to discuss a bridal or formal ensemble.'
    );
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="relative overflow-hidden bg-[#1C1917] text-[#FAFAF9]">
      <div className="mx-auto grid min-h-[88svh] max-w-7xl grid-cols-1 items-center px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="relative order-1 -mx-4 h-[38svh] min-h-[260px] sm:-mx-6 lg:order-2 lg:mx-0 lg:h-[78svh] lg:min-h-[620px]">
          <Image
            src="/products/image1.png"
            alt="Silver and gold Mukesh embroidery on tissue silk"
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 1023px) 100vw, 52vw"
            placeholder="blur"
            blurDataURL="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Crect width='8' height='8' fill='%23483a2e'/%3E%3C/svg%3E"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C1917]/35 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#1C1917]/25 lg:via-transparent lg:to-transparent"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="relative order-2 -mt-7 space-y-6 bg-[#1C1917] pb-10 pt-5 sm:space-y-7 lg:order-1 lg:mx-0 lg:my-0 lg:max-w-xl lg:bg-transparent lg:py-16"
        >
          <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.28em] text-[#F3E5AB] sm:text-xs">
            <span className="h-px w-8 bg-[#D4AF37]" aria-hidden="true" />
            Bahawalpur · Est. 1998
          </p>

          <div className="space-y-4">
            <h1 className="max-w-2xl font-serif text-4xl font-normal leading-[1.05] tracking-tight text-[#FAFAF9] sm:text-6xl lg:text-7xl">
              Hand-embroidered
              <span className="mt-1 block italic font-light text-[#F3E5AB]">
                couture from Bahawalpur
              </span>
            </h1>
            <p className="max-w-xl text-sm font-light leading-relaxed text-[#E2D9C8] sm:text-base">
              Explore Gota Patti, Mukesh and Karahi ensembles, or begin a made-to-measure bridal
              commission with our WhatsApp concierge.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/shop"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-[#D4AF37] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#1C1917] transition-[background-color,transform] duration-200 ease-out hover:bg-[#F3E5AB] active:scale-[0.96]"
            >
              Explore Bridal Ensembles
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={handleWhatsAppConsultation}
              className="inline-flex min-h-12 items-center justify-center gap-2 border border-[#D4AF37]/70 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FAFAF9] transition-[background-color,border-color,transform] duration-200 ease-out hover:border-[#D4AF37] hover:bg-white/5 active:scale-[0.96]"
            >
              <WhatsAppHairlineIcon className="h-4 w-4 text-[#F3E5AB]" aria-hidden="true" />
              <span>WhatsApp Master Concierge</span>
              <span className="sr-only">at +92 323 0723602</span>
            </button>
          </div>

          <div className="grid gap-2 border-t border-[#D4AF37]/30 pt-4 text-[10px] leading-relaxed text-[#E2D9C8] sm:grid-cols-3 sm:gap-4 sm:text-[11px]">
            <p>
              <span className="block font-medium uppercase tracking-[0.12em] text-[#FAFAF9]">
                Payment
              </span>
              COD · JazzCash · Easypaisa · Card
            </p>
            <p>
              <span className="block font-medium uppercase tracking-[0.12em] text-[#FAFAF9]">
                Worldwide delivery
              </span>
              Insured DHL / FedEx; UK/USA transit typically 5–7 business days after artisan dispatch
            </p>
            <p>
              <span className="block font-medium uppercase tracking-[0.12em] text-[#FAFAF9]">
                Custom color
              </span>
              Physical Pantone strike-offs before embroidery
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
