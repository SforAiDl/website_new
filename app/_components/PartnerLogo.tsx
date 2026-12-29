"use client";

import { useState } from "react";

interface PartnerLogoProps {
  src: string;
  alt: string;
  href: string;
  height?: string;
}

export default function PartnerLogo({ src, alt, href, height }: PartnerLogoProps) {
  const [highlighted, setHighlighted] = useState(false);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${alt} (opens in a new tab)`}
      data-highlighted={highlighted}
      onClick={() => setHighlighted(true)}
    >
      <img src={src} alt={alt} style={height ? { height } : undefined} />
    </a>
  );
}
