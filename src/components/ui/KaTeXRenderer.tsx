'use client';

import { useEffect, useRef } from 'react';
import katex from 'katex';

interface KaTeXRendererProps {
  math: string;
  display?: boolean;
  className?: string;
}

export default function KaTeXRenderer({ math, display = false, className = '' }: KaTeXRendererProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    try {
      katex.render(math, ref.current, {
        displayMode: display,
        throwOnError: false,
        trust: true,
      });
    } catch {
      if (ref.current) ref.current.textContent = math;
    }
  }, [math, display]);

  return <span ref={ref} className={className} />;
}
