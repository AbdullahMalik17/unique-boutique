import React from 'react';

interface IconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
  size?: number;
}

/**
 * Royal Monogram Crest for Unique Boutique Digital Atelier Bahawalpur
 */
export function CraftMonogram({ className = "w-6 h-6", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
      <polygon points="24,6 42,24 24,42 6,24" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.6" />
      <path
        d="M17 16V28C17 31.866 20.134 35 24 35C27.866 35 31 31.866 31 28V16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M20 22C20 19.7909 21.7909 18 24 18C26.2091 18 28 19.7909 28 22C28 24.2091 26.2091 26 24 26C21.7909 26 20 27.7909 20 30"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="24" cy="13" r="1.5" fill="currentColor" />
    </svg>
  );
}

/**
 * Mukesh Needle & Twisted Metal Wire Icon
 */
export function MukeshNeedleIcon({ className = "w-5 h-5", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path d="M4 20L18 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M17 5L19 7L20.5 4.5L18 3.5L17 5Z" stroke="currentColor" strokeWidth="1" fill="none" />
      <ellipse cx="18.5" cy="5.5" rx="0.75" ry="1.5" transform="rotate(-45 18.5 5.5)" fill="currentColor" />
      {/* Dana wire twist loop */}
      <path
        d="M7 17C6 15 7 13 9 13C11 13 11 16 9 17C7.5 17.8 7 19.5 8 21"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeDasharray="1.5 1.5"
      />
      <circle cx="9" cy="14" r="1" fill="currentColor" />
      <circle cx="13" cy="10" r="1" fill="currentColor" />
      <circle cx="15" cy="8" r="1" fill="currentColor" />
    </svg>
  );
}

/**
 * Scalloped Gota Patti Ribbon Icon
 */
export function GotaRibbonIcon({ className = "w-5 h-5", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M2 12C4 9 6 9 8 12C10 15 12 15 14 12C16 9 18 9 20 12C21 13.5 22 13.5 22 12"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M2 8C4 5 6 5 8 8C10 11 12 11 14 8C16 5 18 5 20 8C21 9.5 22 9.5 22 8"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M2 16C4 13 6 13 8 16C10 19 12 19 14 16C16 13 18 13 20 16C21 17.5 22 17.5 22 16"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.5"
      />
      <polygon points="8,10 9,12 8,14 7,12" stroke="currentColor" strokeWidth="0.8" fill="none" />
      <polygon points="14,10 15,12 14,14 13,12" stroke="currentColor" strokeWidth="0.8" fill="none" />
      <polygon points="20,10 21,12 20,14 19,12" stroke="currentColor" strokeWidth="0.8" fill="none" />
    </svg>
  );
}

/**
 * Handloom Warp & Weft Craft Icon
 */
export function LoomCraftIcon({ className = "w-5 h-5", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="1" stroke="currentColor" strokeWidth="1" />
      <line x1="7" y1="3" x2="7" y2="21" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 2" />
      <line x1="12" y1="3" x2="12" y2="21" stroke="currentColor" strokeWidth="1" />
      <line x1="17" y1="3" x2="17" y2="21" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 2" />
      <line x1="3" y1="8" x2="21" y2="8" stroke="currentColor" strokeWidth="0.8" />
      <line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" strokeWidth="1" />
      <line x1="3" y1="16" x2="21" y2="16" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="0.8" fill="none" />
    </svg>
  );
}

/**
 * Bahawalpur Princely State Royal Seal Icon
 */
export function RoyalSealIcon({ className = "w-5 h-5", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1" />
      <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="0.6" strokeDasharray="1.5 1.5" />
      <path
        d="M12 4.5L13.5 8.5L17.5 9L14.5 12L15.5 16L12 14L8.5 16L9.5 12L6.5 9L10.5 8.5L12 4.5Z"
        stroke="currentColor"
        strokeWidth="0.9"
        fill="none"
      />
      <circle cx="12" cy="11.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

/**
 * Bespoke 4-Point Gold Starburst (Replaces cartoon emoji)
 */
export function GoldBurstIcon({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M12 2C12 7.5 16.5 12 22 12C16.5 12 12 16.5 12 22C12 16.5 7.5 12 2 12C7.5 12 12 7.5 12 2Z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="currentColor"
        fillOpacity="0.15"
      />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
    </svg>
  );
}

/**
 * Hairline Tailor Measuring Tape Icon
 */
export function BespokeTapeIcon({ className = "w-5 h-5", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="0.8" />
      <line x1="12" y1="3" x2="12" y2="5" stroke="currentColor" strokeWidth="1" />
      <line x1="18.36" y1="5.64" x2="16.95" y2="7.05" stroke="currentColor" strokeWidth="0.8" />
      <line x1="21" y1="12" x2="19" y2="12" stroke="currentColor" strokeWidth="1" />
      <line x1="18.36" y1="18.36" x2="16.95" y2="16.95" stroke="currentColor" strokeWidth="0.8" />
      <line x1="12" y1="21" x2="12" y2="19" stroke="currentColor" strokeWidth="1" />
      <line x1="5.64" y1="18.36" x2="7.05" y2="16.95" stroke="currentColor" strokeWidth="0.8" />
      <line x1="3" y1="12" x2="5" y2="12" stroke="currentColor" strokeWidth="1" />
      <line x1="5.64" y1="5.64" x2="7.05" y2="7.05" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </svg>
  );
}

/**
 * Refined Luxury WhatsApp Icon with Hairline Stroke
 */
export function WhatsAppHairlineIcon({ className = "w-5 h-5", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M20.5 11.8C20.5 16.5 16.7 20.3 12 20.3C10.5 20.3 9.1 19.9 7.8 19.2L3.5 20.5L4.8 16.3C4 15 3.5 13.5 3.5 11.8C3.5 7.1 7.3 3.3 12 3.3C16.7 3.3 20.5 7.1 20.5 11.8Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 8.5C9.2 7.8 8.8 7.8 8.4 7.8C8.1 7.8 7.8 7.8 7.5 8.1C7.1 8.5 6.2 9.4 6.2 11.1C6.2 12.8 7.5 14.5 7.7 14.7C7.9 15 10.2 18.5 13.7 20C16.6 21.2 17.2 20.7 17.8 20.6C18.4 20.5 19.7 19.8 20 19C20.3 18.2 20.3 17.5 20.2 17.3C20.1 17.1 19.7 17 19.2 16.7C18.7 16.4 16.2 15.2 15.8 15C15.4 14.8 15.1 14.7 14.8 15.2C14.5 15.7 13.7 16.7 13.5 16.9C13.3 17.1 13.1 17.1 12.6 16.9C12.1 16.6 10.5 16.1 8.6 14.4C7.1 13.1 6.1 11.5 5.8 11C5.5 10.5 5.8 10.2 6 10C6.2 9.8 6.5 9.4 6.7 9.1C6.9 8.8 7 8.6 7.1 8.3C7.2 8.1 7.1 7.9 7 7.7C6.9 7.5 6.4 6.2 6.2 5.7"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Minimalist Worldwide Express Delivery Icon (DHL/FedEx tracked)
 */
export function WorldExpressIcon({ className = "w-5 h-5", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.1" />
      <ellipse cx="12" cy="12" rx="4.5" ry="9" stroke="currentColor" strokeWidth="0.8" />
      <line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" strokeWidth="0.8" />
      <path d="M5 7.5C7.5 9 10 9.5 12 9.5C14 9.5 16.5 9 19 7.5" stroke="currentColor" strokeWidth="0.7" />
      <path d="M5 16.5C7.5 15 10 14.5 12 14.5C14 14.5 16.5 15 19 16.5" stroke="currentColor" strokeWidth="0.7" />
    </svg>
  );
}

/**
 * Macro Texture Loupe / Zoom Icon
 */
export function InspectZoomIcon({ className = "w-5 h-5", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <circle cx="10.5" cy="10.5" r="7" stroke="currentColor" strokeWidth="1.2" />
      <path d="M15.5 15.5L21 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="10.5" cy="10.5" r="4" stroke="currentColor" strokeWidth="0.7" strokeDasharray="1.5 1.5" />
      <line x1="10.5" y1="8" x2="10.5" y2="13" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <line x1="8" y1="10.5" x2="13" y2="10.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Certified 100% Handmade Wax Seal Icon
 */
export function HandmadeCertificateIcon({ className = "w-5 h-5", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M12 2L14.8 4.2L18.2 4.2L19.5 7.4L22.5 9.1L21.8 12.5L23.2 15.6L20.5 17.8L20 21.2L16.6 21.8L14.4 24L12 22.8L9.6 24L7.4 21.8L4 21.2L3.5 17.8L0.8 15.6L2.2 12.5L1.5 9.1L4.5 7.4L5.8 4.2L9.2 4.2L12 2Z"
        stroke="currentColor"
        strokeWidth="0.9"
        fill="none"
      />
      <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="0.8" />
      <path d="M9.5 12L11 13.5L14.5 10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Architectural Luxury Divider with Centered Monogram / Diamond
 */
export function ArchitecturalDivider({ className = "my-8" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`}>
      <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-[#D4AF37]" />
      <div className="flex items-center gap-1.5 text-[#D4AF37]">
        <div className="w-1 h-1 bg-[#D4AF37] rotate-45" />
        <GoldBurstIcon className="w-3.5 h-3.5" />
        <div className="w-1 h-1 bg-[#D4AF37] rotate-45" />
      </div>
      <div className="h-[1px] flex-1 bg-gradient-to-r from-[#D4AF37] via-[#D4AF37]/40 to-transparent" />
    </div>
  );
}
