'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ZoomIn, ZoomOut } from 'lucide-react';

interface ZoomImageProps {
  src: string;
  alt: string;
}

export function ZoomImage({ src, alt }: ZoomImageProps) {
  const [isZoomed, setIsZoomed] = useState(false);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const imgRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imgRef.current || !isZoomed) return;

    const rect = imgRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setPosition({ x, y });
  };

  const handleZoomIn = () => {
    setIsZoomed(true);
    setScale(2);
  };

  const handleZoomOut = () => {
    setIsZoomed(false);
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  return (
    <div className="relative">
      <div
        ref={imgRef}
        className="relative aspect-square overflow-hidden bg-cream cursor-crosshair"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => isZoomed && handleZoomOut()}
      >
        {/* Placeholder for product image */}
        <div className="absolute inset-0 bg-gradient-to-br from-cream to-ivory flex items-center justify-center">
          <div className="text-center p-8">
            <div className="w-32 h-32 mx-auto mb-4 bg-gold/20 rounded-full flex items-center justify-center">
              <span className="text-6xl">👗</span>
            </div>
            <p className="text-sm text-charcoal/60 font-medium">Product Image</p>
            <p className="text-xs text-gray-500 mt-2">Upload your product photo</p>
          </div>
        </div>

        {/* Zoom overlay effect */}
        {isZoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${src})`,
              backgroundSize: `${scale * 100}%`,
              backgroundPosition: `${position.x}% ${position.y}%`,
            }}
          />
        )}
      </div>

      {/* Zoom Controls */}
      <div className="absolute bottom-4 right-4 flex space-x-2">
        {!isZoomed ? (
          <button
            onClick={handleZoomIn}
            className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-gold hover:text-ivory transition-colors"
            title="Zoom in"
          >
            <ZoomIn className="w-5 h-5" />
          </button>
        ) : (
          <button
            onClick={handleZoomOut}
            className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-gold hover:text-ivory transition-colors"
            title="Zoom out"
          >
            <ZoomOut className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Zoom hint */}
      {!isZoomed && (
        <div className="absolute top-4 left-4 px-3 py-1 bg-black/60 text-ivory text-xs rounded-full">
          Hover to zoom
        </div>
      )}
    </div>
  );
}
