'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, DollarSign, AlertCircle, CheckCircle2, RefreshCw, BarChart3, Tag } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { products } from '@/data/products';

// Market Data gathered from search (simulating what the agent knows)
const MARKET_DATA = {
  mukesh: {
    luxury: "45,000 - 85,000",
    boutique: "25,000 - 50,000",
    heavy_dupattas: "15,000 - 30,000"
  },
  gota: {
    luxury: "35,000 - 65,000",
    boutique: "18,000 - 35,000",
    ghararas: "40,000 - 75,000"
  },
  trends_2026: [
    "Rose Gold Mukesh is high demand",
    "Ganga Jamuna (Gold+Silver) Gota is trending",
    "Paneled Ghararas are popular",
    "Tissue Silk is the premium base of choice"
  ]
};

export default function TrendAnalyzerPage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisReport, setAnalysisReport] = useState<string | null>(null);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    try {
      // In a real app, this would call a Gemini API route
      // For now, we simulate the agent's logic based on the market data we fetched
      const response = await fetch('/api/admin/analyze-trends', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ products, marketData: MARKET_DATA }),
      });
      const data = await response.json();
      setAnalysisReport(data.report);
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <main className="min-h-screen pt-24 pb-20 bg-ivory p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-serif font-bold text-charcoal flex items-center gap-3">
              <TrendingUp className="text-gold w-10 h-10" />
              Trend & Pricing Analyzer
            </h1>
            <p className="text-gray-600 mt-2">
              AI Agent Tool: Comparing your collection with 2026 market trends.
            </p>
          </div>
          <Button 
            onClick={handleAnalyze} 
            disabled={isAnalyzing}
            className="bg-gold hover:bg-gold/90 text-white px-8 py-6 text-lg"
          >
            {isAnalyzing ? (
              <RefreshCw className="w-6 h-6 mr-2 animate-spin" />
            ) : (
              <BarChart3 className="w-6 h-6 mr-2" />
            )}
            Run AI Market Analysis
          </Button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Product List Overview */}
          <div className="lg:col-span-1 space-y-4">
            <h2 className="text-xl font-serif font-semibold text-charcoal mb-4 flex items-center gap-2">
              <Tag className="w-5 h-5 text-gold" />
              Current Inventory
            </h2>
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden max-h-[600px] overflow-y-auto">
              {products.map((product) => (
                <div key={product.id} className="p-4 border-b border-gray-50 flex justify-between items-center hover:bg-gray-50">
                  <div>
                    <h3 className="text-sm font-medium text-charcoal truncate max-w-[150px]">{product.name}</h3>
                    <p className="text-xs text-gray-400 uppercase">{product.category}</p>
                  </div>
                  <span className="font-semibold text-gold">Rs. {product.price.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Analysis Result */}
          <div className="lg:col-span-2">
            {!analysisReport && !isAnalyzing ? (
              <div className="bg-white rounded-lg border-2 border-dashed border-gray-200 h-[600px] flex flex-col items-center justify-center text-center p-8">
                <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mb-4">
                  <BarChart3 className="w-10 h-10 text-gold" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-charcoal mb-2">Ready for Analysis</h3>
                <p className="text-gray-500 max-w-sm">
                  Click the button above to let the AI Agent evaluate your pricing strategy against current luxury market benchmarks.
                </p>
              </div>
            ) : isAnalyzing ? (
              <div className="bg-white rounded-lg shadow-sm border border-gray-100 h-[600px] p-8 space-y-6">
                <div className="animate-pulse space-y-4">
                  <div className="h-8 bg-gray-100 rounded w-1/3"></div>
                  <div className="h-4 bg-gray-100 rounded w-full"></div>
                  <div className="h-4 bg-gray-100 rounded w-full"></div>
                  <div className="h-32 bg-gray-50 rounded w-full"></div>
                  <div className="h-8 bg-gray-100 rounded w-1/4"></div>
                  <div className="h-40 bg-gray-50 rounded w-full"></div>
                </div>
                <p className="text-center text-gold font-medium animate-bounce mt-8">
                  Scanning market trends and comparing prices...
                </p>
              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-lg shadow-md border border-gold/20 h-fit p-8"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-serif font-bold text-charcoal flex items-center gap-2">
                    <CheckCircle2 className="text-green-500" />
                    Agent Insight Report
                  </h2>
                  <span className="text-xs bg-gold/10 text-gold px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                    April 2026 Update
                  </span>
                </div>
                
                <div className="prose prose-gold max-w-none text-gray-700 whitespace-pre-wrap font-sans leading-relaxed">
                  {analysisReport}
                </div>

                <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    Suggestions are based on current market crawls.
                  </span>
                  <button 
                    onClick={() => setAnalysisReport(null)}
                    className="text-gold hover:underline font-medium"
                  >
                    Clear Analysis
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
