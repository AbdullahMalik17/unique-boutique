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
    <div className="relative w-full">
      <div
        ref={imgRef}
        className="relative w-full max-w-[500px] mx-auto overflow-hidden bg-cream cursor-crosshair rounded-sm"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => isZoomed && handleZoomOut()}
        style={{ aspectRatio: '3/4' }}
      >
        <Image
          src={src}
          alt={alt}
          width={300}
          height={400}
          className="object-cover w-full h-full"
          sizes="(max-width: 768px) 100vw, 300px"
          priority
        />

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
              backgroundRepeat: 'no-repeat',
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
