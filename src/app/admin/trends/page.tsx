'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, DollarSign, AlertCircle, CheckCircle2, RefreshCw, BarChart3, Tag, Package, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { products } from '@/data/products';

export default function TrendAnalyzerPage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  // Observed Operational Data
  const totalInventoryValue = products.reduce((sum, p) => sum + p.price, 0);
  const totalInStock = products.filter(p => p.inStock).length;
  const avgPrice = Math.round(totalInventoryValue / products.length);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/admin/analyze-trends', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          marketData: {
            mukesh: { luxury: "45,000 - 85,000", boutique: "25,000 - 50,000" },
            gota: { luxury: "35,000 - 65,000", boutique: "18,000 - 35,000" },
            trends_2026: [
              "Rose Gold Mukesh high demand",
              "Ganga Jamuna (Gold+Silver) Gota trending",
              "Tissue Silk base choice",
            ],
          },
        }),
      });

      const data = await response.json();
      setAnalysisResult(data.report || data);
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <main className="min-h-screen pt-24 pb-20 bg-ivory p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-charcoal text-ivory p-8 rounded-2xl border border-gold/30 shadow-xl">
          <div>
            <div className="flex items-center gap-2 text-gold font-bold text-xs uppercase tracking-widest mb-2">
              <Sparkles className="w-4 h-4" />
              Boutique Control Center
            </div>
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-ivory flex items-center gap-3">
              Trend & Demand Intelligence
            </h1>
            <p className="text-ivory/60 mt-2 text-sm max-w-xl">
              Fusing observed operational inventory metrics with AI trend predictions for luxury Gota, Mukesh, and Karahi fashion.
            </p>
          </div>
          <Button 
            onClick={handleAnalyze} 
            disabled={isAnalyzing}
            className="bg-gold hover:bg-gold/90 text-deep-charcoal font-bold px-8 py-6 text-base shadow-lg"
          >
            {isAnalyzing ? (
              <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
            ) : (
              <BarChart3 className="w-5 h-5 mr-2" />
            )}
            {isAnalyzing ? 'Analyzing Market...' : 'Run AI Trend Intelligence'}
          </Button>
        </header>

        {/* Operational Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-gold/20 shadow-sm">
            <div className="flex items-center justify-between text-gray-500 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider">Total Catalog Value</span>
              <DollarSign className="w-5 h-5 text-gold" />
            </div>
            <p className="text-3xl font-serif font-bold text-charcoal">
              PKR {totalInventoryValue.toLocaleString()}
            </p>
            <p className="text-xs text-gray-500 mt-1">Observed Operational Inventory</p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gold/20 shadow-sm">
            <div className="flex items-center justify-between text-gray-500 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider">Active Inventory Count</span>
              <Package className="w-5 h-5 text-gold" />
            </div>
            <p className="text-3xl font-serif font-bold text-charcoal">
              {totalInStock} Suits Ready
            </p>
            <p className="text-xs text-gray-500 mt-1">Ready for Immediate Dispatch</p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gold/20 shadow-sm">
            <div className="flex items-center justify-between text-gray-500 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider">Average Unit Price</span>
              <TrendingUp className="w-5 h-5 text-gold" />
            </div>
            <p className="text-3xl font-serif font-bold text-charcoal">
              PKR {avgPrice.toLocaleString()}
            </p>
            <p className="text-xs text-gray-500 mt-1">Target Luxury Pret Segment</p>
          </div>
        </div>

        {/* Main Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Inventory Breakdown */}
          <div className="lg:col-span-1 space-y-4">
            <h2 className="text-xl font-serif font-semibold text-charcoal flex items-center gap-2">
              <Tag className="w-5 h-5 text-gold" />
              Observed Inventory Data
            </h2>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden max-h-[550px] overflow-y-auto divide-y divide-gray-50">
              {products.map((product) => (
                <div key={product.id} className="p-4 flex justify-between items-center hover:bg-gray-50 transition-colors">
                  <div>
                    <h3 className="text-sm font-medium text-charcoal truncate max-w-[160px]">{product.name}</h3>
                    <p className="text-xs text-gray-400 uppercase">{product.category} • {product.fabric}</p>
                  </div>
                  <span className="font-semibold text-gold text-sm">Rs. {product.price.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>

          {/* AI Intelligence Report */}
          <div className="lg:col-span-2">
            {!analysisResult && !isAnalyzing ? (
              <div className="bg-white rounded-xl border-2 border-dashed border-gray-200 h-[550px] flex flex-col items-center justify-center text-center p-8">
                <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mb-4">
                  <BarChart3 className="w-10 h-10 text-gold" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-charcoal mb-2">AI Market Intelligence Standing By</h3>
                <p className="text-gray-500 max-w-md text-sm leading-relaxed">
                  Trigger the AI Trend Analyst to evaluate catalog pricing against 2026 luxury Pakistani fashion benchmarks, detect underpriced pieces, and receive strategic stock recommendations.
                </p>
              </div>
            ) : isAnalyzing ? (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 h-[550px] p-8 space-y-6">
                <div className="animate-pulse space-y-4">
                  <div className="h-8 bg-gray-100 rounded w-1/3"></div>
                  <div className="h-4 bg-gray-100 rounded w-full"></div>
                  <div className="h-4 bg-gray-100 rounded w-full"></div>
                  <div className="h-32 bg-gray-50 rounded w-full"></div>
                </div>
                <p className="text-center text-gold-editorial font-medium animate-pulse mt-12 text-sm">
                  Analyzing luxury market pricing and running trend models...
                </p>
              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl shadow-md border border-gold/30 p-8 space-y-6"
              >
                <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                  <h2 className="text-2xl font-serif font-bold text-charcoal flex items-center gap-2">
                    <CheckCircle2 className="text-green-500 w-6 h-6" />
                    AI Strategic Trend Report
                  </h2>
                  <span className="text-xs bg-gold/10 text-gold px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                    Confidence: {analysisResult.overallCompetitiveScore ? `${analysisResult.overallCompetitiveScore}%` : 'High'}
                  </span>
                </div>

                <div className="prose prose-gold max-w-none text-gray-700 font-sans leading-relaxed text-sm space-y-4">
                  {typeof analysisResult === 'string' ? (
                    <div className="whitespace-pre-wrap">{analysisResult}</div>
                  ) : (
                    <>
                      <div>
                        <h4 className="font-bold text-charcoal text-base">Observed Summary</h4>
                        <p>{analysisResult.observedPerformanceSummary}</p>
                      </div>

                      {analysisResult.underpricedGems && (
                        <div>
                          <h4 className="font-bold text-gold text-base">Underpriced Opportunities</h4>
                          <ul className="list-disc pl-5 space-y-1">
                            {analysisResult.underpricedGems.map((gem: any, idx: number) => (
                              <li key={idx}>
                                <strong>{gem.productName}</strong>: {gem.reason} (Suggested: {gem.suggestedPriceAdjustment})
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {analysisResult.recommendedActions && (
                        <div>
                          <h4 className="font-bold text-charcoal text-base">Recommended Strategic Actions</h4>
                          <ul className="list-disc pl-5 space-y-1">
                            {analysisResult.recommendedActions.map((act: string, idx: number) => (
                              <li key={idx}>{act}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </>
                  )}
                </div>

                <div className="pt-6 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <AlertCircle className="w-4 h-4 text-gold" />
                    AI Predictions are advisory. Real business logic remains deterministic.
                  </span>
                  <button 
                    onClick={() => setAnalysisResult(null)}
                    className="text-gold hover:underline font-bold uppercase tracking-wider"
                  >
                    Reset Analysis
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
