import { ReactNode } from 'react';
import { cn } from '@/src/lib/utils';

interface ProblemLayoutProps {
  id: string;
  title: string;
  subtitle?: string;
  themeColor: string;
  children: ReactNode;
  className?: string;
}

export function ProblemLayout({
  id,
  title,
  subtitle,
  themeColor,
  children,
  className,
}: ProblemLayoutProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-12 border-b border-[var(--border-light)] last:border-0",
        className
      )}
    >
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-8">
          <div
            className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3"
            style={{ backgroundColor: `${themeColor}20`, color: themeColor }}
          >
            {id.toUpperCase()}
          </div>
          <h2 className="text-3xl font-bold tracking-tight mb-2">{title}</h2>
          {subtitle && (
            <p className="text-lg text-[var(--text-secondary)] italic font-serif">
              {subtitle}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
