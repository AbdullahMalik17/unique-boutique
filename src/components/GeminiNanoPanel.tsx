'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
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
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const { askGemini, retryMessage, loading, chatHistory, clearHistory } = useGeminiNano();

  const closePanel = () => {
    setIsOpen(false);
    setTimeout(() => toggleButtonRef.current?.focus(), 60);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, loading]);

  // Focus input when opened & support Escape key to close with focus restoration
  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 150);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        setTimeout(() => toggleButtonRef.current?.focus(), 60);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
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
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop for mobile/tablet light-dismiss */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closePanel}
              aria-hidden="true"
              className="fixed inset-0 bg-black/45 backdrop-blur-[2px] z-40 sm:hidden"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Atelier AI Stylist Concierge"
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              transition={{ type: 'spring', damping: 26, stiffness: 320 }}
              className="fixed bottom-20 right-4 sm:bottom-24 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[400px] max-w-[400px] h-[min(560px,calc(100dvh-7.5rem))] bg-[#141210] rounded-sm shadow-[0_20px_60px_rgba(0,0,0,0.65)] border border-[#D4AF37]/40 flex flex-col overflow-hidden"
            >
              {/* Header */}
              <div className="bg-[#1C1917] px-4 py-3.5 text-[#D4AF37] flex items-center justify-between flex-shrink-0 border-b border-[#D4AF37]/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#D4AF37]/10 rounded-sm border border-[#D4AF37]/35 flex items-center justify-center">
                    <Bot className="w-5 h-5 text-[#D4AF37]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-sm text-[#FAFAF9] uppercase tracking-wider">
                      Atelier AI Stylist
                    </h3>
                    <p className="text-[10px] text-[#E2D9C8]/80 flex items-center gap-1.5 font-medium uppercase tracking-widest">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" aria-hidden="true" />
                      Bahawalpur Live Concierge
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="hover:bg-[#D4AF37]/15 p-2 rounded-sm transition-colors border border-transparent hover:border-[#D4AF37]/30 text-[#E2D9C8]/80 hover:text-[#D4AF37] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                    title="Reset conversation"
                    aria-label="Reset conversation"
                  >
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={closePanel}
                    className="flex items-center gap-1 px-2.5 py-1.5 bg-[#D4AF37]/10 hover:bg-[#D4AF37] text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] hover:text-[#1C1917] border border-[#D4AF37]/30 rounded-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                    title="Close AI Stylist"
                    aria-label="Close AI Stylist"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Close</span>
                  </button>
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
                        src="/products/image3.png"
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
                          className="text-[10px] font-semibold uppercase tracking-wider bg-[#1C1917] border border-[#D4AF37]/25 text-[#F3E5AB] px-3 py-1.5 rounded-sm hover:border-[#D4AF37] hover:bg-[#D4AF37]/15 transition-all disabled:opacity-50"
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
                                  className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider bg-[#D4AF37] text-[#1C1917] px-3 py-1.5 rounded-sm hover:bg-[#F3E5AB] transition-colors disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAFAF9]"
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
                                  className="text-[10px] font-semibold uppercase tracking-wider bg-[#1C1917] border border-[#D4AF37]/25 text-[#D4AF37] px-2.5 py-1.5 rounded-sm hover:bg-[#D4AF37] hover:text-[#1C1917] transition-all flex items-center gap-1 disabled:opacity-50"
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
                        <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-bounce" />
                        <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-bounce [animation-delay:0.2s]" />
                        <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-bounce [animation-delay:0.4s]" />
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
                    className="flex-1 min-h-[40px] bg-[#141210] border border-[#D4AF37]/25 rounded-sm px-3.5 py-2.5 text-[#FAFAF9] placeholder-[#E2D9C8]/50 focus:outline-none focus:border-[#D4AF37] focus-visible:ring-2 focus-visible:ring-[#D4AF37]/60 text-xs transition-all"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={handleSend}
                    disabled={!message.trim() || loading}
                    aria-label="Send message"
                    className="min-h-[40px] min-w-[40px] flex items-center justify-center bg-[#D4AF37] hover:bg-[#F3E5AB] text-[#1C1917] disabled:opacity-30 disabled:cursor-not-allowed p-2.5 rounded-sm transition-all flex-shrink-0 shadow-md active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAFAF9]"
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
                    className="text-[#D4AF37] hover:underline flex items-center gap-1 font-medium"
                  >
                    <WhatsAppHairlineIcon className="w-3 h-3 text-[#D4AF37]" />
                    <span>WhatsApp Master Tailor</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button (Bottom-Right Standard Placement — Click to Open OR Close) */}
      <motion.div
        className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
      >
        <button
          ref={toggleButtonRef}
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close Atelier AI Stylist' : 'Open Atelier AI Stylist'}
          className={`px-4 py-3 sm:px-5 sm:py-3.5 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.45)] flex items-center gap-2.5 transition-all border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAF9] ${
            isOpen
              ? 'bg-[#D4AF37] text-[#1C1917] border-[#FAFAF9]/40'
              : 'bg-[#1C1917] hover:bg-[#28231F] text-[#D4AF37] border-[#D4AF37]/50'
          }`}
        >
          {isOpen ? (
            <>
              <X className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.2]" />
              <span className="font-serif font-bold text-[11px] sm:text-xs uppercase tracking-[0.18em]">
                Close Stylist
              </span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37]" />
              <span className="font-serif font-bold text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#FAFAF9]">
                AI Stylist
              </span>
            </>
          )}
        </button>

        {/* Subtle Pulse Ring only when closed */}
        {!isOpen && (
          <motion.div
            className="absolute inset-0 rounded-full bg-[#D4AF37] pointer-events-none"
            animate={{ scale: [1, 1.35, 1], opacity: [0.25, 0, 0.25] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            style={{ zIndex: -1 }}
          />
        )}
      </motion.div>
    </>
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
    <div className="bg-[#1C1917] border border-[#D4AF37]/25 rounded-sm p-3 hover:border-[#D4AF37]/60 transition-all shadow-md flex gap-3">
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
            className="text-[10px] font-bold uppercase tracking-wider bg-[#D4AF37] text-[#1C1917] px-2.5 py-1 rounded-sm hover:bg-[#F3E5AB] transition-all flex items-center gap-1"
          >
            <ShoppingBag className="w-3 h-3" />
            <span>Add to Bag</span>
          </button>

          <Link
            href={`/product/${product.id}`}
            onClick={onNavigate}
            className="text-[10px] font-semibold uppercase tracking-wider text-[#E2D9C8] hover:text-[#D4AF37] flex items-center gap-0.5"
          >
            <span>Inspect</span>
            <ChevronRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
