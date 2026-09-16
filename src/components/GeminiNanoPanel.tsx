'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Send, X, MessageSquare, Bot, ShoppingBag, Clock, MapPin, ChevronRight, RefreshCw } from 'lucide-react';
import { useGeminiNano, AIResponse } from '@/hooks/useGeminiNano';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/components/ui/Toast';
import Link from 'next/link';

export default function GeminiNanoPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { askGemini, loading, chatHistory, clearHistory, currentContext } = useGeminiNano();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory]);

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
    if (reply.toLowerCase().includes('whatsapp')) {
      const phone = '923230723602';
      const text = encodeURIComponent('Assalam-o-Alaikum! I would like to consult with Unique Boutique about your handcrafted collections.');
      window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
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
      {/* Floating Toggle Button */}
      <motion.div
        className="fixed bottom-6 left-6 z-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <button
          onClick={() => setIsOpen(true)}
          className="bg-charcoal hover:bg-deep-charcoal text-gold p-3 sm:p-4 rounded-full shadow-2xl flex items-center gap-2 group transition-all border-2 border-gold/20"
        >
          <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap font-serif font-bold text-[10px] sm:text-xs uppercase tracking-widest">
            Atelier AI Stylist
          </span>
        </button>
        
        {/* Pulse animation */}
        <motion.div
          className="absolute inset-0 rounded-full bg-gold"
          animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ zIndex: -1 }}
        />
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop for mobile/tablet focus */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-40 sm:hidden"
            />
            
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed bottom-24 left-6 z-50 w-[calc(100vw-3rem)] sm:w-[400px] h-[calc(100vh-10rem)] sm:h-[600px] max-h-[750px] bg-deep-charcoal rounded-2xl shadow-[0_0_50px_rgba(212,175,55,0.15)] border border-gold/30 flex flex-col overflow-hidden"
            >
              {/* Header */}
              <div className="bg-charcoal p-4 text-gold flex items-center justify-between flex-shrink-0 border-b border-gold/50">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 bg-gold/5 backdrop-blur-sm rounded-xl border border-gold/20 flex items-center justify-center">
                    <Bot className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-sm uppercase tracking-wide">Atelier AI Stylist</h3>
                    <p className="text-[10px] text-gold/60 flex items-center gap-1.5 font-bold uppercase tracking-tighter">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                      Active | Digital Atelier Expert
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleReset}
                    className="hover:bg-gold/10 p-2 rounded-lg transition-colors border border-gold/5 text-gold/60 hover:text-gold"
                    title="Reset conversation"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-gold/5 hover:bg-gold/10 text-[10px] font-bold uppercase tracking-widest text-gold border border-gold/20 rounded-lg transition-all"
                    title="End Consultation"
                  >
                    <X className="w-3.5 h-3.5" />
                    End
                  </button>
                </div>
              </div>

              {/* Chat Area */}
              <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-deep-charcoal scrollbar-thin scrollbar-thumb-gold/20">
                {chatHistory.length === 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-10"
                  >
                    <div className="w-20 h-20 bg-charcoal border border-gold/20 rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg">
                      <MessageSquare className="w-8 h-8 text-gold" />
                    </div>
                    <p className="text-ivory text-base font-serif italic mb-3">
                      Welcome to our Royal Collection
                    </p>
                    <p className="text-ivory/40 text-xs mb-6 uppercase tracking-widest font-bold">
                      Discover hand-stitched perfection from Bahawalpur
                    </p>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {['Wedding collection', 'Gota Artistry', 'Mukesh masterpieces', 'Luxury on a Budget'].map(chip => (
                        <button
                          key={chip}
                          onClick={() => handleQuickReply(chip)}
                          disabled={loading}
                          className="text-[10px] font-bold uppercase tracking-wider bg-gold/5 border border-gold/20 text-gold px-4 py-2 rounded-full hover:bg-gold/10 transition-all disabled:opacity-50"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                <AnimatePresence>
                  {chatHistory.map((chat, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className={`flex ${chat.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      {chat.role === 'user' ? (
                        <div className="max-w-[85%] bg-gold text-deep-charcoal p-4 rounded-2xl rounded-tr-none shadow-lg text-sm font-semibold border border-gold/50">
                          {chat.content}
                        </div>
                      ) : (
                        <div className="max-w-[90%] space-y-4">
                          {/* Message */}
                          <div className="bg-charcoal text-ivory p-4 rounded-2xl rounded-tl-none shadow-lg border border-gold/10 text-sm leading-relaxed">
                            {chat.content}
                          </div>

                          {/* Product Cards */}
                          {chat.products && chat.products.length > 0 && (
                            <div className="space-y-3">
                              {chat.products.map((product: any, pIdx: number) => (
                                <motion.div
                                  key={product.id || pIdx}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: pIdx * 0.1 }}
                                >
                                  <ProductCard product={product} />
                                </motion.div>
                              ))}
                            </div>
                          )}

                          {/* Quick Replies */}
                          {chat.quickReplies && chat.quickReplies.length > 0 && (
                            <div className="flex flex-wrap gap-2 pt-2">
                              {chat.quickReplies.map((reply: string, rIdx: number) => (
                                <button
                                  key={rIdx}
                                  onClick={() => handleQuickReply(reply)}
                                  disabled={loading}
                                  className="text-[10px] font-bold uppercase tracking-wider bg-gold/5 border border-gold/10 text-gold px-3 py-2 rounded-full hover:bg-gold/20 transition-all flex items-center gap-1.5 disabled:opacity-50"
                                >
                                  {reply}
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
                    <div className="bg-charcoal p-4 rounded-2xl rounded-tl-none border border-gold/10 flex items-center gap-3 shadow-lg">
                      <div className="flex gap-1.5">
                        <span className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce"></span>
                        <span className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce [animation-delay:0.2s]"></span>
                        <span className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce [animation-delay:0.4s]"></span>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-gold/60">Consulting...</span>
                    </div>
                  </motion.div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-5 bg-charcoal border-t border-gold/20 flex-shrink-0">
                <div className="relative flex items-center gap-3">
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Inquire about our artistry..."
                    className="flex-1 bg-deep-charcoal border border-gold/20 rounded-xl px-5 py-3.5 text-ivory placeholder-ivory/20 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/50 text-sm transition-all"
                    disabled={loading}
                  />
                  <button
                    onClick={handleSend}
                    disabled={!message.trim() || loading}
                    className="bg-gold hover:bg-gold/90 text-deep-charcoal disabled:opacity-30 disabled:cursor-not-allowed p-3.5 rounded-xl transition-all flex-shrink-0 shadow-lg active:scale-95 border border-gold/50"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

/**
 * Product Card Component
 */
function ProductCard({ product }: { product: any }) {
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    showToast('Added to Cart', `${product.name} has been added to your shopping bag.`);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      className="bg-deep-charcoal border border-gold/20 rounded-xl p-4 hover:border-gold/50 transition-all shadow-md"
    >
      <div className="flex items-start justify-between mb-2">
        <Link href={`/product/${product.id}`} className="hover:text-gold transition-colors">
          <h4 className="font-serif font-bold text-sm text-ivory line-clamp-1 uppercase tracking-wide">
            {product.name}
          </h4>
        </Link>
        <span className="text-[10px] font-bold bg-gold/10 px-2 py-0.5 rounded text-gold border border-gold/20 flex-shrink-0 ml-2">
          PKR {product.price?.toLocaleString()}
        </span>
      </div>
      
      <p className="text-xs text-ivory/60 mb-3 line-clamp-2 leading-relaxed">
        {product.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-3">
        {product.fabric && (
          <span className="text-[10px] font-bold bg-charcoal text-gold/80 px-2 py-1 rounded flex items-center gap-1.5 border border-gold/10">
            <ShoppingBag className="w-3 h-3" />
            {product.fabric}
          </span>
        )}
        {product.occasion && (
          <span className="text-[10px] font-bold bg-charcoal text-gold/80 px-2 py-1 rounded flex items-center gap-1.5 border border-gold/10">
            <Sparkles className="w-3 h-3" />
            {product.occasion}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-gold/10 gap-2">
        <button
          onClick={handleAdd}
          className="text-[10px] font-bold uppercase tracking-wider bg-gold text-deep-charcoal px-3 py-1.5 rounded-lg hover:bg-gold/90 transition-all flex items-center gap-1 shadow-sm"
        >
          <ShoppingBag className="w-3 h-3" />
          Add to Bag
        </button>

        <Link
          href={`/product/${product.id}`}
          className="text-[10px] font-bold uppercase tracking-wider text-gold hover:underline flex items-center gap-1 ml-auto"
        >
          Details
          <ChevronRight className="w-3 h-3" />
        </Link>
      </div>
    </motion.div>
  );
}
