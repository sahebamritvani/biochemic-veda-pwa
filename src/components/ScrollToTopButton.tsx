import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

interface ScrollToTopButtonProps {
  showInTabs: string[];
  activeTab: string;
}

export const ScrollToTopButton: React.FC<ScrollToTopButtonProps> = ({
  showInTabs,
  activeTab,
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!showInTabs.includes(activeTab) || !isVisible) {
    return null;
  }

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-28 sm:bottom-20 left-3.5 sm:left-5 z-40 p-2.5 sm:p-3 rounded-full bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-xl hover:from-amber-700 hover:to-amber-800 active:scale-95 transition-all cursor-pointer border border-amber-300/50 flex items-center justify-center animate-fade-in group"
      title="Scroll to Top"
      aria-label="Scroll to Top"
    >
      <ArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
    </button>
  );
};
