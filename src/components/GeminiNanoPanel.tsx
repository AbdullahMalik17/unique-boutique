'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import * as Dialog from '@radix-ui/react-dialog';
import {
  Sparkles,
  Send,
  X,
  Bot,
  ShoppingBag,
  ChevronRight,
  RefreshCw,
} from 'lucide-react';
import { useGeminiNano } from '@/hooks/useGeminiNano';
import { useCart } from '@/contexts/CartContext';
import { useCurrency } from '@/contexts/CurrencyContext';
import { useToast } from '@/components/ui/Toast';
import { CraftMonogram, WhatsAppHairlineIcon } from '@/components/AtelierIcons';

export default function GeminiNanoPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { askGemini, retryMessage, loading, chatHistory, clearHistory } = useGeminiNano();

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  }, [shouldReduceMotion]);

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, loading, scrollToBottom]);

  // Focus the composer when the dialog opens.
  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 0);
    return () => clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    const handleOpenStylist = (e: any) => {
      setIsOpen(true);
      if (e?.detail?.prompt) {
        askGemini(e.detail.prompt, {
          lastViewed: typeof window !== 'undefined' ? window.location.pathname : '/',
        });
      }
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('open-ai-stylist', handleOpenStylist);
      return () => window.removeEventListener('open-ai-stylist', handleOpenStylist);
    }
  }, [askGemini]);

  const handleSend = async () => {
    if (!message.trim() || loading) return;

    const userMessage = message;
    setMessage('');

    await askGemini(userMessage, {
      lastViewed: typeof window !== 'undefined' ? window.location.pathname : '/',
    });
  };

  const handleQuickReply = async (reply: string) => {
    if (loading) return;
    if (reply.toLowerCase().includes('whatsapp')) {
      const phone = '923230723602';
      const text = encodeURIComponent(
        'Assalam-o-Alaikum! I would like to consult with Unique Boutique about your handcrafted collections.'
      );
      window.open(`https://wa.me/${phone}?text=${text}`, '_blank', 'noopener,noreferrer');
      return;
    }
    await askGemini(reply, {
      lastViewed: typeof window !== 'undefined' ? window.location.pathname : '/',
    });
  };

  const handleReset = () => {
    clearHistory();
    setMessage('');
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
      <>
        {isOpen && (
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-40 bg-black/45 backdrop-blur-[2px] sm:hidden" />
            <Dialog.Content asChild>
              <motion.div
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', duration: 0.35, bounce: 0 }}
                className="fixed bottom-20 right-4 z-50 flex h-[min(560px,calc(100dvh-7.5rem))] w-[calc(100vw-2rem)] max-w-[400px] flex-col overflow-hidden rounded-sm border border-[#D4AF37]/40 bg-[#141210] shadow-[0_20px_60px_rgba(0,0,0,0.65)] sm:bottom-24 sm:right-6"
              >
              {/* Header */}
              <div className="bg-[#1C1917] px-4 py-3.5 text-[#D4AF37] flex items-center justify-between flex-shrink-0 border-b border-[#D4AF37]/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#D4AF37]/10 rounded-sm border border-[#D4AF37]/35 flex items-center justify-center">
                    <Bot className="w-5 h-5 text-[#D4AF37]" aria-hidden="true" />
                  </div>
                  <div>
                    <Dialog.Title className="font-serif font-bold text-sm text-[#FAFAF9] uppercase tracking-wider">
                      Atelier AI Stylist
                    </Dialog.Title>
                    <Dialog.Description className="text-[10px] text-[#E2D9C8]/80 flex items-center gap-1.5 font-medium uppercase tracking-widest">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" aria-hidden="true" />
                      Bahawalpur Live Concierge
                    </Dialog.Description>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="flex min-h-11 min-w-11 items-center justify-center rounded-sm border border-transparent p-2 text-[#E2D9C8]/80 transition-colors hover:border-[#D4AF37]/30 hover:bg-[#D4AF37]/15 hover:text-[#D4AF37] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                    title="Reset conversation"
                    aria-label="Reset conversation"
                  >
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      className="flex min-h-11 items-center gap-1 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] transition-[background-color,color] hover:bg-[#D4AF37] hover:text-[#1C1917] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                      title="Close AI Stylist"
                      aria-label="Close AI Stylist"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Close</span>
                    </button>
                  </Dialog.Close>
                </div>
              </div>

              {/* Chat Area */}
              <div
                role="log"
                aria-live="polite"
                aria-label="Conversation with Atelier AI Stylist"
                className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#141210] scrollbar-thin"
              >
                {chatHistory.length === 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-6 px-2 space-y-4"
                  >
                    <div className="relative w-14 h-14 bg-[#1C1917] border border-[#D4AF37]/40 rounded-full mx-auto flex items-center justify-center shadow-gold-subtle overflow-hidden">
                      <Image
                        src="/icon-192.png"
                        alt="Unique Boutique Seal"
                        fill
                        className="object-cover"
                        sizes="56px"
                      />
                    </div>
                    <div className="space-y-1">
                      <p className="text-[#FAFAF9] text-lg font-serif italic">
                        Assalam-o-Alaikum &amp; Welcome
                      </p>
                      <p className="text-[#E2D9C8]/60 text-[11px] uppercase tracking-[0.2em]">
                        Bahawalpur Haute Couture Styling Desk
                      </p>
                    </div>
                    <p className="text-xs text-[#E2D9C8]/80 leading-relaxed max-w-xs mx-auto">
                      Ask me for outfit recommendations by ceremony, budget, fabric, custom Pantone dyeing, or international DHL shipping.
                    </p>
                    <div className="flex flex-wrap gap-1.5 justify-center pt-1">
                      {[
                        'Bridal Barat under 60k PKR',
                        'Mukesh masterpieces',
                        'Gota Artistry',
                        'Show Fine Karahi Work',
                        'Luxury on a Budget',
                        'UK Diaspora Wedding Delivery Timeline',
                      ].map((chip) => (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => handleQuickReply(chip)}
                          disabled={loading}
                          className="min-h-11 border border-[#D4AF37]/25 bg-[#1C1917] px-3 py-2 text-left text-[10px] font-semibold uppercase tracking-wider text-[#F3E5AB] transition-[background-color,border-color] hover:border-[#D4AF37] hover:bg-[#D4AF37]/15 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E5AB]"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                <AnimatePresence>
                  {chatHistory.map((chat) => (
                    <motion.div
                      key={chat.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className={`flex ${chat.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      {chat.role === 'user' ? (
                        <div className="max-w-[85%] bg-[#D4AF37] text-[#1C1917] px-3.5 py-2.5 rounded-sm rounded-tr-none shadow-md text-xs font-semibold leading-relaxed break-words">
                          {chat.content}
                        </div>
                      ) : (
                        <div className="max-w-[92%] space-y-3">
                          {/* Assistant Message */}
                          <div
                            className={`bg-[#1C1917] text-[#FAFAF9] p-3.5 rounded-sm rounded-tl-none shadow-md border text-xs leading-relaxed break-words ${
                              chat.failed ? 'border-amber-400/50' : 'border-[#D4AF37]/20'
                            }`}
                          >
                            <p>{chat.content}</p>
                            {chat.failed && chat.retryPrompt && (
                              <div className="mt-2.5 pt-2.5 border-t border-[#D4AF37]/15 flex items-center gap-2">
                                <button
                                  type="button"
                                  disabled={loading}
                                  onClick={() =>
                                    retryMessage(chat.id, chat.retryPrompt!, chat.retryContext)
                                  }
                                  className="inline-flex min-h-11 items-center gap-1.5 rounded-sm bg-[#D4AF37] px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#1C1917] transition-colors hover:bg-[#F3E5AB] disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAFAF9]"
                                >
                                  <RefreshCw className="w-3 h-3" aria-hidden="true" />
                                  <span>Retry Question</span>
                                </button>
                              </div>
                            )}
                          </div>

                          {/* Visual Product Cards */}
                          {chat.products && chat.products.length > 0 && (
                            <div className="space-y-2.5">
                              {chat.products.slice(0, 3).map((product: any, pIdx: number) => (
                                <motion.div
                                  key={product.id || pIdx}
                                  initial={{ opacity: 0, x: -8 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: pIdx * 0.08 }}
                                >
                                  <ChatProductCard
                                    product={product}
                                    onNavigate={() => setIsOpen(false)}
                                  />
                                </motion.div>
                              ))}
                            </div>
                          )}

                          {/* Quick Replies */}
                          {chat.quickReplies && chat.quickReplies.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {chat.quickReplies.map((reply: string, rIdx: number) => (
                                <button
                                  key={rIdx}
                                  type="button"
                                  onClick={() => handleQuickReply(reply)}
                                  disabled={loading}
                                  className="flex min-h-11 items-center gap-1 border border-[#D4AF37]/25 bg-[#1C1917] px-3 py-2 text-left text-[10px] font-semibold uppercase tracking-wider text-[#D4AF37] transition-[background-color,color] hover:bg-[#D4AF37] hover:text-[#1C1917] disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E5AB]"
                                >
                                  <span>{reply}</span>
                                  <ChevronRight className="w-3 h-3" />
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>

                {loading && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex justify-start"
                  >
                    <div className="bg-[#1C1917] px-4 py-3 rounded-sm border border-[#D4AF37]/20 flex items-center gap-3 shadow-md">
                      <div className="flex gap-1">
                        <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-pulse-subtle" />
                        <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-pulse-subtle [animation-delay:0.15s]" />
                        <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-pulse-subtle [animation-delay:0.3s]" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">
                        Curating Atelier Pieces...
                      </span>
                    </div>
                  </motion.div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-3.5 bg-[#1C1917] border-t border-[#D4AF37]/25 flex-shrink-0 space-y-2">
                <div className="relative flex items-center gap-2">
                  <input
                    ref={inputRef}
                    type="text"
                    enterKeyHint="send"
                    aria-label="Message the Atelier AI Stylist"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Ask about outfits, budget, fabric, or sizing..."
                    className="min-h-11 flex-1 rounded-sm border border-[#D4AF37]/25 bg-[#141210] px-3.5 py-2.5 text-base text-[#FAFAF9] placeholder-[#E2D9C8]/50 transition-[border-color] focus:border-[#D4AF37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/60 sm:text-xs"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={handleSend}
                    disabled={!message.trim() || loading}
                    aria-label="Send message"
                    className="flex min-h-11 min-w-11 flex-shrink-0 items-center justify-center rounded-sm bg-[#D4AF37] p-2.5 text-[#1C1917] shadow-md transition-[background-color,transform] hover:bg-[#F3E5AB] disabled:scale-100 disabled:cursor-not-allowed disabled:opacity-30 enabled:active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAFAF9]"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
                <div className="flex items-center justify-between text-[10px] text-[#E2D9C8]/50 px-0.5">
                  <span>100% Bahawalpur Handcrafted</span>
                  <a
                    href="https://wa.me/923230723602?text=Assalam-o-Alaikum%20Unique%20Boutique!%20I%20would%20like%20to%20consult%20with%20your%20Master%20Tailor."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1 font-medium text-[#D4AF37] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E5AB]"
                  >
                    <WhatsAppHairlineIcon className="w-3 h-3 text-[#D4AF37]" />
                    <span>WhatsApp Master Tailor</span>
                  </a>
                </div>
              </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}

      {/* Floating Toggle Button (Bottom-Right Standard Placement — Click to Open OR Close) */}
      <motion.div
        className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: 'spring', duration: 0.35, bounce: 0 }}
      >
        <Dialog.Trigger asChild>
          <button
            type="button"
            aria-label="Open Atelier AI Stylist"
            className="min-h-11 rounded-full border border-[#D4AF37]/50 bg-[#1C1917] px-4 py-3 text-[#D4AF37] shadow-[0_10px_35px_rgba(0,0,0,0.45)] transition-[background-color,color] hover:bg-[#28231F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAF9] sm:px-5 sm:py-3.5"
          >
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37]" aria-hidden="true" />
            <span className="font-serif font-bold text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#FAFAF9]">
              AI Stylist
            </span>
          </button>
        </Dialog.Trigger>

        {/* Subtle Pulse Ring only when closed */}
        {!isOpen && !shouldReduceMotion && (
          <motion.div
            className="absolute inset-0 rounded-full bg-[#D4AF37] pointer-events-none"
            animate={{ scale: [1, 1.35, 1], opacity: [0.25, 0, 0.25] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            style={{ zIndex: -1 }}
          />
        )}
      </motion.div>
      </>
    </Dialog.Root>
  );
}

/**
 * Rich Visual Product Card inside Chatbot with Thumbnail & Multi-Currency Support
 */
function ChatProductCard({
  product,
  onNavigate,
}: {
  product: any;
  onNavigate?: () => void;
}) {
  const { addToCart } = useCart();
  const { formatPrice } = useCurrency();
  const { showToast } = useToast();

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    showToast('Added to Bag', `${product.name} has been reserved in your atelier bag.`);
  };

  const thumb = product.images && product.images.length > 0 ? product.images[0] : null;

  return (
    <div className="bg-[#1C1917] border border-[#D4AF37]/25 rounded-sm p-3 hover:border-[#D4AF37]/60 transition-[border-color] shadow-md flex gap-3">
      {/* Thumbnail */}
      <Link
        href={`/product/${product.id}`}
        onClick={onNavigate}
        className="relative w-16 h-20 flex-shrink-0 bg-[#24201D] rounded-sm overflow-hidden border border-[#D4AF37]/20"
      >
        {thumb ? (
          <Image src={thumb} alt={product.name} fill className="object-cover" sizes="64px" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#D4AF37]">
            <CraftMonogram className="w-5 h-5" />
          </div>
        )}
      </Link>

      {/* Details & Actions */}
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-1.5">
            <Link
              href={`/product/${product.id}`}
              onClick={onNavigate}
              className="hover:text-[#D4AF37] transition-colors"
            >
              <h4 className="font-serif font-semibold text-xs text-[#FAFAF9] line-clamp-1">
                {product.name}
              </h4>
            </Link>
          </div>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-[11px] font-bold text-[#D4AF37]">
              {product.price ? formatPrice(product.price) : ''}
            </span>
            {product.fabric && (
              <span className="text-[9px] uppercase tracking-wider text-[#E2D9C8]/60 truncate">
                • {product.fabric}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 mt-1.5 border-t border-[#D4AF37]/15 gap-2">
          <button
            type="button"
            onClick={handleAdd}
            className="flex min-h-11 items-center gap-1 rounded-sm bg-[#D4AF37] px-2.5 py-2 text-[10px] font-bold uppercase tracking-wider text-[#1C1917] transition-[background-color] hover:bg-[#F3E5AB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E5AB]"
          >
            <ShoppingBag className="w-3 h-3" />
            <span>Add to Bag</span>
          </button>

          <Link
            href={`/product/${product.id}`}
            onClick={onNavigate}
            className="flex min-h-11 items-center gap-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#E2D9C8] hover:text-[#D4AF37] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E5AB]"
          >
            <span>Inspect</span>
            <ChevronRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
