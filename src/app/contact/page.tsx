'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';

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

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Unique Boutique",
    "image": `${process.env.NEXT_PUBLIC_SITE_URL || 'https://uniqueboutique.pk'}/logo.png`,
    "telephone": "+92-323-0723602",
    "email": "uniqueboutique.pk@gmail.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Bahawalpur",
      "addressRegion": "Punjab",
      "addressCountry": "PK"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "10:00",
        "closes": "19:00"
      }
    ],
    "priceRange": "PKR",
    "url": process.env.NEXT_PUBLIC_SITE_URL || "https://uniqueboutique.pk",
    "sameAs": [
      "https://www.instagram.com/uni.queboutique1/"
    ]
  };

  const [lastSubmission, setLastSubmission] = useState({ name: '', subject: '' });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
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
        // Non-JSON response (e.g. 504 Gateway Timeout or custom proxy error)
        data = {};
      }

      if (!response.ok) {
        throw new Error(
          data.error || `Server responded with status ${response.status}. Please connect via WhatsApp or try again.`
        );
      }

      setLastSubmission({ name: formData.name, subject: formData.subject });
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Scroll to top of form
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
    <main className="min-h-screen pt-20 pb-20 bg-ivory">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-cream to-ivory py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl font-serif font-bold text-charcoal mb-4"
          >
            Get in Touch
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Have questions about our products or need help with your order? We&apos;re here to help.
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
            <div className="bg-white p-8 rounded-sm">
              <h2 className="text-2xl font-serif font-semibold text-charcoal mb-6">
                Send us a Message
              </h2>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-charcoal mb-2">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Thank you for reaching out. We have received your message and will get back to you within 24 hours.
                  </p>
                  
                  <div className="space-y-3">
                    <a
                      href={`https://wa.me/923230723602?text=${encodeURIComponent(`Hi Unique Boutique! My name is ${lastSubmission.name}. I just sent a message via your website regarding "${lastSubmission.subject}".`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-full bg-green-500 text-white font-medium px-6 py-3 rounded-md hover:bg-green-600 transition-colors"
                    >
                      <MessageCircle className="w-5 h-5 mr-2" />
                      Notify us on WhatsApp
                    </a>
                    
                    <Button 
                      variant="outline" 
                      onClick={() => setSubmitted(false)}
                      className="w-full"
                    >
                      Send another message
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-md text-sm space-y-3">
                      <div className="flex items-start gap-2.5">
                        <AlertCircle className="w-5 h-5 flex-shrink-0 text-red-500 mt-0.5" />
                        <span className="leading-relaxed">{error}</span>
                      </div>
                      <div className="pt-2 border-t border-red-200/60 flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs text-red-600 font-medium">Need immediate assistance?</span>
                        <a
                          href={`https://wa.me/923230723602?text=${encodeURIComponent(`Assalam-o-Alaikum! My name is ${formData.name || 'a client'}. I would like to inquire about: "${formData.subject || 'your collection'}". Message: ${formData.message || ''}`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-700 hover:text-green-800 bg-green-100 hover:bg-green-200 px-3 py-1.5 rounded transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          Chat on WhatsApp Concierge
                        </a>
                      </div>
                    </div>
                  )}
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold"
                      placeholder="Ali Khan"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold"
                      placeholder="ali@example.com"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold"
                      placeholder="Order Inquiry"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={5}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold"
                      placeholder="How can we help you?"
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

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-2xl font-serif font-semibold text-charcoal mb-6">
                Contact Information
              </h2>
              <p className="text-gray-600 mb-8">
                Reach out to us through any of these channels. We typically respond within 
                24 hours during business days.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-charcoal mb-1">Email</h3>
                  <a href="mailto:uniqueboutique.pk@gmail.com" className="text-gray-600 hover:text-gold transition-colors">
                    uniqueboutique.pk@gmail.com
                  </a>
                  <p className="text-sm text-gray-500 mt-1">For general inquiries</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-charcoal mb-1">Phone / WhatsApp</h3>
                  <a href="tel:03230723602" className="text-gray-600 hover:text-gold transition-colors">
                    0323 0723602
                  </a>
                  <p className="text-sm text-gray-500 mt-1">Mon - Sat, 10 AM - 7 PM PKT</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-charcoal mb-1">Location</h3>
                  <p className="text-gray-600">Bahawalpur, Punjab, Pakistan</p>
                  <p className="text-sm text-gray-500 mt-1">Visit by appointment only</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-charcoal mb-1">Business Hours</h3>
                  <p className="text-gray-600">Monday - Saturday: 10:00 AM - 7:00 PM</p>
                  <p className="text-gray-600">Sunday: Closed</p>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-sm text-ivory">
              <div className="flex items-center space-x-3 mb-4">
                <MessageCircle className="w-8 h-8" />
                <h3 className="font-serif font-semibold text-lg">Chat on WhatsApp</h3>
              </div>
              <p className="text-green-50 mb-4">
                Get quick responses to your queries on WhatsApp. We usually reply within an hour 
                during business hours.
              </p>
              <a
                href="https://wa.me/923230723602"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-white text-green-600 font-medium px-6 py-3 rounded-md hover:bg-green-50 transition-colors"
              >
                Start WhatsApp Chat
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
