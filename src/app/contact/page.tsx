'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Instagram,
  Facebook,
  ExternalLink,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SITE_URL } from '@/lib/site';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastSubmission, setLastSubmission] = useState({ name: '', subject: '' });

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Unique Boutique',
    image: `${SITE_URL}/og-image.jpg`,
    telephone: '+92-323-0723602',
    email: 'uniqueboutique.pk@gmail.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bahawalpur',
      addressRegion: 'Punjab',
      addressCountry: 'PK',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '10:00',
        closes: '19:00',
      },
    ],
    priceRange: 'PKR',
    url: SITE_URL,
    sameAs: [
      'https://www.instagram.com/uni.queboutique1/',
      'https://www.facebook.com/share/1HpwNo9Le5/',
    ],
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      let data: any = {};
      try {
        data = await response.json();
      } catch {
        data = {};
      }

      if (!response.ok) {
        throw new Error(
          data.error ||
            `Server responded with status ${response.status}. Please connect via WhatsApp or try again.`
        );
      }

      setLastSubmission({ name: formData.name, subject: formData.subject });
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });

      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: any) {
      const raw = String(err?.message || '');
      const friendlyMsg = raw.toLowerCase().includes('fetch')
        ? 'Could not connect to the server at this moment. You can reach out directly via WhatsApp (+92 323 0723602) or try submitting again.'
        : raw || 'Something went wrong while sending your inquiry. Please try again.';
      setError(friendlyMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen pt-12 pb-20 bg-[#FAFAF9]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      {/* Hero Section */}
      <section className="bg-[#FAF8F5] py-16 border-b border-[#E2D9C8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="text-gold-editorial text-xs uppercase tracking-[0.3em] font-semibold">
            Private Atelier Concierge
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-serif font-normal text-[#1C1917]"
          >
            Get in Touch
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-sm sm:text-base text-muted-on-light max-w-2xl mx-auto"
          >
            Inquire about bespoke bridal commissions, custom Pantone dyeing, or international DHL Express shipping.
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white p-8 rounded-sm border border-[#E2D9C8] shadow-sm">
              <h2 className="text-2xl font-serif font-semibold text-[#1C1917] mb-6">
                Send Us a Message
              </h2>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-[#1C1917] mb-2">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-muted-on-light text-sm mb-6">
                    Thank you for reaching out. We have received your message and will respond within 24 hours.
                  </p>

                  <div className="space-y-3">
                    <a
                      href={`https://wa.me/923230723602?text=${encodeURIComponent(
                        `Assalam-o-Alaikum Unique Boutique! My name is ${lastSubmission.name}. I just sent a message via your website regarding "${lastSubmission.subject}".`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-full bg-[#1C1917] text-[#FAFAF9] border border-[#D4AF37] font-semibold text-xs uppercase tracking-wider px-6 py-3.5 rounded-sm hover:bg-[#D4AF37] hover:text-[#1C1917] transition-[background-color,color]"
                    >
                      <MessageCircle className="w-4 h-4 mr-2 text-[#D4AF37]" />
                      Notify Us on WhatsApp
                    </a>

                    <Button
                      variant="outline"
                      onClick={() => setSubmitted(false)}
                      className="w-full"
                    >
                      Send Another Message
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-sm text-sm space-y-3">
                      <div className="flex items-start gap-2.5">
                        <AlertCircle className="w-5 h-5 flex-shrink-0 text-red-500 mt-0.5" />
                        <span className="leading-relaxed">{error}</span>
                      </div>
                      <div className="pt-2 border-t border-red-200/60 flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs text-red-600 font-medium">
                          Need immediate assistance?
                        </span>
                        <a
                          href={`https://wa.me/923230723602?text=${encodeURIComponent(
                            `Assalam-o-Alaikum! My name is ${formData.name || 'a client'}. I would like to inquire about: "${formData.subject || 'your collection'}". Message: ${formData.message || ''}`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-700 hover:text-green-800 bg-green-100 hover:bg-green-200 px-3 py-1.5 rounded-sm transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          Chat on WhatsApp Concierge
                        </a>
                      </div>
                    </div>
                  )}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1917] mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-[#E2D9C8] rounded-sm text-sm focus:outline-none focus:border-[#D4AF37]"
                      placeholder="Ayesha Khan"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1917] mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-[#E2D9C8] rounded-sm text-sm focus:outline-none focus:border-[#D4AF37]"
                      placeholder="ayesha@example.com"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1917] mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-[#E2D9C8] rounded-sm text-sm focus:outline-none focus:border-[#D4AF37]"
                      placeholder="Bespoke Bridal / Order Inquiry"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1917] mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={5}
                      className="w-full px-4 py-3 border border-[#E2D9C8] rounded-sm text-sm focus:outline-none focus:border-[#D4AF37]"
                      placeholder="Tell us about your ceremony date, preferred craft, or custom measurements..."
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Contact Information & Social Channels */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-2xl font-serif font-semibold text-[#1C1917] mb-3">
                Bahawalpur Digital Atelier
              </h2>
              <p className="text-sm text-muted-on-light">
                Reach out to our master artisans and styling concierge through any of our official channels below.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start space-x-3.5 p-4 bg-white border border-[#E2D9C8] rounded-sm">
                <div className="w-10 h-10 bg-[#D4AF37]/15 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-gold-editorial" />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-[#1C1917] text-sm">
                    Phone / WhatsApp
                  </h3>
                  <a
                    href="tel:+923230723602"
                    className="text-xs text-[#1C1917] hover:text-gold-editorial transition-colors font-semibold block mt-0.5"
                  >
                    +92 323 0723602
                  </a>
                  <p className="text-[11px] text-muted-on-light mt-0.5">Mon – Sat, 10 AM – 7 PM PKT</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5 p-4 bg-white border border-[#E2D9C8] rounded-sm">
                <div className="w-10 h-10 bg-[#D4AF37]/15 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-gold-editorial" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-serif font-semibold text-[#1C1917] text-sm">Email</h3>
                  <a
                    href="mailto:uniqueboutique.pk@gmail.com"
                    className="text-xs text-[#1C1917] hover:text-gold-editorial transition-colors font-medium truncate block mt-0.5"
                  >
                    uniqueboutique.pk@gmail.com
                  </a>
                  <p className="text-[11px] text-muted-on-light mt-0.5">24-hour concierge reply</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5 p-4 bg-white border border-[#E2D9C8] rounded-sm">
                <div className="w-10 h-10 bg-[#D4AF37]/15 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-gold-editorial" />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-[#1C1917] text-sm">Location</h3>
                  <p className="text-xs text-[#1C1917] mt-0.5">Bahawalpur, Punjab, Pakistan</p>
                  <p className="text-[11px] text-muted-on-light mt-0.5">Studio visits by appointment</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5 p-4 bg-white border border-[#E2D9C8] rounded-sm">
                <div className="w-10 h-10 bg-[#D4AF37]/15 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-gold-editorial" />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-[#1C1917] text-sm">Atelier Hours</h3>
                  <p className="text-xs text-[#1C1917] mt-0.5">Mon – Sat: 10:00 AM – 7:00 PM</p>
                  <p className="text-[11px] text-muted-on-light mt-0.5">Worldwide online support</p>
                </div>
              </div>
            </div>

            {/* Official Social Channels (Instagram & Facebook) */}
            <div className="p-6 bg-white border border-[#E2D9C8] rounded-sm space-y-4 shadow-sm">
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-[0.25em] text-gold-editorial font-bold">
                  Official Social Presence
                </span>
                <h3 className="font-serif text-xl text-[#1C1917] font-semibold">
                  Follow Unique Boutique Online
                </h3>
                <p className="text-xs text-muted-on-light">
                  View daily reels of our Mukesh, Gota Patti, and Karahi creations or message us on Instagram and Facebook.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="https://www.instagram.com/uni.queboutique1/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 bg-[#FAFAF9] border border-[#E2D9C8] hover:border-[#D4AF37] rounded-sm flex items-center justify-between group transition-[border-color]"
                >
                  <div className="flex items-center gap-2.5">
                    <Instagram className="w-5 h-5 text-gold-editorial" />
                    <div>
                      <span className="text-xs font-bold text-[#1C1917] block group-hover:text-gold-editorial transition-colors">
                        Instagram
                      </span>
                      <span className="text-[11px] text-muted-on-light">@uni.queboutique1</span>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-muted-on-light group-hover:text-gold-editorial" />
                </a>

                <a
                  href="https://www.facebook.com/share/1HpwNo9Le5/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 bg-[#FAFAF9] border border-[#E2D9C8] hover:border-[#D4AF37] rounded-sm flex items-center justify-between group transition-[border-color]"
                >
                  <div className="flex items-center gap-2.5">
                    <Facebook className="w-5 h-5 text-gold-editorial" />
                    <div>
                      <span className="text-xs font-bold text-[#1C1917] block group-hover:text-gold-editorial transition-colors">
                        Facebook Page
                      </span>
                      <span className="text-[11px] text-muted-on-light">Unique Boutique Official</span>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-muted-on-light group-hover:text-gold-editorial" />
                </a>
              </div>
            </div>

            {/* Luxury WhatsApp Concierge Card */}
            <div className="bg-[#1C1917] p-7 rounded-sm text-[#FAFAF9] border border-[#D4AF37]/40 shadow-luxury space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-lg text-[#FAFAF9]">
                    Direct WhatsApp VIP Desk
                  </h3>
                  <span className="text-[10px] uppercase tracking-widest text-[#D4AF37]">
                    Instant 1-on-1 Master Tailor Consultation
                  </span>
                </div>
              </div>
              <p className="text-xs text-[#E2D9C8]/80 leading-relaxed">
                Get immediate responses on custom measurements, Pantone fabric dyeing, and bridal dispatch timelines.
              </p>
              <a
                href="https://wa.me/923230723602?text=Assalam-o-Alaikum%20Unique%20Boutique!%20I%20would%20like%20to%20inquire%20about%20your%20handcrafted%20collections."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#D4AF37] text-[#1C1917] font-bold text-xs uppercase tracking-[0.18em] px-6 py-3.5 rounded-sm hover:bg-[#F3E5AB] transition-[background-color]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Start WhatsApp Consultation</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
