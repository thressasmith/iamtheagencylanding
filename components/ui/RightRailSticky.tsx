import React from 'react';

interface RightRailStickyProps {
  children: React.ReactNode;
  className?: string;
}

export function RightRailSticky({ children, className = '' }: RightRailStickyProps) {
  return (
    <aside className={`lg:sticky lg:top-8 ${className}`}>
      {children}
    </aside>
  );
}
