import React, { useState, useRef } from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';

import { Language } from '../types';

interface ScrollToTopButtonProps {
  showInTabs: string[];
  activeTab: string;
  lang?: Language;
}

const DEFAULT_BOTTOM = 48;
const DEFAULT_RIGHT = 12;

export const ScrollToTopButton: React.FC<ScrollToTopButtonProps> = ({
  showInTabs,
  activeTab,
  lang = 'hi',
}) => {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const dragState = useRef<{
    active: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    origLeft: number;
    origTop: number;
  }>({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    origLeft: 0,
    origTop: 0,
  });
  const containerRef = useRef<HTMLDivElement | null>(null);

  if (!showInTabs.includes(activeTab)) {
    return null;
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    dragState.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      origLeft: rect.left,
      origTop: rect.top,
    };
    try {
      el.setPointerCapture(e.pointerId);
    } catch {
      // ignore inactive pointer capture errors
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return;
    const dx = e.clientX - dragState.current.startX;
    const dy = e.clientY - dragState.current.startY;
    if (!dragState.current.moved && Math.hypot(dx, dy) > 6) {
      dragState.current.moved = true;
    }
    if (!dragState.current.moved) return;

    const el = containerRef.current;
    const w = el?.offsetWidth ?? 40;
    const h = el?.offsetHeight ?? 84;
    const clampedX = Math.max(8, Math.min(window.innerWidth - w - 8, dragState.current.origLeft + dx));
    const clampedY = Math.max(48, Math.min(window.innerHeight - h - 16, dragState.current.origTop + dy));
    setPos({ x: clampedX, y: clampedY });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return;
    dragState.current.active = false;
    try {
      containerRef.current?.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const scrollToTop = () => {
    if (dragState.current.moved) {
      dragState.current.moved = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToBottom = () => {
    if (dragState.current.moved) {
      dragState.current.moved = false;
      return;
    }
    const maxScroll = Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight
    );
    window.scrollTo({ top: maxScroll, behavior: 'smooth' });
  };

  const positionStyle: React.CSSProperties = pos
    ? { left: `${pos.x}px`, top: `${pos.y}px` }
    : { right: `${DEFAULT_RIGHT}px`, bottom: `${DEFAULT_BOTTOM}px` };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{ ...positionStyle, touchAction: 'none' }}
      className="fixed z-40 flex flex-col items-center rounded-full bg-teal-900/90 dark:bg-teal-950/95 backdrop-blur-xs border border-amber-400/50 shadow-lg overflow-hidden select-none cursor-grab active:cursor-grabbing"
      aria-label={lang === 'hi' ? 'ऊपर और नीचे स्क्रॉल करें' : lang === 'pa' ? 'ਉੱਪਰ ਤੇ ਹੇਠਾਂ ਸਕ੍ਰੋਲ ਕਰੋ' : 'Scroll Up and Down Controls'}
    >
      <button
        type="button"
        onClick={scrollToTop}
        className="w-8 h-8 flex items-center justify-center text-amber-200 hover:bg-white/10 active:scale-90 transition-colors cursor-pointer"
        title={lang === 'hi' ? 'ऊपर जाएं' : lang === 'pa' ? 'ਉੱਪਰ ਜਾਓ' : 'Scroll to Top'}
        aria-label={lang === 'hi' ? 'ऊपर जाएं' : lang === 'pa' ? 'ਉੱਪਰ ਜਾਓ' : 'Scroll to Top'}
      >
        <ArrowUp className="w-3.5 h-3.5" />
      </button>
      <div className="w-4 h-px bg-amber-400/35" />
      <button
        type="button"
        onClick={scrollToBottom}
        className="w-8 h-8 flex items-center justify-center text-amber-200 hover:bg-white/10 active:scale-90 transition-colors cursor-pointer"
        title={lang === 'hi' ? 'नीचे जाएं' : lang === 'pa' ? 'ਹੇਠਾਂ ਜਾਓ' : 'Scroll to Bottom'}
        aria-label={lang === 'hi' ? 'नीचे जाएं' : lang === 'pa' ? 'ਹੇਠਾਂ ਜਾਓ' : 'Scroll to Bottom'}
      >
        <ArrowDown className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
