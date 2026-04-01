import 'katex/dist/katex.min.css';
import katex from 'katex';
import { useEffect, useRef } from 'react';

interface MathProps {
  formula: string;
  display?: boolean;
}

export function LatexMath({ formula, display = false }: MathProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (ref.current) {
      katex.render(formula, ref.current, {
        throwOnError: false,
        displayMode: display,
      });
    }
  }, [formula, display]);

  return <span ref={ref} />;
}
