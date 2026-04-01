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

export function Problem3() {
  const [v, setV] = useState(10);
  const [rho, setRho] = useState(1000);
  const [d, setD] = useState(4);
  const [D, setD_large] = useState(6);

  const RHO_AIR = 1.204;
  const G = 9.81;

  const results = useMemo(() => {
    const d_m = d / 1000;
    const D_m = D / 1000;
    const A_ratio = (D_m * D_m) / (d_m * d_m);
    const v_jet = v * A_ratio;
    const dP = 0.5 * RHO_AIR * v_jet * v_jet;
    const h_m = dP / (rho * G);
    const h_cm = h_m * 100;

    let regime = { text: "흐름 없음", color: "bg-[#F1EFE8] text-[#5F5E5A]" };
    if (h_cm >= 20) regime = { text: "강한 분사", color: "bg-[#FAECE7] text-[#712B13]" };
    else if (h_cm >= 5) regime = { text: "안정적 분무", color: "bg-[#E1F5EE] text-[#0F6E56]" };
    else if (h_cm >= 0.5) regime = { text: "약한 상승", color: "bg-[#E6F1FB] text-[#185FA5]" };

    return { dP, h_cm, regime };
  }, [v, rho, d, D]);

  const chartData = useMemo(() => {
    const labels = Array.from({ length: 31 }, (_, i) => i);
    const data = labels.map(speed => {
      const d_m = d / 1000;
      const D_m = D / 1000;
      const A_ratio = (D_m * D_m) / (d_m * d_m);
      const v_jet = speed * A_ratio;
      const dP = 0.5 * RHO_AIR * v_jet * v_jet;
      return (dP / (rho * G)) * 100;
    });

    return {
      labels,
      datasets: [
        {
          label: '상승 높이 h (cm)',
          data,
          borderColor: '#378ADD',
          borderWidth: 2,
          pointRadius: labels.map(l => l === v ? 5 : 0),
          pointBackgroundColor: '#1D9E75',
          pointBorderColor: '#085041',
          tension: 0.4
        }
      ]
    };
  }, [rho, d, D, v]);

  return (
    <ProblemLayout
      id="p3"
      title="문제 3. 액체 상승"
      subtitle="Liquid Rise"
      themeColor="var(--p3)"
    >
      <div className="mb-8">
        <p className="text-[var(--text-primary)] leading-relaxed">
          액체가 담긴 용기 속에 빨대를 넣고, 그 윗부분에 다른 빨대를 두어 바람을 불면 용기 속의 액체가 빨대를 따라 올라오며 분사될 수 있다. 이 현상을 설명하고 관련 변인을 탐구하시오.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div className="bg-[var(--bg-secondary)] p-6 rounded-2xl border border-[var(--border-light)] space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-[var(--text-muted)] uppercase">압력 강하</p>
                <LatexMath formula="\Delta P = \frac{1}{2}\rho_{air}v^2" display />
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-[var(--text-muted)] uppercase">상승 높이</p>
                <LatexMath formula="h = \frac{\rho_{air}\,v^2}{2\,\rho_{liquid}\,g}" display />
              </div>
            </div>
          </div>

          <div className="bg-[var(--bg-secondary)] p-6 rounded-2xl border border-[var(--border-light)] overflow-hidden">
            <svg width="100%" viewBox="0 0 680 460" className="w-full h-auto">
              <rect x="200" y="200" width="200" height="200" rx="6" fill="#E6F1FB" stroke="#185FA5" strokeWidth="1.5" />
              <rect x="202" y="280" width="196" height="118" fill="url(#liqGrad)" />
              <defs>
                <linearGradient id="liqGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#5DCAA5" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#1D9E75" stopOpacity="0.9" />
                </linearGradient>
              </defs>
              <path d="M202 280 Q230 276 260 280 Q290 284 320 280 Q350 276 380 280 Q396 278 398 280" fill="none" stroke="#0F6E56" strokeWidth="1" opacity="0.6" />
              
              <rect x="282" y="80" width="20" height="210" rx="3" fill="#F1EFE8" stroke="#888780" strokeWidth="1.5" />
              <rect x="284" y={190 + (10 - v) * 2} width="16" height={100 - (10 - v) * 2} fill="#1D9E75" opacity="0.75" />
              <line x1="282" y1={190 + (10 - v) * 2} x2="302" y2={190 + (10 - v) * 2} stroke="#0F6E56" strokeWidth="2" />

              <rect x="100" y="174" width="182" height="14" rx="3" fill="#F1EFE8" stroke="#888780" strokeWidth="1.5" />
              
              <g className="animate-pulse">
                <line x1="108" y1="181" x2="148" y2="181" stroke="#378ADD" strokeWidth="2" />
                <line x1="152" y1="181" x2="192" y2="181" stroke="#378ADD" strokeWidth="2" />
                <line x1="196" y1="181" x2="236" y2="181" stroke="#378ADD" strokeWidth="2.5" />
                <line x1="240" y1="181" x2="268" y2="181" stroke="#185FA5" strokeWidth="3" />
              </g>

              <line x1="304" y1="181" x2="370" y2="181" stroke="#185FA5" strokeWidth="2.5" />
              <line x1="374" y1="181" x2="430" y2="181" stroke="#378ADD" strokeWidth="2" />

              {v > 15 && (
                <g>
                  <circle cx="448" cy="175" r="3" fill="#1D9E75" opacity="0.8" />
                  <circle cx="460" cy="170" r="2.5" fill="#1D9E75" opacity="0.7" />
                  <circle cx="455" cy="182" r="2" fill="#1D9E75" opacity="0.6" />
                </g>
              )}

              <rect x="48" y="162" width="44" height="26" rx="4" fill="#E6F1FB" stroke="#185FA5" strokeWidth="0.5" />
              <text x="70" y="180" textAnchor="middle" className="text-[10px] fill-[#0C447C]">P₀</text>

              <rect x="306" y="150" width="78" height="26" rx="4" fill="#FCEBEB" stroke="#A32D2D" strokeWidth="0.5" />
              <text x="345" y="168" textAnchor="middle" className="text-[10px] fill-[#791F1F]">P &lt; P₀</text>

              <text x="322" y="235" className="text-[10px] fill-[var(--text-muted)]">h (상승 높이)</text>
              
              <rect x="80" y="430" width="530" height="22" rx="4" fill="var(--bg-secondary)" />
              <text x="345" y="445" textAnchor="middle" className="text-[10px] fill-[var(--text-secondary)]">h = ρ_air · v² / (2 · ρ_liquid · g) → 빠를수록, 가벼운 액체일수록 더 높이 올라감</text>
            </svg>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-[var(--bg-secondary)] p-3 rounded-xl text-center">
              <div className="text-[10px] text-[var(--text-muted)] mb-1">압력 강하 ΔP</div>
              <div className="text-sm font-bold">{results.dP.toFixed(1)} Pa</div>
            </div>
            <div className="bg-[var(--bg-secondary)] p-3 rounded-xl text-center">
              <div className="text-[10px] text-[var(--text-muted)] mb-1">이론적 상승 높이 h</div>
              <div className="text-sm font-bold">{results.h_cm.toFixed(1)} cm</div>
            </div>
            <div className="bg-[var(--bg-secondary)] p-3 rounded-xl text-center">
              <div className="text-[10px] text-[var(--text-muted)] mb-1">분무 상태</div>
              <div className={`text-[10px] font-bold px-2 py-0.5 rounded-full inline-block ${results.regime.color}`}>{results.regime.text}</div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <label>바람 속도 v (m/s)</label>
                <span>{v} m/s</span>
              </div>
              <input type="range" min="1" max="30" step="1" value={v} onChange={(e) => setV(Number(e.target.value))} className="w-full accent-[var(--p3)]" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <label>액체 밀도 ρ (kg/m³)</label>
                <span>{rho} kg/m³</span>
              </div>
              <input type="range" min="600" max="1400" step="10" value={rho} onChange={(e) => setRho(Number(e.target.value))} className="w-full accent-[var(--p3)]" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <label>수직 빨대 내경 d (mm)</label>
                <span>{d} mm</span>
              </div>
              <input type="range" min="2" max="10" step="0.5" value={d} onChange={(e) => setD(Number(e.target.value))} className="w-full accent-[var(--p3)]" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <label>수평 빨대 내경 D (mm)</label>
                <span>{D} mm</span>
              </div>
              <input type="range" min="3" max="12" step="0.5" value={D} onChange={(e) => setD_large(Number(e.target.value))} className="w-full accent-[var(--p3)]" />
            </div>
          </div>

          <div className="bg-[var(--bg-secondary)] p-4 rounded-2xl border border-[var(--border-light)] h-[200px]">
            <Line
              data={chartData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  x: { title: { display: true, text: '속도 v (m/s)', font: { size: 10 } } },
                  y: { title: { display: true, text: '높이 h (cm)', font: { size: 10 } }, min: 0, max: 60 }
                },
                plugins: { legend: { display: false } }
              }}
            />
          </div>

          <div className="flex gap-2">
            <button onClick={() => { setRho(1000); setV(10); }} className="flex-1 py-2 text-xs font-bold rounded-lg border border-[var(--border-medium)] hover:bg-[var(--bg-tertiary)] transition-colors">물 (기본)</button>
            <button onClick={() => { setRho(789); setV(10); }} className="flex-1 py-2 text-xs font-bold rounded-lg border border-[var(--border-medium)] hover:bg-[var(--bg-tertiary)] transition-colors">에탄올</button>
            <button onClick={() => { setRho(1261); setV(10); }} className="flex-1 py-2 text-xs font-bold rounded-lg border border-[var(--border-medium)] hover:bg-[var(--bg-tertiary)] transition-colors">글리세롤</button>
          </div>
        </div>
      </div>

      <TheorySection themeColor="var(--p3)">
        <div>
          <h3 className="text-xl font-bold mb-4">1. 현상 요약</h3>
          <p>액체가 담긴 용기 속에 빨대를 넣고, 그 윗부분에 다른 빨대를 두어 바람을 불면 용기 속의 액체가 빨대를 따라 올라오며 분사되는 현상입니다. 이는 베르누이 원리에 의한 압력 차이로 발생하는 현상으로, 향수 분무기나 페인트 스프레이 등의 기본 원리가 됩니다.</p>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">2. 핵심 물리 법칙</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>베르누이 원리 (Bernoulli's Principle):</strong> 유체의 속력이 증가하면 압력이 감소합니다. 수평 빨대 끝에서 공기가 빠르게 지나가면 그 지점의 압력이 대기압보다 낮아집니다.</li>
            <li><strong>연속 방정식 (Equation of Continuity):</strong> 유체가 흐르는 관의 단면적이 좁아지면 유속이 빨라집니다. <LatexMath formula="A_1 v_1 = A_2 v_2" /></li>
            <li><strong>정역학적 압력 (Hydrostatic Pressure):</strong> 액체 기둥의 높이에 따른 압력 차이는 <LatexMath formula="P = \rho g h" />로 결정됩니다.</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">3. 압력 강하와 상승 높이 분석</h3>
          <p>수평 빨대에서 나오는 공기의 속도를 <LatexMath formula="v" />라고 할 때, 빨대 끝부분의 압력 <LatexMath formula="P" />는 대기압 <LatexMath formula="P_0" />보다 낮아지며 그 차이 <LatexMath formula="\Delta P" />는 다음과 같습니다:</p>
          <div className="my-4 flex justify-center">
            <LatexMath formula="\Delta P = P_0 - P = \frac{1}{2}\rho_{air}v^2" display />
          </div>
          <p>이 압력 차이가 액체를 밀어 올리는 힘이 되며, 액체가 높이 <LatexMath formula="h" />까지 올라왔을 때의 평형 조건은 다음과 같습니다:</p>
          <div className="my-4 flex justify-center">
            <LatexMath formula="\Delta P = \rho_{liquid}gh" display />
          </div>
          <p>따라서 이론적인 상승 높이 <LatexMath formula="h" />는 다음과 같이 유도됩니다:</p>
          <div className="my-4 flex justify-center">
            <LatexMath formula="h = \frac{\rho_{air}v^2}{2\rho_{liquid}g}" display />
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">4. 관련 변인 탐구</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>바람의 속도 (v):</strong> 속도의 제곱에 비례하여 높이가 급격히 증가합니다.</li>
            <li><strong>액체의 밀도 (ρ_liquid):</strong> 밀도가 작을수록(가벼울수록) 같은 압력 차에서 더 높이 올라갑니다.</li>
            <li><strong>빨대의 배치와 구조:</strong> 두 빨대 사이의 간격, 각도, 내경 등이 실제 분무 효율에 큰 영향을 미칩니다.</li>
          </ul>
        </div>
      </TheorySection>
    </ProblemLayout>
  );
}
