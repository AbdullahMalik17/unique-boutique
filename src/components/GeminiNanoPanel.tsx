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
import { ATELIER_DARK_BLUR_DATA_URL, WHATSAPP_PHONE } from '@/lib/site';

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

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, loading]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 120);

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
      const text = encodeURIComponent(
        'Assalam-o-Alaikum! I would like to consult with Unique Boutique about your handcrafted collections.'
      );
      window.open(
        `https://wa.me/${WHATSAPP_PHONE}?text=${text}`,
        '_blank',
        'noopener,noreferrer'
      );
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
            {/* Mobile light-dismiss backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={closePanel}
              aria-hidden="true"
              className="fixed inset-0 bg-black/50 backdrop-blur-[2px] z-40 sm:hidden"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Atelier AI Stylist Concierge"
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ type: 'spring', duration: 0.35, bounce: 0 }}
              className="fixed bottom-20 right-4 sm:bottom-24 sm:right-6 z-50 origin-bottom-right w-[calc(100%-2rem)] sm:w-[400px] max-w-[400px] h-[min(560px,calc(100dvh-7.5rem))] bg-[#141210] rounded-sm shadow-[0_24px_64px_rgba(0,0,0,0.6)] border border-[#D4AF37]/45 flex flex-col overflow-hidden"
            >
              {/* Header */}
              <div className="bg-[#1C1917] px-4 py-3.5 text-[#D4AF37] flex items-center justify-between flex-shrink-0 border-b border-[#D4AF37]/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#24201D] rounded-sm border border-[#D4AF37]/35 flex items-center justify-center">
                    <Bot className="w-5 h-5 text-[#D4AF37]" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-serif font-semibold text-sm text-[#FAFAF9] uppercase tracking-wider">
                      Atelier AI Stylist
                    </h2>
                    <p className="text-[10px] text-[#E2D9C8] flex items-center gap-1.5 font-medium uppercase tracking-widest">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" aria-hidden="true" />
                      Bahawalpur Live Concierge
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="min-w-[36px] min-h-[36px] flex items-center justify-center hover:bg-[#D4AF37]/15 rounded-sm transition-colors border border-transparent hover:border-[#D4AF37]/30 text-[#E2D9C8] hover:text-[#F3E5AB]"
                    title="Reset conversation"
                    aria-label="Reset conversation"
                  >
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={closePanel}
                    className="atelier-press min-h-[36px] flex items-center gap-1 px-2.5 py-1.5 bg-[#24201D] hover:bg-[#D4AF37] text-[10px] font-semibold uppercase tracking-widest text-[#F3E5AB] hover:text-[#1C1917] border border-[#D4AF37]/35 rounded-sm"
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
                className="flex-1 overflow-y-auto overscroll-contain p-4 space-y-4 bg-[#141210]"
              >
                {chatHistory.length === 0 && (
                  <div className="text-center py-6 px-2 space-y-4">
                    <div className="relative w-14 h-14 bg-[#1C1917] border border-[#D4AF37]/45 rounded-full mx-auto flex items-center justify-center overflow-hidden">
                      <Image
                        src="/icon-192.png"
                        alt="Unique Boutique Bahawalpur Seal"
                        fill
                        className="object-cover"
                        sizes="56px"
                      />
                    </div>
                    <div className="space-y-1">
                      <p className="text-[#FAFAF9] text-lg font-serif italic">
                        Assalam-o-Alaikum &amp; Welcome
                      </p>
                      <p className="text-[#B8AFA2] text-[11px] uppercase tracking-[0.2em]">
                        Bahawalpur Haute Couture Styling Desk
                      </p>
                    </div>
                    <p className="text-xs text-[#E2D9C8] leading-relaxed max-w-xs mx-auto">
                      Ask for outfit recommendations by ceremony, budget, pure 80g chiffon vs. tissue silk, custom Pantone dyeing, or global DHL shipping.
                    </p>
                    <div className="flex flex-wrap gap-1.5 justify-center pt-1">
                      {[
                        'Bridal Barat under 60k PKR',
                        'Mukesh masterpieces',
                        'Gota Artistry',
                        'Show Fine Karahi Work',
                        'UK & USA DHL Delivery Timeline',
                      ].map((chip) => (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => handleQuickReply(chip)}
                          disabled={loading}
                          className="atelier-press text-[11px] font-medium bg-[#1C1917] border border-[#D4AF37]/30 text-[#F3E5AB] px-3 py-1.5 min-h-[34px] rounded-sm hover:border-[#D4AF37] hover:bg-[#D4AF37]/15 disabled:opacity-50"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {chatHistory.map((chat) => (
                  <motion.div
                    key={chat.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                    className={`flex ${chat.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {chat.role === 'user' ? (
                      <div className="max-w-[85%] bg-[#D4AF37] text-[#1C1917] px-3.5 py-2.5 rounded-sm rounded-tr-none shadow-sm text-xs font-semibold leading-relaxed break-words">
                        {chat.content}
                      </div>
                    ) : (
                      <div className="max-w-[92%] space-y-3">
                        <div
                          className={`bg-[#1C1917] text-[#FAFAF9] p-3.5 rounded-sm rounded-tl-none border text-xs leading-relaxed break-words ${
                            chat.failed ? 'border-amber-400/60' : 'border-[#D4AF37]/25'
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
                                className="atelier-press inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider bg-[#D4AF37] text-[#1C1917] px-3 py-1.5 min-h-[34px] rounded-sm hover:bg-[#F3E5AB] disabled:opacity-50"
                              >
                                <RefreshCw className="w-3 h-3" aria-hidden="true" />
                                <span>Retry Question</span>
                              </button>
                            </div>
                          )}
                        </div>

                        {chat.products && chat.products.length > 0 && (
                          <div className="space-y-2.5">
                            {chat.products.slice(0, 3).map((product: any, pIdx: number) => (
                              <ChatProductCard
                                key={product.id || pIdx}
                                product={product}
                                onNavigate={() => setIsOpen(false)}
                              />
                            ))}
                          </div>
                        )}

                        {chat.quickReplies && chat.quickReplies.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {chat.quickReplies.map((reply: string, rIdx: number) => (
                              <button
                                key={rIdx}
                                type="button"
                                onClick={() => handleQuickReply(reply)}
                                disabled={loading}
                                className="atelier-press text-[11px] font-medium bg-[#1C1917] border border-[#D4AF37]/30 text-[#F3E5AB] px-2.5 py-1.5 min-h-[34px] rounded-sm hover:bg-[#D4AF37] hover:text-[#1C1917] flex items-center gap-1 disabled:opacity-50"
                              >
                                <span>{reply}</span>
                                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </motion.div>
                ))}

                {loading && (
                  <div className="flex justify-start" role="status">
                    <div className="bg-[#1C1917] px-4 py-3 rounded-sm border border-[#D4AF37]/25 flex items-center gap-3">
                      <div className="flex gap-1.5" aria-hidden="true">
                        <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-pulse" />
                        <span className="w-1.5 h-1.5 bg-[#D4AF37]/70 rounded-full animate-pulse" />
                        <span className="w-1.5 h-1.5 bg-[#D4AF37]/40 rounded-full animate-pulse" />
                      </div>
                      <span className="text-[11px] font-medium uppercase tracking-widest text-[#F3E5AB]">
                        Curating Atelier Pieces...
                      </span>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-3.5 bg-[#1C1917] border-t border-[#D4AF37]/25 flex-shrink-0 space-y-2">
                <div className="relative flex items-center gap-2">
                  <label htmlFor="atelier-stylist-input" className="sr-only">
                    Message the Atelier AI Stylist
                  </label>
                  <input
                    id="atelier-stylist-input"
                    ref={inputRef}
                    type="text"
                    enterKeyHint="send"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Ask about outfits, budget, fabric, or sizing..."
                    className="flex-1 min-h-[42px] bg-[#141210] border border-[#D4AF37]/30 rounded-sm px-3.5 py-2 text-[#FAFAF9] placeholder-[#B8AFA2]/70 focus:outline-none focus:border-[#D4AF37] text-base sm:text-xs"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={handleSend}
                    disabled={!message.trim() || loading}
                    aria-label="Send message"
                    className="atelier-press min-h-[42px] min-w-[42px] flex items-center justify-center bg-[#D4AF37] hover:bg-[#F3E5AB] text-[#1C1917] disabled:opacity-35 disabled:cursor-not-allowed p-2.5 rounded-sm flex-shrink-0"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
                <div className="flex items-center justify-between text-[10px] text-[#B8AFA2] px-0.5">
                  <span>100% Bahawalpur Handcrafted</span>
                  <a
                    href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
                      'Assalam-o-Alaikum Unique Boutique! I would like to consult with your Master Tailor.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F3E5AB] hover:underline flex items-center gap-1 font-medium"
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

      {/* Floating Toggle Button — Physical Press, Zero Scale-from-Zero */}
      <motion.div
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
      >
        <button
          ref={toggleButtonRef}
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close Atelier AI Stylist' : 'Open Atelier AI Stylist'}
          className={`atelier-press px-4 py-3 sm:px-5 sm:py-3.5 min-h-[46px] rounded-full shadow-luxury-lg flex items-center gap-2.5 border ${
            isOpen
              ? 'bg-[#D4AF37] text-[#1C1917] border-[#FAFAF9]/40'
              : 'bg-[#1C1917] hover:bg-[#28231F] text-[#FAFAF9] border-[#D4AF37]/60'
          }`}
        >
          {isOpen ? (
            <>
              <X className="w-4 h-4 stroke-[2.2]" aria-hidden="true" />
              <span className="font-serif font-semibold text-xs uppercase tracking-[0.16em]">
                Close Stylist
              </span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
              <span className="font-serif font-semibold text-xs uppercase tracking-[0.16em]">
                AI Stylist
              </span>
            </>
          )}
        </button>
      </motion.div>
    </>
  );
}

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
    <div className="bg-[#1C1917] border border-[#D4AF37]/25 rounded-sm p-3 hover:border-[#D4AF37]/60 transition-colors flex gap-3">
      <Link
        href={`/product/${product.id}`}
        onClick={onNavigate}
        className="relative w-16 h-20 flex-shrink-0 bg-[#24201D] rounded-sm overflow-hidden outline outline-1 -outline-offset-1 outline-white/10"
      >
        {thumb ? (
          <Image
            src={thumb}
            alt={product.name}
            fill
            placeholder="blur"
            blurDataURL={ATELIER_DARK_BLUR_DATA_URL}
            className="object-cover"
            sizes="64px"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#D4AF37]">
            <CraftMonogram className="w-5 h-5" />
          </div>
        )}
      </Link>

      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <Link
            href={`/product/${product.id}`}
            onClick={onNavigate}
            className="hover:text-[#F3E5AB] transition-colors"
          >
            <h3 className="font-serif font-medium text-xs text-[#FAFAF9] line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <div className="flex items-center gap-2 mt-0.5 tabular-nums">
            <span className="text-[11px] font-semibold text-[#F3E5AB]">
              {product.price ? formatPrice(product.price) : ''}
            </span>
            {product.fabric && (
              <span className="text-[10px] uppercase tracking-wider text-[#B8AFA2] truncate">
                • {product.fabric}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 mt-1.5 border-t border-[#D4AF37]/15 gap-2">
          <button
            type="button"
            onClick={handleAdd}
            className="atelier-press text-[10px] font-semibold uppercase tracking-wider bg-[#D4AF37] text-[#1C1917] px-2.5 py-1.5 min-h-[30px] rounded-sm hover:bg-[#F3E5AB] flex items-center gap-1"
          >
            <ShoppingBag className="w-3 h-3" aria-hidden="true" />
            <span>Add to Bag</span>
          </button>

          <Link
            href={`/product/${product.id}`}
            onClick={onNavigate}
            className="text-[10px] font-semibold uppercase tracking-wider text-[#E2D9C8] hover:text-[#F3E5AB] flex items-center gap-0.5 py-1"
          >
            <span>Inspect</span>
            <ChevronRight className="w-3 h-3" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
