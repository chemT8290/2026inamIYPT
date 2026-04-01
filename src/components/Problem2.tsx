import { useState, useEffect, useRef, useMemo } from 'react';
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

export function Problem2() {
  const [m, setM] = useState(150); // 질량 (g)
  const [I, setI] = useState(2.0); // 관성 모멘트
  const [eps, setEps] = useState(1.5); // 결합 상수
  const [history, setHistory] = useState<{ z: number; phi: number }[]>([]);
  
  const k = 100; // 용수철 상수 (N/m)
  const kappa = 1.5; // 비틀림 상수

  const stateRef = useRef({ z: 1.0, v: 0, phi: 0, omega: 0 });
  const lastUpdateRef = useRef(Date.now());

  useEffect(() => {
    let animationFrameId: number;
    
    const update = () => {
      const now = Date.now();
      const dt = Math.min((now - lastUpdateRef.current) / 1000, 0.032);
      lastUpdateRef.current = now;

      const state = stateRef.current;
      const m_kg = m / 1000;

      // a_z = (-k*z - 0.5*eps*phi) / m
      // a_phi = (-kappa*phi - 0.5*eps*z) / I

      const az = (-k * state.z - 0.5 * eps * state.phi) / m_kg;
      const aphi = (-kappa * state.phi - 0.5 * eps * state.z) / I;

      // Simple Euler-Cromer
      state.v += az * dt;
      state.omega += aphi * dt;
      state.z += state.v * dt;
      state.phi += state.omega * dt;

      // Damping
      state.v *= 0.999;
      state.omega *= 0.999;

      setHistory(prev => {
        const next = [...prev, { z: state.z, phi: state.phi }];
        return next.slice(-100);
      });

      animationFrameId = requestAnimationFrame(update);
    };

    animationFrameId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animationFrameId);
  }, [m, I, eps]);

  const setIC = (type: 'z' | 'phi' | 'both') => {
    stateRef.current = {
      z: type === 'phi' ? 0 : 1.0,
      v: 0,
      phi: type === 'z' ? 0 : 1.0,
      omega: 0
    };
    setHistory([]);
  };

  const tBeat = useMemo(() => {
    const m_kg = m / 1000;
    if (eps === 0) return "∞";
    return (4 * Math.PI * Math.sqrt(m_kg * I) / eps).toFixed(2) + "s";
  }, [m, I, eps]);

  const resonanceStatus = useMemo(() => {
    const m_kg = m / 1000;
    const wz2 = k / m_kg;
    const wp2 = kappa / I;
    const diff = Math.abs(wz2 - wp2) / wz2;
    if (diff < 0.05) return { text: "공명 상태", color: "bg-[#E1F5EE] text-[#0F6E56]" };
    if (diff < 0.2) return { text: "부분 결합", color: "bg-[#E6F1FB] text-[#185FA5]" };
    return { text: "비공명", color: "bg-[#F1EFE8] text-[#5F5E5A]" };
  }, [m, I]);

  const drawSpring = (z: number) => {
    const points = [];
    const baseHeight = 200;
    const currentHeight = baseHeight + z * 30;
    const coils = 20;
    for (let i = 0; i <= 100; i++) {
      const t = i / 100;
      const x = 80 + 10 * Math.sin(t * coils * 2 * Math.PI);
      const y = t * currentHeight;
      points.push(`${x},${y}`);
    }
    return points.join(' ');
  };

  return (
    <ProblemLayout
      id="p2"
      title="문제 2. Wilberforce Pendulum"
      subtitle="Wilberforce Pendulum"
      themeColor="var(--p2)"
    >
      <div className="mb-8">
        <p className="text-[var(--text-primary)] leading-relaxed">
          천장에 매달린 용수철의 끝에 물체를 매달고 진동시킬 때 물체의 운동을 관찰하고 관련 변인에 따른 물체 운동의 특성을 탐구하시오. (IYPT 2021)
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 flex flex-col items-center gap-6">
          <div className="w-full bg-[var(--bg-secondary)] p-6 rounded-2xl border border-[var(--border-light)] space-y-4">
            <div className="space-y-2">
              <p className="text-xs font-bold text-[var(--text-muted)] uppercase">병진 운동방정식</p>
              <LatexMath formula="m\ddot{z} = -kz - \frac{\varepsilon}{2}\phi" display />
            </div>
            <div className="space-y-2">
              <p className="text-xs font-bold text-[var(--text-muted)] uppercase">비틀림 운동방정식</p>
              <LatexMath formula="I\ddot{\phi} = -\kappa\phi - \frac{\varepsilon}{2}z" display />
            </div>
            <div className="pt-4 border-t border-[var(--border-light)]">
              <p className="text-xs text-[var(--text-secondary)]">
                공명 조건: <LatexMath formula="\omega_z = \omega_\phi \Leftrightarrow \frac{k}{m} = \frac{\kappa}{I}" />
              </p>
            </div>
          </div>
          <div className="flex flex-col items-center">
            <svg width="160" height="340" viewBox="0 0 160 340">
              <rect x="60" y="0" width="40" height="10" rx="3" fill="var(--text-muted)" opacity="0.5" />
              <line x1="80" y1="0" x2="80" y2="20" stroke="var(--text-secondary)" strokeWidth="1" />
              <polyline points={drawSpring(stateRef.current.z)} fill="none" stroke="var(--text-secondary)" strokeWidth="1.5" />
              <g transform={`translate(80, ${200 + stateRef.current.z * 30}) rotate(${stateRef.current.phi * 30})`}>
                <ellipse cx="0" cy="0" rx="28" ry="14" fill="#378ADD" opacity="0.85" />
                <line x1="-28" y1="0" x2="-44" y2="0" stroke="#378ADD" strokeWidth="3" strokeLinecap="round" />
                <line x1="28" y1="0" x2="44" y2="0" stroke="#378ADD" strokeWidth="3" strokeLinecap="round" />
                <circle cx="-44" cy="0" r="5" fill="#7F77DD" />
                <circle cx="44" cy="0" r="5" fill="#7F77DD" />
              </g>
            </svg>
            <div className="mt-4 text-xs text-[var(--text-muted)]">실시간 시뮬레이션</div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[var(--bg-secondary)] p-4 rounded-2xl border border-[var(--border-light)] h-[200px]">
            <Line
              data={{
                labels: Array(history.length).fill(''),
                datasets: [
                  {
                    label: '병진 z(t)',
                    data: history.map(h => h.z),
                    borderColor: '#378ADD',
                    borderWidth: 1.5,
                    pointRadius: 0,
                  },
                  {
                    label: '비틀림 φ(t)',
                    data: history.map(h => h.phi),
                    borderColor: '#7F77DD',
                    borderWidth: 1.5,
                    pointRadius: 0,
                  }
                ]
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                animation: { duration: 0 },
                scales: {
                  x: { display: false },
                  y: { min: -2, max: 2, grid: { color: 'rgba(0,0,0,0.05)' } }
                },
                plugins: { legend: { display: false } }
              }}
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-[var(--bg-secondary)] p-3 rounded-xl text-center">
              <div className="text-[10px] text-[var(--text-muted)] mb-1">현재 상태</div>
              <div className={`text-[10px] font-bold px-2 py-0.5 rounded-full inline-block ${resonanceStatus.color}`}>{resonanceStatus.text}</div>
            </div>
            <div className="bg-[var(--bg-secondary)] p-3 rounded-xl text-center">
              <div className="text-[10px] text-[var(--text-muted)] mb-1">맥놀이 주기 T_beat</div>
              <div className="text-sm font-bold">{tBeat}</div>
            </div>
            <div className="bg-[var(--bg-secondary)] p-3 rounded-xl text-center">
              <div className="text-[10px] text-[var(--text-muted)] mb-1">결합 강도 ε</div>
              <div className="text-sm font-bold">{eps.toFixed(1)}</div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <label>질량 m (g)</label>
                <span>{m}g</span>
              </div>
              <input type="range" min="50" max="300" step="10" value={m} onChange={(e) => setM(Number(e.target.value))} className="w-full accent-[var(--p2)]" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <label>관성 모멘트 I</label>
                <span>{I.toFixed(1)}</span>
              </div>
              <input type="range" min="0.5" max="5" step="0.1" value={I} onChange={(e) => setI(Number(e.target.value))} className="w-full accent-[var(--p2)]" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <label>결합 상수 ε</label>
                <span>{eps.toFixed(1)}</span>
              </div>
              <input type="range" min="0" max="4" step="0.1" value={eps} onChange={(e) => setEps(Number(e.target.value))} className="w-full accent-[var(--p2)]" />
            </div>
          </div>

          <div className="flex gap-2">
            <button onClick={() => setIC('z')} className="flex-1 py-2 text-xs font-bold rounded-lg border border-[var(--border-medium)] hover:bg-[var(--bg-tertiary)] transition-colors">병진만</button>
            <button onClick={() => setIC('phi')} className="flex-1 py-2 text-xs font-bold rounded-lg border border-[var(--border-medium)] hover:bg-[var(--bg-tertiary)] transition-colors">비틀림만</button>
            <button onClick={() => setIC('both')} className="flex-1 py-2 text-xs font-bold rounded-lg border border-[var(--border-medium)] hover:bg-[var(--bg-tertiary)] transition-colors">혼합</button>
          </div>
        </div>
      </div>

      <TheorySection themeColor="var(--p2)">
        <div>
          <h3 className="text-xl font-bold mb-4">1. 현상 요약</h3>
          <p>천장에 매달린 용수철 끝에 물체를 달고 진동시키면, 처음에는 위아래 병진 진동만 하다가 점차 회전(비틀림) 진동으로 에너지가 전달되고, 다시 병진 진동으로 돌아오는 주기적 에너지 교환이 일어납니다. 이 현상은 결합 진동계(coupled oscillator)의 대표적 예입니다.</p>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">2. 핵심 물리 법칙</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>훅의 법칙 (Hooke's Law):</strong> 용수철 복원력 <LatexMath formula="F = -k \cdot z" /> 및 비틀림 복원 토크 <LatexMath formula="\tau = -\kappa \cdot \phi" />.</li>
            <li><strong>단순 조화 진동 (SHM):</strong> 병진 고유 각진동수 <LatexMath formula="\omega_z = \sqrt{k/m}" />, 비틀림 고유 각진동수 <LatexMath formula="\omega_\phi = \sqrt{\kappa/I}" />.</li>
            <li><strong>에너지 보존:</strong> 두 모드 간 에너지 교환이 일어나지만 전체 역학적 에너지는 보존됩니다.</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">3. 결합 운동방정식</h3>
          <p>용수철의 나선 구조로 인해 병진과 비틀림이 결합됩니다. 결합 상수 ε를 포함한 운동방정식은 다음과 같습니다:</p>
          <div className="my-4 space-y-2">
            <LatexMath formula="m \cdot \ddot{z} = -k \cdot z - (\varepsilon/2) \cdot \phi" display />
            <LatexMath formula="I \cdot \ddot{\phi} = -\kappa \cdot \phi - (\varepsilon/2) \cdot z" display />
          </div>
          <p>두 모드 간 완전한 에너지 교환은 공명 조건 <LatexMath formula="\omega_z = \omega_\phi" /> (즉, <LatexMath formula="k/m = \kappa/I" />)이 성립할 때 일어납니다.</p>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">4. 맥놀이 주기 (Beats)</h3>
          <p>에너지가 한 번 완전히 교환되는 데 걸리는 맥놀이 주기는 다음과 같습니다:</p>
          <div className="my-4 flex justify-center">
            <LatexMath formula="T_{beat} = \frac{4\pi\sqrt{mI}}{\varepsilon}" display />
          </div>
          <p>ε이 클수록 에너지 교환이 빠르고, m이나 I가 클수록 교환이 느려집니다.</p>
        </div>
      </TheorySection>
    </ProblemLayout>
  );
}
