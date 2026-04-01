import { Problem1 } from './components/Problem1';
import { Problem2 } from './components/Problem2';
import { Problem3 } from './components/Problem3';
import { Problem4 } from './components/Problem4';
import { Problem5 } from './components/Problem5';
import { Problem6 } from './components/Problem6';
import { motion } from 'motion/react';
import { Atom, ChevronDown } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] selection:bg-[var(--p4)] selection:text-white">
      {/* Hero Section */}
      <header className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-[var(--bg-secondary)] border-b border-[var(--border-light)]">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.1" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center z-10 px-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[var(--border-medium)] shadow-sm mb-8">
            <Atom className="w-4 h-4 text-[var(--p4)]" />
            <span className="text-xs font-bold tracking-widest uppercase text-[var(--text-secondary)]">IYPF 2026</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 leading-none">
            INCHEON YOUTH<br />
            <span className="text-[var(--p4)]">PHYSICS</span> FESTIVAL
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-[var(--text-secondary)] font-serif italic mb-12">
            인천 청소년 물리 페스티벌: 탐구와 토론으로 여는 물리적 통찰의 세계
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#p1" className="px-8 py-4 bg-[var(--text-primary)] text-[var(--bg-primary)] rounded-full font-bold hover:scale-105 transition-transform">탐구 시작하기</a>
          </div>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10"
        >
          <ChevronDown className="w-6 h-6 text-[var(--text-muted)]" />
        </motion.div>
      </header>

      {/* Navigation Rail */}
      <nav className="sticky top-0 z-50 bg-[var(--bg-primary)]/80 backdrop-blur-md border-b border-[var(--border-light)]">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="font-black text-xl tracking-tighter">IYPF<span className="text-[var(--p4)]">26</span></div>
          <div className="hidden md:flex gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <a key={i} href={`#p${i}`} className="text-xs font-bold uppercase tracking-widest hover:text-[var(--p4)] transition-colors">Problem {i}</a>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <Problem1 />
        <Problem2 />
        <Problem3 />
        <Problem4 />
        <Problem5 />
        <Problem6 />
      </main>

      {/* Footer */}
      <footer className="bg-[var(--bg-secondary)] py-20 border-t border-[var(--border-light)]">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="mb-8 opacity-50 grayscale">
            <img src="https://picsum.photos/seed/physics/200/50" alt="Sponsors" className="mx-auto" referrerPolicy="no-referrer" />
          </div>
          <p className="text-sm text-[var(--text-muted)] mb-4">
            © 2026 인천광역시교육청 · 인천대학교 무한상상연구소 · 인천광역시 고등학교 물리교과연구회
          </p>
        </div>
      </footer>
    </div>
  );
}
