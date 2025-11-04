'use client';

import React from 'react';
import { appendUtm } from '@/lib/utm';
import { trackEvent } from '@/lib/posthog';
import { Button } from '@/components/ui/Button';

interface CtaJoinSkoolProps {
  label?: string;
  placement: string;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function CtaJoinSkool({
  label = 'Join Skool — $9/mo',
  placement,
  variant = 'primary',
  size = 'lg',
  className = '',
}: CtaJoinSkoolProps) {
  const handleClick = () => {
    // Track the click event
    trackEvent('cta_click', {
      placement,
      label,
    });

    // Build URL with UTM parameters
    const baseUrl = process.env.NEXT_PUBLIC_SKOOL_JOIN_URL || '';
    const url = appendUtm(baseUrl, placement);

    // Navigate to Skool
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleClick}
      className={className}
    >
      {label}
    </Button>
  );
}
