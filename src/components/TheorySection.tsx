import { useState, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp, BookOpen } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface TheorySectionProps {
  children: ReactNode;
  themeColor: string;
}

export function TheorySection({ children, themeColor }: TheorySectionProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mt-12 border-t border-[var(--border-light)] pt-8">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all shadow-sm",
          isOpen 
            ? "bg-[var(--text-primary)] text-[var(--bg-primary)]" 
            : "bg-white text-[var(--text-primary)] border border-[var(--border-medium)] hover:bg-[var(--bg-secondary)]"
        )}
      >
        <BookOpen className="w-4 h-4" />
        {isOpen ? "이론 설명 닫기" : "관련 이론 및 법칙 확인하기"}
        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="mt-8 p-8 bg-[var(--bg-secondary)] rounded-3xl border border-[var(--border-light)] prose prose-sm max-w-none">
              <div className="space-y-8 text-[var(--text-primary)]">
                {children}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
