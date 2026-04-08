'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, X, Loader2, ShoppingBag, ChevronDown, ChevronUp, Check, Plus } from 'lucide-react';
import Link from 'next/link';
import { useCart } from '@/contexts/CartContext';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  recommendations?: any;
  matchedProducts?: any[];
}

interface StylingAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function StylingAssistant({ isOpen, onClose }: StylingAssistantProps) {
  const { addToCart } = useCart();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState<'initial' | 'collecting' | 'recommending' | 'done'>('initial');
  const [formData, setFormData] = useState({
    ceremony: '',
    budget: '',
    gender: '',
    style: '',
    season: '',
    preferences: '',
  });
  const [sessionPreferences, setSessionPreferences] = useState<string[]>([]);
  const [expandedMessage, setExpandedMessage] = useState<string | null>(null);
  const [addedToCart, setAddedToCart] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleAddToCart = (product: any) => {
    addToCart(product);
    setAddedToCart(product.id);
    setTimeout(() => setAddedToCart(null), 2000);
  };

  const handleAddEnsembleToCart = (products: any[]) => {
    products.forEach((match) => {
      if (match.bestMatch) {
        addToCart(match.bestMatch.product);
      }
    });
    setAddedToCart('ensemble');
    setTimeout(() => setAddedToCart(null), 2000);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          id: 'welcome',
          role: 'assistant',
          content:
            "✨ Assalam-o-Alaikum! Welcome to Unique Boutique. I am your Lead Stylist, here to help you discover the perfect handcrafted masterpiece from Bahawalpur.\n\nTo begin our styling consultation, may I ask which exquisite ceremony or occasion you are preparing for? (e.g., Barat, Mehndi, Walima, or a grand festive event)",
          timestamp: new Date(),
        },
      ]);
      setStep('collecting');
    }
  }, [isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      if (step === 'collecting') {
        await handleCollectingStep(userMessage.content);
      } else if (step === 'done') {
        await handleFollowUpMessage(userMessage.content);
      }
    } catch (error: any) {
      console.error('Error:', error);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: 'I apologize, but I encountered an error. Please try again in a moment.',
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCollectingStep = async (userInput: string) => {
    // Simple state machine for collecting information
    if (!formData.ceremony) {
      setFormData((prev) => ({ ...prev, ceremony: userInput }));
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: `A ${userInput} is a beautiful choice! To help me curate the most exquisite look for you, what is your intended investment (budget) for this ensemble? (Please enter the amount in PKR)`,
          timestamp: new Date(),
        },
      ]);
    } else if (!formData.budget) {
      const budget = parseFloat(userInput.replace(/[^0-9.]/g, ''));
      if (isNaN(budget) || budget <= 0) {
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: 'Please enter a valid investment amount.',
            timestamp: new Date(),
          },
        ]);
        return;
      }
      setFormData((prev) => ({ ...prev, budget: userInput }));
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: 'Excellent. Should we focus on womenswear, menswear, or a specialized ensemble?',
          timestamp: new Date(),
        },
      ]);
    } else if (!formData.gender) {
      setFormData((prev) => ({ ...prev, gender: userInput }));
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: 'Finally, which aesthetic calls to you most—traditional heritage (rivayati), modern minimalist, or bold royal elegance?',
          timestamp: new Date(),
        },
      ]);
    } else if (!formData.style) {
      setFormData((prev) => ({ ...prev, style: userInput }));
      // Collect all info, now generate recommendations
      await generateRecommendations();
    }
  };

  const generateRecommendations = async () => {
    setStep('recommending');
    setMessages((prev) => [
      ...prev,
      {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: '✨ Perfect! Let me find some amazing outfit options for you...',
        timestamp: new Date(),
      },
    ]);

    const response = await fetch('/api/ai-stylist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'get_recommendations',
        data: {
          ceremony: formData.ceremony,
          budget: parseFloat(formData.budget),
          gender: formData.gender,
          style: formData.style,
          season: formData.season || undefined,
          additionalPreferences: formData.preferences || undefined,
        },
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to get recommendations');
    }

    const result = await response.json();
    const recommendations = result.data;

    // Now match products
    const matchResponse = await fetch('/api/ai-stylist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'match_products',
        data: {
          recommendations: recommendations.recommendations,
          budget: parseFloat(formData.budget),
          ceremony: formData.ceremony,
          preferences: `${formData.style}${sessionPreferences.length > 0 ? `, ${sessionPreferences.join(', ')}` : ''}`,
        },
      }),
    });

    const matchResult = await matchResponse.json();
    const matchedProducts = matchResult.data;

    setMessages((prev) => [
      ...prev,
      {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: recommendations.greeting,
        timestamp: new Date(),
        recommendations,
        matchedProducts,
      },
    ]);

    setStep('done');
  };

  const handleFollowUpMessage = async (userInput: string) => {
    // Detect preferences in follow-up (Simple memory implementation)
    const preferencesKeywords = ['red', 'maroon', 'gold', 'silver', 'white', 'black', 'blue', 'green', 'pink', 'peach', 'cream', 'ivory', 'silk', 'chiffon', 'raw silk', 'gota', 'mukesh'];
    const mentionedPrefs = preferencesKeywords.filter(pref => userInput.toLowerCase().includes(pref));
    if (mentionedPrefs.length > 0) {
      setSessionPreferences(prev => [...new Set([...prev, ...mentionedPrefs])]);
    }

    const conversationHistory = messages.map((m) => ({
      role: m.role,
      content: m.content,
    }));

    const response = await fetch('/api/ai-stylist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'continue_conversation',
        data: {
          conversationHistory,
          userMessage: sessionPreferences.length > 0 
            ? `${userInput} (Memory of my preferences: ${sessionPreferences.join(', ')})`
            : userInput,
        },
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to continue conversation');
    }

    const result = await response.json();

    setMessages((prev) => [
      ...prev,
      {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: result.data.response,
        timestamp: new Date(),
      },
    ]);
  };

  const toggleMessageExpand = (messageId: string) => {
    setExpandedMessage(expandedMessage === messageId ? null : messageId);
  };

  const renderMessageContent = (message: Message) => {
    if (message.recommendations && message.matchedProducts) {
      return renderRecommendation(message);
    }

    const shouldTruncate = message.content.length > 300;
    const isExpanded = expandedMessage === message.id;
    const displayContent =
      shouldTruncate && !isExpanded
        ? message.content.substring(0, 300) + '...'
        : message.content;

    return (
      <div>
        <div className="whitespace-pre-wrap">{displayContent}</div>
        {shouldTruncate && (
          <button
            onClick={() => toggleMessageExpand(message.id)}
            className="mt-2 text-sm text-purple-300 hover:text-purple-200 flex items-center gap-1"
          >
            {isExpanded ? (
              <>
                Show less <ChevronUp className="w-3 h-3" />
              </>
            ) : (
              <>
                Show more <ChevronDown className="w-3 h-3" />
              </>
            )}
          </button>
        )}
      </div>
    );
  };

  const renderRecommendation = (message: Message) => {
    const recommendations = message.recommendations;
    const matchedProducts = message.matchedProducts || [];

    return (
      <div className="space-y-4">
        <div className="whitespace-pre-wrap">{message.content}</div>

        {matchedProducts.length > 0 && (
          <div className="mt-4 space-y-3">
            <h4 className="font-semibold text-purple-200 flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              Matched Products from Our Collection
            </h4>

            {matchedProducts.slice(0, 3).map((match: any, index: number) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 rounded-lg p-3 border border-purple-500/20"
              >
                {match.bestMatch ? (
                  <Link
                    href={`/product/${match.bestMatch.product.id}`}
                    className="block hover:opacity-80 transition-opacity"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h5 className="font-medium text-sm text-white">
                        {match.bestMatch.product.name}
                      </h5>
                      <span className="text-xs bg-purple-600 px-2 py-1 rounded">
                        {match.bestMatch.matchScore}% match
                      </span>
                    </div>
                    <p className="text-xs text-gray-300 mb-2">
                      {match.bestMatch.product.description.substring(0, 100)}...
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-purple-300 font-semibold">
                        PKR {match.bestMatch.product.price.toLocaleString()}
                      </span>
                      <div className="flex gap-2">
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleAddToCart(match.bestMatch.product);
                          }}
                          className={`p-1.5 rounded-full transition-colors ${
                            addedToCart === match.bestMatch.product.id
                              ? 'bg-green-500 text-white'
                              : 'bg-purple-600/50 hover:bg-purple-600 text-purple-100'
                          }`}
                        >
                          {addedToCart === match.bestMatch.product.id ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <Plus className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <span className="text-xs text-purple-200 underline flex items-center">
                          View Details →
                        </span>
                      </div>
                    </div>
                  </Link>
                ) : (
                  <div className="text-sm text-gray-300">
                    {match.originalRecommendation.item} - PKR{' '}
                    {match.originalRecommendation.estimatedPrice.toLocaleString()}
                  </div>
                )}
              </motion.div>
            ))}

            {recommendations.totalEstimatedCost && (
              <div className="mt-3 p-3 bg-purple-900/40 rounded-lg border border-purple-500/30">
                <div className="flex justify-between items-center text-sm mb-3">
                  <span className="text-gray-300">Total Estimated Cost:</span>
                  <span className="text-white font-bold">
                    PKR {recommendations.totalEstimatedCost.toLocaleString()}
                  </span>
                </div>

                <button
                  onClick={() => handleAddEnsembleToCart(matchedProducts)}
                  className={`w-full py-2 rounded-lg flex items-center justify-center gap-2 text-sm font-bold transition-all ${
                    addedToCart === 'ensemble'
                      ? 'bg-green-600 text-white'
                      : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg'
                  }`}
                >
                  {addedToCart === 'ensemble' ? (
                    <>
                      <Check className="w-4 h-4" /> Added to Collection
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" /> Add Entire Ensemble to Cart
                    </>
                  )}
                </button>

                {recommendations.budgetUtilization && (
                  <div className="mt-2">
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                      <span>Budget Utilization</span>
                      <span>{recommendations.budgetUtilization}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${recommendations.budgetUtilization}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {recommendations.additionalAdvice && (
          <div className="mt-3 p-3 bg-blue-900/30 rounded-lg border border-blue-500/30 text-sm text-blue-200">
            💡 {recommendations.additionalAdvice}
          </div>
        )}
      </div>
    );
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-4"
    >
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className="w-full max-w-2xl bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 rounded-2xl shadow-2xl border border-purple-500/30 overflow-hidden"
        style={{ maxHeight: '85vh' }}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-lg">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-white font-bold">AI Styling Assistant</h3>
              <p className="text-purple-100 text-xs">Powered by Gemini AI</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Messages */}
        <div className="overflow-y-auto p-4 space-y-4" style={{ maxHeight: 'calc(85vh - 180px)' }}>
          <AnimatePresence>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl p-3 ${
                    message.role === 'user'
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                      : 'bg-gray-800/80 text-gray-100 border border-purple-500/20'
                  }`}
                >
                  {renderMessageContent(message)}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div className="bg-gray-800/80 rounded-xl p-4 border border-purple-500/20">
                <div className="flex items-center gap-2 text-purple-300">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span className="text-sm italic font-serif">Curating your exquisite look...</span>
                </div>
              </div>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="border-t border-purple-500/30 p-4 bg-gray-900/50">
          <div className="flex gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder={
                step === 'collecting'
                  ? 'Share your thoughts...'
                  : 'Ask your stylist anything...'
              }
              disabled={isLoading}
              className="flex-1 bg-gray-800 border border-purple-500/30 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
            />
            <button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed px-4 py-2 rounded-lg transition-all"
            >
              <Send className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
