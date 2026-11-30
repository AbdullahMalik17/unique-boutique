'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { ZoomIn, ZoomOut } from 'lucide-react';

interface ZoomImageProps {
  src: string;
  alt: string;
}

export function ZoomImage({ src, alt }: ZoomImageProps) {
  const [isZoomed, setIsZoomed] = useState(false);
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const imgRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!imgRef.current || !isZoomed) return;

    const rect = imgRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setPosition({ x, y });
  };

  const handleZoomIn = () => {
    setIsZoomed(true);
  };

  const handleZoomOut = () => {
    setIsZoomed(false);
    setPosition({ x: 50, y: 50 });
  };

  return (
    <div className="relative flex justify-center">
      <div
        ref={imgRef}
        className="img-zoom-container relative w-full max-w-[400px] overflow-hidden bg-cream cursor-crosshair rounded-sm"
        onPointerMove={handlePointerMove}
        style={{ aspectRatio: '3/4' }}
      >
        <Image
          src={src}
          alt={alt}
          width={1000}
          height={1333}
          className="h-full w-full object-cover transition-transform duration-300 ease-out"
          sizes="(max-width: 400px) 100vw, 400px"
          priority
          style={{
            transform: `scale(${isZoomed ? 2 : 1})`,
            transformOrigin: `${position.x}% ${position.y}%`,
          }}
        />
      </div>

      {/* Zoom Controls */}
      <div className="absolute bottom-4 right-4 flex space-x-2">
        {!isZoomed ? (
          <button
            type="button"
            onClick={handleZoomIn}
            className="min-h-11 min-w-11 bg-white/95 text-[#1C1917] backdrop-blur-sm rounded-full shadow-lg hover:bg-gold-editorial hover:text-white transition-[background-color,color] duration-150"
            title="Zoom in"
            aria-label={`Zoom in on ${alt}`}
          >
            <ZoomIn className="mx-auto h-5 w-5" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleZoomOut}
            className="min-h-11 min-w-11 bg-white/95 text-[#1C1917] backdrop-blur-sm rounded-full shadow-lg hover:bg-gold-editorial hover:text-white transition-[background-color,color] duration-150"
            title="Zoom out"
            aria-label="Zoom out"
          >
            <ZoomOut className="mx-auto h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>

      <p className="sr-only" aria-live="polite">
        {isZoomed ? 'Zoom enabled. Move the pointer to inspect detail.' : 'Zoom is off.'}
      </p>
    </div>
  );
}
