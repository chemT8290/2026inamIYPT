import { useState, useMemo } from 'react';
import { ProblemLayout } from './ProblemLayout';
import { LatexMath } from './LatexMath';
import { TheorySection } from './TheorySection';
import { cn } from '@/src/lib/utils';

export function Problem4() {
  const [activeTab, setActiveTab] = useState<'trap' | 'film' | 'salisbury'>('trap');

  // Trap state
  const [tAlpha, setTAlpha] = useState(0.7);
  const [tN, setTN] = useState(3);

  // Film state
  const [fD, setFD] = useState(100);
  const [fN, setFN] = useState(2.5);
  const [fK, setFK] = useState(1.0);
  const [fLam, setFLam] = useState(550);

  // Salisbury state
  const [sRs, setSRs] = useState(377);
  const [sD, setSD] = useState(8.6);
  const [sF, setSF] = useState(8.7);

  const trapResults = useMemo(() => {
    const totalA = 1 - Math.pow(1 - tAlpha, tN);
    const resR = Math.pow(1 - tAlpha, tN);
    return { totalA, resR };
  }, [tAlpha, tN]);

  const filmResults = useMemo(() => {
    const alpha_abs = (4 * Math.PI * fK) / fLam;
    const T = Math.exp(-alpha_abs * fD);
    const phi = (4 * Math.PI * fN * fD) / fLam;
    const r_mag = Math.sqrt(((fN - 1) ** 2 + fK ** 2) / ((fN + 1) ** 2 + fK ** 2));
    const R = Math.min(0.99, r_mag * (1 - Math.cos(phi)) * 0.5);
    const A = Math.max(0, 1 - R - T * (1 - R));
    return { A, R, nd: fN * fD };
  }, [fD, fN, fK, fLam]);

  const salisburyResults = useMemo(() => {
    const Z0 = 377;
    const c = 3e8;
    const lam_m = c / (sF * 1e9);
    const match = sRs / Z0;
    const Gamma = (match - 1) / (match + 1);
    const R = Gamma * Gamma;
    const A = Math.max(0, 1 - R);
    const matchingQuality = 1 - Math.abs(sRs - Z0) / Z0;
    return { A, R, matchingQuality, lam4: (lam_m / 4) * 1000 };
  }, [sRs, sD, sF]);

  return (
    <ProblemLayout
      id="p4"
      title="문제 4. 완벽한 빛 흡수"
      subtitle="Perfect light absorption"
      themeColor="var(--p4)"
    >
      <div className="mb-8">
        <p className="text-[var(--text-primary)] leading-relaxed">
          가로, 세로 길이가 2cm인 정사각형 영역에 강한 빛(예, 고휘도 LED, 레이저 빛 등)을 비추었을 때 해당 영역에서 관련 변인에 따른 빛 흡수율의 차이를 설명하고, 완벽한 빛 흡수를 위한 조건과 실현 가능한 방법을 탐구하시오.
        </p>
      </div>

      <div className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[var(--bg-secondary)] p-4 rounded-xl border border-[var(--border-light)]">
          <p className="text-[10px] font-bold text-[var(--text-muted)] uppercase mb-2">에너지 보존 & Beer-Lambert</p>
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            <LatexMath formula="R + T + A = 1" />
            <LatexMath formula="I(z) = I_0\,e^{-\alpha z}" />
          </div>
        </div>
        <div className="bg-[var(--bg-secondary)] p-4 rounded-xl border border-[var(--border-light)]">
          <p className="text-[10px] font-bold text-[var(--text-muted)] uppercase mb-2">복소 굴절률 & 흡수 계수</p>
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            <LatexMath formula="\tilde{n} = n + i\kappa" />
            <LatexMath formula="\alpha = \frac{4\pi\kappa}{\lambda}" />
          </div>
        </div>
      </div>

      <div className="mb-8">
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {(['trap', 'film', 'salisbury'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-4 py-2 rounded-full text-xs font-bold transition-all border border-[var(--border-medium)]",
                activeTab === tab 
                  ? "bg-[#E6F1FB] text-[#0C447C] border-[#185FA5]" 
                  : "bg-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]"
              )}
            >
              {tab === 'trap' ? '기하학적 트랩' : tab === 'film' ? '박막 간섭' : 'Salisbury Screen'}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            {activeTab === 'trap' && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <label>표면 흡수율 α</label>
                    <span>{tAlpha.toFixed(2)}</span>
                  </div>
                  <input type="range" min="0.3" max="0.99" step="0.01" value={tAlpha} onChange={(e) => setTAlpha(Number(e.target.value))} className="w-full accent-[var(--p4)]" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <label>반사 횟수 N</label>
                    <span>{tN}회</span>
                  </div>
                  <input type="range" min="1" max="10" step="1" value={tN} onChange={(e) => setTN(Number(e.target.value))} className="w-full accent-[var(--p4)]" />
                </div>
                <div className="bg-[var(--bg-secondary)] p-4 rounded-xl space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-[var(--text-muted)]">총 흡수율</span>
                    <span className="text-sm font-bold text-[#1D9E75]">{(trapResults.totalA * 100).toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-[var(--text-muted)]">잔류 반사율</span>
                    <span className="text-sm font-bold text-[#E24B4A]">{(trapResults.resR * 100).toFixed(1)}%</span>
                  </div>
                </div>
                <p className="text-[10px] text-[var(--text-muted)] italic">A_total = 1 − (1−α)^N</p>
              </div>
            )}

            {activeTab === 'film' && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <label>두께 d (nm)</label>
                    <span>{fD} nm</span>
                  </div>
                  <input type="range" min="10" max="400" step="5" value={fD} onChange={(e) => setFD(Number(e.target.value))} className="w-full accent-[var(--p4)]" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <label>굴절률 n</label>
                    <span>{fN.toFixed(1)}</span>
                  </div>
                  <input type="range" min="1.0" max="4.0" step="0.1" value={fN} onChange={(e) => setFN(Number(e.target.value))} className="w-full accent-[var(--p4)]" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <label>소광계수 κ</label>
                    <span>{fK.toFixed(1)}</span>
                  </div>
                  <input type="range" min="0" max="3.0" step="0.1" value={fK} onChange={(e) => setFK(Number(e.target.value))} className="w-full accent-[var(--p4)]" />
                </div>
                <div className="bg-[var(--bg-secondary)] p-4 rounded-xl space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-[var(--text-muted)]">흡수율 A</span>
                    <span className="text-sm font-bold text-[#1D9E75]">{(filmResults.A * 100).toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-[var(--text-muted)]">반사율 R</span>
                    <span className="text-sm font-bold text-[#E24B4A]">{(filmResults.R * 100).toFixed(1)}%</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'salisbury' && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <label>저항 시트 Rs (Ω/□)</label>
                    <span>{sRs} Ω</span>
                  </div>
                  <input type="range" min="100" max="800" step="10" value={sRs} onChange={(e) => setSRs(Number(e.target.value))} className="w-full accent-[var(--p4)]" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <label>공극 두께 d (mm)</label>
                    <span>{sD.toFixed(1)} mm</span>
                  </div>
                  <input type="range" min="1" max="20" step="0.5" value={sD} onChange={(e) => setSD(Number(e.target.value))} className="w-full accent-[var(--p4)]" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <label>주파수 f (GHz)</label>
                    <span>{sF.toFixed(1)} GHz</span>
                  </div>
                  <input type="range" min="1" max="30" step="0.5" value={sF} onChange={(e) => setSF(Number(e.target.value))} className="w-full accent-[var(--p4)]" />
                </div>
                <div className="bg-[var(--bg-secondary)] p-4 rounded-xl space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-[var(--text-muted)]">흡수율 A</span>
                    <span className="text-sm font-bold text-[#1D9E75]">{(salisburyResults.A * 100).toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-[var(--text-muted)]">매칭도</span>
                    <span className="text-sm font-bold text-[#BA7517]">{(salisburyResults.matchingQuality * 100).toFixed(0)}%</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-2 bg-[var(--bg-secondary)] rounded-2xl p-6 border border-[var(--border-light)] flex items-center justify-center min-h-[300px]">
            {activeTab === 'trap' && (
              <svg width="100%" viewBox="0 0 400 200">
                <rect x="100" y="30" width="200" height="140" fill="var(--bg-tertiary)" stroke="var(--border-medium)" />
                {Array.from({ length: tN }).map((_, i) => {
                  const segW = 200 / tN;
                  const x = 100 + i * segW;
                  const colors = ['#E24B4A','#D85A30','#BA7517','#639922','#1D9E75','#185FA5','#534AB7','#993556','#5F5E5A','#2C2C2A'];
                  const color = colors[i % colors.length];
                  const alpha = Math.pow(1 - tAlpha, i);
                  return (
                    <g key={i}>
                      <rect x={x} y={30} width={segW} height={140} fill={color} opacity={0.2} />
                      <line x1={x + segW/2} y1={20} x2={x + segW/2} y2={150} stroke={color} strokeWidth={2 * alpha} strokeDasharray="4 2" />
                    </g>
                  );
                })}
                <text x="200" y="190" textAnchor="middle" className="text-[10px] fill-[var(--text-muted)]">다중 반사를 통한 에너지 흡수 (N={tN})</text>
              </svg>
            )}

            {activeTab === 'film' && (
              <svg width="100%" viewBox="0 0 400 200">
                <rect x="100" y="60" width="200" height="80" rx="4" fill="#B5D4F4" stroke="#185FA5" strokeWidth="1" />
                <line x1="160" y1="20" x2="160" y2="55" stroke="#378ADD" strokeWidth="2" markerEnd="url(#arrow-blue)" />
                <line x1="180" y1="55" x2="180" y2="20" stroke={filmResults.R < 0.1 ? "#1D9E75" : "#E24B4A"} strokeWidth={2} markerEnd="url(#arrow)" />
                <text x="200" y="105" textAnchor="middle" className="text-[10px] fill-[#0C447C]">박막 (n={fN.toFixed(1)}, κ={fK.toFixed(1)})</text>
                <text x="200" y="160" textAnchor="middle" className="text-[10px] fill-[var(--text-muted)]">nd={filmResults.nd.toFixed(0)}nm | λ/4={(fLam/4).toFixed(0)}nm</text>
              </svg>
            )}

            {activeTab === 'salisbury' && (
              <svg width="100%" viewBox="0 0 400 200">
                <line x1="120" y1="30" x2="120" y2="170" stroke={salisburyResults.matchingQuality > 0.9 ? "#1D9E75" : "#BA7517"} strokeWidth="3" />
                <line x1="280" y1="30" x2="280" y2="170" stroke="#E24B4A" strokeWidth="4" />
                <line x1="120" y1="100" x2="280" y2="100" stroke="var(--border-light)" strokeDasharray="4 3" />
                <text x="120" y="185" textAnchor="middle" className="text-[8px] fill-[var(--text-secondary)]">저항 시트</text>
                <text x="280" y="185" textAnchor="middle" className="text-[8px] fill-[var(--text-secondary)]">반사체</text>
                <text x="200" y="95" textAnchor="middle" className="text-[10px] fill-[var(--text-muted)]">d={sD.toFixed(1)}mm</text>
                <text x="200" y="115" textAnchor="middle" className="text-[10px] fill-[var(--text-muted)]">λ/4={salisburyResults.lam4.toFixed(1)}mm</text>
              </svg>
            )}
          </div>
        </div>
      </div>

      <TheorySection themeColor="var(--p4)">
        <div>
          <h3 className="text-xl font-bold mb-4">1. 현상 요약</h3>
          <p>완전한 빛 흡수(Perfect Light Absorption)란 입사하는 빛의 반사(Reflection)와 투과(Transmission)를 모두 0으로 만들어 모든 에너지를 매질 내부에서 흡수하는 상태를 의미합니다. 이는 스텔스 기술, 고효율 태양전지, 광검출기 등 현대 광학 및 재료 공학의 핵심 과제 중 하나입니다.</p>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">2. 핵심 물리 법칙</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>에너지 보존 법칙:</strong> 입사된 빛의 에너지는 반사, 투과, 흡수의 합으로 나타납니다. <LatexMath formula="R + T + A = 1" />. 완전 흡수를 위해서는 <LatexMath formula="R=0, T=0" />인 조건을 찾아야 합니다.</li>
            <li><strong>Beer-Lambert 법칙:</strong> 빛이 흡수 매질을 통과할 때 세기가 지수함수적으로 감소합니다. <LatexMath formula="I(z) = I_0 e^{-\alpha z}" /></li>
            <li><strong>복소 굴절률 (Complex Refractive Index):</strong> 물질의 광학적 특성은 <LatexMath formula="\tilde{n} = n + i\kappa" />로 표현됩니다. 여기서 <LatexMath formula="\kappa" />(소광 계수)가 클수록 빛을 더 잘 흡수합니다.</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">3. 주요 흡수 전략</h3>
          <p>빛을 완벽하게 가두고 흡수하기 위해 다음과 같은 다양한 물리적 구조가 사용됩니다:</p>
          <ul className="list-disc pl-5 mt-2 space-y-2">
            <li><strong>기하학적 트랩 (Geometric Trapping):</strong> 표면을 거칠게 하거나 V자 홈을 만들어 빛이 여러 번 반사되게 유도합니다. 각 반사마다 에너지가 흡수되어 전체 흡수율이 높아집니다.</li>
            <li><strong>박막 간섭 (Thin-film Interference):</strong> 특정 두께의 박막을 입혀 표면 반사광과 내부 반사광이 상쇄 간섭을 일으키게 합니다 (무반사 코팅 원리).</li>
            <li><strong>Salisbury Screen:</strong> 전자기파 흡수를 위해 반사판 앞에 특정 저항을 가진 시트를 <LatexMath formula="\lambda/4" /> 거리에 배치하여 입사파와 반사파를 상쇄시킵니다.</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">4. 관련 변인 탐구</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>입사광의 파장 (λ):</strong> 대부분의 흡수 구조는 특정 파장 대역에서만 최적으로 작동하는 공명 특성을 가집니다.</li>
            <li><strong>물질의 광학 상수 (n, κ):</strong> 매질의 굴절률과 소광 계수는 파장에 따라 변하며, 이는 흡수 성능에 결정적인 영향을 미칩니다.</li>
            <li><strong>구조적 파라미터:</strong> 박막의 두께, 트랩의 각도, 층의 구성 등이 흡수 대역폭과 효율을 결정합니다.</li>
          </ul>
        </div>
      </TheorySection>
    </ProblemLayout>
  );
}
