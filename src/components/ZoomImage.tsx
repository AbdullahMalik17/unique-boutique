'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { ZoomIn, ZoomOut } from 'lucide-react';
import { ATELIER_BLUR_DATA_URL } from '@/lib/site';

interface ZoomImageProps {
  src: string;
  alt: string;
}

/**
 * High-Performance Couture Garment Loupe
 * Uses Next.js optimized WebP/AVIF <Image> + GPU transform scaling instead of raw 6–9 MB PNG backgroundImage.
 */
export function ZoomImage({ src, alt }: ZoomImageProps) {
  const [isZoomed, setIsZoomed] = useState(false);
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || !isZoomed) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setPosition({ x, y });
  };

  const toggleZoom = () => {
    setIsZoomed((prev) => {
      if (prev) setPosition({ x: 50, y: 50 });
      return !prev;
    });
  };

  return (
    <div
      ref={containerRef}
      onClick={toggleZoom}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        if (isZoomed) {
          setIsZoomed(false);
          setPosition({ x: 50, y: 50 });
        }
      }}
      className={`relative aspect-[3/4] w-full overflow-hidden bg-[#F4EFEA] select-none ${
        isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
      }`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority
        {...({ fetchPriority: 'high' } as any)}
        quality={85}
        placeholder="blur"
        blurDataURL={ATELIER_BLUR_DATA_URL}
        sizes="(max-width: 1024px) 100vw, 56vw"
        style={{
          transformOrigin: `${position.x}% ${position.y}%`,
          transform: isZoomed ? 'scale(2)' : 'scale(1)',
        }}
        className="object-cover transition-transform duration-200 ease-out"
      />

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          toggleZoom();
        }}
        aria-pressed={isZoomed}
        aria-label={isZoomed ? 'Zoom out garment detail' : 'Zoom in needlework detail'}
        className="atelier-press absolute bottom-4 right-4 min-w-[42px] min-h-[42px] px-3 py-2 bg-[#FAFAF9]/92 hover:bg-[#1C1917] text-[#1C1917] hover:text-[#FAFAF9] border border-[#E2D9C8] rounded-full shadow-md flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-medium"
      >
        {isZoomed ? (
          <>
            <ZoomOut className="w-4 h-4" aria-hidden="true" />
            <span>Reset</span>
          </>
        ) : (
          <>
            <ZoomIn className="w-4 h-4" aria-hidden="true" />
            <span>Inspect Stitch</span>
          </>
        )}
      </button>
    </div>
  );
}
