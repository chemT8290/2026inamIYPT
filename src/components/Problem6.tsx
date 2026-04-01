import { useState, useMemo } from 'react';
import { ProblemLayout } from './ProblemLayout';
import { LatexMath } from './LatexMath';
import { TheorySection } from './TheorySection';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);
import { cn } from '@/src/lib/utils';

const MATS = [
  { label: 'Cu', sigma: 3.8e7, color: '#D85A30' },
  { label: 'Al', sigma: 3.5e7, color: '#888780' },
  { label: 'Fe', sigma: 1.0e7, color: '#5F5E5A' },
  { label: 'SUS', sigma: 0.14e7, color: '#B4B2A9' },
  { label: 'C', sigma: 0.006e7, color: '#2C2C2A' },
];

export function Problem6() {
  const [v, setV] = useState(1.5);
  const [B, setB] = useState(0.5);
  const [r, setR] = useState(2);
  const [matIndex, setMatIndex] = useState(1); // Al
  const [d, setD] = useState(5);
  const [m, setM] = useState(20);
  const [T, setT] = useState(20);

  const results = useMemo(() => {
    const sigma0 = MATS[matIndex].sigma;
    const sigma = sigma0 / (1 + 0.004 * (T - 20));
    const r_m = r / 100;
    const d_m = d / 1000;
    const m_kg = m / 1000;
    const k = 0.3; // Shape factor

    const F = k * sigma * B ** 2 * v ** 2 * r_m ** 4 * d_m;
    const W = m_kg * 9.81;
    const a_net = Math.max(0, (F - W) / m_kg);
    const h_mm = F > W ? ((a_net * 0.02) ** 2 / (2 * 9.81)) * 1000 : 0;

    let status = "반발력 매우 약함";
    let statusColor = "text-[var(--text-muted)]";
    if (F >= W * 3) { status = "강한 반발력 - 점프!"; statusColor = "text-[#639922]"; }
    else if (F >= W) { status = "들뜨거나 약한 점프"; statusColor = "text-[#97C459]"; }
    else if (F >= W * 0.5) { status = "진동/미끄러짐"; statusColor = "text-[#EF9F27]"; }

    return { F: F * 1000, a: a_net, h: h_mm, W: W * 1000, status, statusColor };
  }, [v, B, r, matIndex, d, m, T]);

  return (
    <ProblemLayout
      id="p6"
      title="문제 6. Jumping Object"
      subtitle="Jumping Object"
      themeColor="var(--p6)"
    >
      <div className="mb-8">
        <p className="text-[var(--text-primary)] leading-relaxed">
          금속 물체 근처에서 자석을 빠르게 움직이면 어떤 물체는 순간적으로 밀려나거나 ‘점프’하는 것을 관찰할 수 있다. 이 현상을 설명하고, 관련 변인을 탐구하시오.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-[var(--bg-secondary)] p-6 rounded-2xl border border-[var(--border-light)] space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-[var(--text-muted)] uppercase">패러데이 법칙</p>
                <LatexMath formula="\mathcal{E} = -\frac{d\Phi_B}{dt}" display />
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-[var(--text-muted)] uppercase">반발력 비례관계</p>
                <LatexMath formula="F \propto \sigma B^2 v^2 r^4 d" display />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <label>이동 속도 v (m/s)</label>
                <span>{v.toFixed(1)} m/s</span>
              </div>
              <input type="range" min="0.1" max="5.0" step="0.1" value={v} onChange={(e) => setV(Number(e.target.value))} className="w-full accent-[var(--p6)]" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <label>자기장 세기 B (T)</label>
                <span>{B.toFixed(2)} T</span>
              </div>
              <input type="range" min="0.1" max="1.5" step="0.05" value={B} onChange={(e) => setB(Number(e.target.value))} className="w-full accent-[var(--p6)]" />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-[var(--text-muted)] uppercase">재료 선택</label>
              <select value={matIndex} onChange={(e) => setMatIndex(Number(e.target.value))} className="w-full bg-[var(--bg-secondary)] border border-[var(--border-medium)] rounded-lg p-2 text-xs">
                {MATS.map((m, i) => (
                  <option key={m.label} value={i}>{m.label} (σ={m.sigma.toExponential(1)})</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <label>물체 질량 m (g)</label>
                <span>{m} g</span>
              </div>
              <input type="range" min="2" max="100" step="2" value={m} onChange={(e) => setM(Number(e.target.value))} className="w-full accent-[var(--p6)]" />
            </div>
          </div>

          <div className="bg-[var(--bg-secondary)] p-4 rounded-xl space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-[10px] text-[var(--text-muted)]">반발력 F</span>
              <span className="text-sm font-bold">{results.F.toFixed(1)} mN</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[10px] text-[var(--text-muted)]">점프 높이 h</span>
              <span className="text-sm font-bold text-[#D85A30]">{results.h.toFixed(1)} mm</span>
            </div>
            <div className={cn("text-[10px] font-bold text-center pt-2 border-t border-[var(--border-light)]", results.statusColor)}>
              {results.status}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[var(--bg-secondary)] p-4 rounded-2xl border border-[var(--border-light)] h-[240px]">
            <Line
              data={{
                labels: Array.from({ length: 51 }, (_, i) => i / 10),
                datasets: [
                  {
                    label: '반발력 F (mN)',
                    data: Array.from({ length: 51 }, (_, i) => {
                      const speed = i / 10;
                      const sigma = MATS[matIndex].sigma / (1 + 0.004 * (T - 20));
                      const r_m = r / 100;
                      const d_m = d / 1000;
                      return 0.3 * sigma * B ** 2 * speed ** 2 * r_m ** 4 * d_m * 1000;
                    }),
                    borderColor: '#D85A30',
                    borderWidth: 2,
                    pointRadius: 0,
                    tension: 0.4
                  },
                  {
                    label: '무게 W (mN)',
                    data: Array(51).fill(results.W),
                    borderColor: '#888780',
                    borderWidth: 1,
                    borderDash: [5, 5],
                    pointRadius: 0,
                  }
                ]
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  x: { title: { display: true, text: '속도 v (m/s)', font: { size: 10 } } },
                  y: { title: { display: true, text: '힘 (mN)', font: { size: 10 } }, min: 0 }
                },
                plugins: {
                  legend: { labels: { font: { size: 10 } } }
                }
              }}
            />
          </div>

          <div className="bg-[var(--bg-secondary)] p-4 rounded-2xl border border-[var(--border-light)] overflow-hidden">
            <svg width="100%" viewBox="0 0 680 300" className="w-full h-auto">
              <ellipse cx="340" cy="250" rx="180" ry="28" fill="#D3D1C7" stroke="#5F5E5A" strokeWidth="1.5" />
              <rect x="160" y="225" width="360" height="32" fill="#D3D1C7" />
              <ellipse cx="340" cy="225" rx="180" ry="28" fill="#B4B2A9" stroke="#5F5E5A" strokeWidth="1.5" />
              
              <g className="animate-bounce" style={{ animationDuration: '2s' }}>
                <rect x="295" y="80" width="90" height="50" rx="8" fill="#E6F1FB" stroke="#185FA5" strokeWidth="1.5" />
                <rect x="295" y="80" width="44" height="50" rx="8" fill="#FCEBEB" stroke="#A32D2D" />
                <text x="317" y="110" textAnchor="middle" className="text-xs font-bold fill-[#791F1F]">S</text>
                <text x="362" y="110" textAnchor="middle" className="text-xs font-bold fill-[#0C447C]">N</text>
              </g>

              <line x1="340" y1="140" x2="340" y2="180" stroke="#E24B4A" strokeWidth="2" markerEnd="url(#arrow-red)" />
              
              <ellipse cx="300" cy="230" rx="55" ry="12" fill="none" stroke="#D85A30" strokeWidth="2" strokeDasharray="8 5" className="animate-[spin_4s_linear_infinite]" />
              <ellipse cx="380" cy="232" rx="42" ry="10" fill="none" stroke="#BA7517" strokeWidth="1.5" strokeDasharray="7 5" className="animate-[spin_5s_linear_infinite_reverse]" />
            </svg>
          </div>
        </div>
      </div>

      <TheorySection themeColor="var(--p6)">
        <div>
          <h3 className="text-xl font-bold mb-4">1. 현상 요약</h3>
          <p>도체판 위에서 자석을 빠르게 움직이거나, 변화하는 자기장을 가할 때 도체 물체가 공중으로 튀어 오르는 현상입니다. 이는 전자기 유도에 의해 도체 내부에 형성된 와전류(Eddy Current)와 외부 자기장 사이의 상호작용으로 발생하는 자기적 반발력(척력) 때문입니다.</p>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">2. 핵심 물리 법칙</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>패러데이 전자기 유도 법칙:</strong> 도체를 통과하는 자기 선속이 변하면 도체 내부에 유도 기전력이 발생합니다. <LatexMath formula="\mathcal{E} = -N \frac{d\Phi_B}{dt}" /></li>
            <li><strong>렌츠의 법칙 (Lenz's Law):</strong> 유도 전류는 자기장의 변화를 방해하려는 방향으로 자기장을 형성합니다. 자석이 다가오면 밀어내고, 멀어지면 당기려는 힘이 발생합니다.</li>
            <li><strong>와전류 (Eddy Current):</strong> 변화하는 자기장 내의 도체 내부에 소용돌이 형태로 흐르는 유도 전류입니다.</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">3. 반발력의 원리와 수식</h3>
          <p>도체 내부에 유도된 와전류는 자석의 자기장과 상호작용하여 로런츠 힘을 만들어냅니다. 이 힘 중 수직 성분이 물체의 무게보다 커지면 물체가 위로 뛰어오르게 됩니다. 반발력 <LatexMath formula="F" />의 크기는 대략 다음과 같은 관계를 가집니다:</p>
          <div className="my-4 flex justify-center">
            <LatexMath formula="F \propto \sigma \cdot B^2 \cdot v^2 \cdot L^4 \cdot d" display />
          </div>
          <p>여기서 <LatexMath formula="\sigma" />는 전기 전도도, <LatexMath formula="B" />는 자기장 세기, <LatexMath formula="v" />는 상대 속도, <LatexMath formula="L" />은 도체의 크기, <LatexMath formula="d" />는 두께를 의미합니다.</p>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">4. 관련 변인 탐구</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>도체의 재질 (전도도 σ):</strong> 구리(Cu)나 알루미늄(Al)과 같이 전도도가 높은 금속일수록 와전류가 강하게 형성되어 더 높이 점프합니다.</li>
            <li><strong>자기장의 변화율 (v):</strong> 자석을 더 빠르게 움직일수록 자기 선속의 변화가 급격해져 더 큰 유도 기전력이 발생합니다.</li>
            <li><strong>온도 (T):</strong> 금속의 온도가 올라가면 원자 진동으로 인해 전자 흐름이 방해받아 전도도가 낮아지며, 결과적으로 반발력이 약해집니다.</li>
          </ul>
        </div>
      </TheorySection>
    </ProblemLayout>
  );
}
