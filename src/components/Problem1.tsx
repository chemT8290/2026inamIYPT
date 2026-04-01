import { ProblemLayout } from './ProblemLayout';
import { LatexMath } from './LatexMath';
import { TheorySection } from './TheorySection';

export function Problem1() {
  return (
    <ProblemLayout
      id="p1"
      title="문제 1. 줄로 연결된 블록들의 낙하"
      subtitle="Falling Chains of Connected Blocks"
      themeColor="var(--p1)"
    >
      <div className="mb-8">
        <p className="text-[var(--text-primary)] leading-relaxed">
          나무 블록들을 수직에 대해 기울어지게 두 줄의 실로 연결하여 만든 체인을 수직으로 매달아 두었다가 가만히 놓으면, 맨 위의 막대가 자유 낙하할 때보다 더 빠르게 떨어진다. 이 현상을 설명하고, 관련 변인을 탐구하시오. (IYPT 2017)
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div className="bg-[var(--bg-secondary)] p-6 rounded-2xl border border-[var(--border-light)]">
            <div className="flex justify-center py-4">
              <LatexMath formula="a = g + \frac{2T\sin\theta}{m}" display />
            </div>
            <p className="text-sm text-[var(--text-secondary)]">
              줄이 비스듬할 때 장력의 수직 성분이 막대 1을 추가로 아래로 당김으로써 막대 1의 가속도가 중력가속도 g보다 커지게 됩니다.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-sm uppercase tracking-widest text-[var(--text-muted)]">탐구 변인</h4>
            <ul className="grid grid-cols-2 gap-3">
              {['기울기 각도 (θ)', '블록의 질량 (m)', '줄의 장력 (T)', '블록 간격'].map((v) => (
                <li key={v} className="flex items-center gap-2 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-[var(--p1)]" />
                  {v}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-[var(--bg-secondary)] rounded-2xl p-4 border border-[var(--border-light)] overflow-hidden">
          <svg width="100%" viewBox="0 0 680 560" className="w-full h-auto">
            <defs>
              <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M2 1L8 5L2 9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </marker>
              <marker id="arrow-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M2 1L8 5L2 9" fill="none" stroke="#E24B4A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </marker>
              <marker id="arrow-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M2 1L8 5L2 9" fill="none" stroke="#378ADD" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </marker>
              <marker id="arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M2 1L8 5L2 9" fill="none" stroke="#BA7517" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </marker>
            </defs>

            <text x="160" y="30" textAnchor="middle" className="text-sm font-bold fill-[var(--text-primary)]">체인 낙하 시 힘 분석</text>

            {/* 막대 1 */}
            <rect x="60" y="70" width="200" height="22" rx="4" fill="#F1EFE8" stroke="#888780" strokeWidth="1" />
            <text x="160" y="85" textAnchor="middle" className="text-[10px] fill-[var(--text-secondary)]">막대 1 (맨 위)</text>

            {/* 줄 1 */}
            <line x1="80" y1="92" x2="110" y2="178" stroke="#5F5E5A" strokeWidth="1.5" />
            <line x1="240" y1="92" x2="210" y2="178" stroke="#5F5E5A" strokeWidth="1.5" />

            {/* 각도 표시 */}
            <path d="M80 92 Q88 110 80 130" fill="none" stroke="#888780" strokeWidth="1" strokeDasharray="3 2" />
            <text x="92" y="118" className="text-[10px] fill-[var(--text-muted)]">θ</text>

            {/* 막대 2 */}
            <rect x="100" y="178" width="120" height="22" rx="4" fill="#F1EFE8" stroke="#888780" strokeWidth="1" />
            <text x="160" y="193" textAnchor="middle" className="text-[10px] fill-[var(--text-secondary)]">막대 2</text>

            {/* 줄 2 */}
            <line x1="110" y1="200" x2="80" y2="286" stroke="#5F5E5A" strokeWidth="1.5" />
            <line x1="210" y1="200" x2="240" y2="286" stroke="#5F5E5A" strokeWidth="1.5" />

            {/* 막대 3 */}
            <rect x="60" y="286" width="200" height="22" rx="4" fill="#F1EFE8" stroke="#888780" strokeWidth="1" />
            <text x="160" y="301" textAnchor="middle" className="text-[10px] fill-[var(--text-secondary)]">막대 3 (맨 아래)</text>

            {/* 지면 */}
            <rect x="40" y="350" width="240" height="8" rx="2" fill="#888780" opacity="0.4" />
            <text x="160" y="375" textAnchor="middle" className="text-[10px] fill-[var(--text-muted)]">지면</text>

            {/* mg 화살표 */}
            <line x1="160" y1="92" x2="160" y2="128" stroke="#E24B4A" strokeWidth="2" markerEnd="url(#arrow-red)" />
            <text x="170" y="112" className="text-[10px] fill-[#A32D2D]">mg</text>

            {/* 우측 힘 분석도 */}
            <text x="480" y="60" textAnchor="middle" className="text-sm font-bold fill-[var(--text-primary)]">막대 1의 힘 분석</text>
            <circle cx="480" cy="140" r="8" fill="var(--bg-secondary)" stroke="var(--border-medium)" strokeWidth="1.5" />

            {/* mg */}
            <line x1="480" y1="148" x2="480" y2="220" stroke="#E24B4A" strokeWidth="2.5" markerEnd="url(#arrow-red)" />
            <text x="493" y="188" className="text-[10px] fill-[#A32D2D]">mg ↓</text>

            {/* T1, T2 */}
            <line x1="472" y1="136" x2="422" y2="195" stroke="#378ADD" strokeWidth="2" markerEnd="url(#arrow-blue)" />
            <text x="415" y="162" textAnchor="middle" className="text-[10px] fill-[#185FA5]">T₁</text>
            <line x1="488" y1="136" x2="538" y2="195" stroke="#378ADD" strokeWidth="2" markerEnd="url(#arrow-blue)" />
            <text x="545" y="162" className="text-[10px] fill-[#185FA5]">T₂</text>

            {/* T sin theta */}
            <line x1="430" y1="195" x2="430" y2="240" stroke="#BA7517" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#arrow-amber)" />
            <text x="415" y="220" textAnchor="end" className="text-[10px] fill-[#854F0B]">T sin θ ↓</text>
            <line x1="530" y1="195" x2="530" y2="240" stroke="#BA7517" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#arrow-amber)" />

            {/* 알짜 하향력 */}
            <rect x="405" y="270" width="152" height="44" rx="8" fill="none" stroke="var(--border-medium)" strokeWidth="1" />
            <text x="481" y="286" textAnchor="middle" className="text-[10px] fill-[var(--text-primary)]">알짜 하향력</text>
            <text x="481" y="304" textAnchor="middle" className="text-[10px] fill-[var(--text-primary)]">= mg + 2T sin θ</text>

            {/* 결론 */}
            <rect x="390" y="330" width="182" height="44" rx="8" fill="#FAECE7" stroke="#993C1D" strokeWidth="0.5" />
            <text x="481" y="347" textAnchor="middle" className="text-[10px] font-bold fill-[#712B13]">∴ a = g + 2T sinθ / m</text>
            <text x="481" y="364" textAnchor="middle" className="text-[10px] fill-[#993C1D]">→ a &gt; g 가능!</text>

            {/* 범례 */}
            <g transform="translate(60, 480)">
              <line x1="0" y1="0" x2="20" y2="0" stroke="#E24B4A" strokeWidth="2" />
              <text x="25" y="4" className="text-[10px] fill-[#A32D2D]">중력 (mg)</text>

              <line x1="120" y1="0" x2="140" y2="0" stroke="#378ADD" strokeWidth="2" />
              <text x="145" y="4" className="text-[10px] fill-[#185FA5]">줄의 장력 (T)</text>

              <line x1="250" y1="0" x2="270" y2="0" stroke="#BA7517" strokeWidth="1.5" strokeDasharray="4 3" />
              <text x="275" y="4" className="text-[10px] fill-[#854F0B]">장력의 수직 성분</text>
            </g>
          </svg>
        </div>
      </div>

      <TheorySection themeColor="var(--p1)">
        <div>
          <h3 className="text-xl font-bold mb-4">1. 현상 요약</h3>
          <p>나무 막대들을 비스듬한 두 줄로 연결해 만든 체인을 수직으로 매달았다가 놓으면, 맨 위 막대가 자유낙하(가속도 g)보다 더 빠르게 떨어지는 현상이 관찰됩니다. 직관에 반하는 이 현상은 '구속된 계(constrained system)'에서 내부 구속력이 특정 부분의 가속도를 g 이상으로 만들 수 있다는 역학 원리로 설명됩니다.</p>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">2. 핵심 물리 법칙</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>뉴턴의 운동 제2법칙:</strong> <LatexMath formula="F_{net} = m \cdot a" />. 계 전체의 질량 중심(COM) 가속도는 g이지만, 개별 부분은 다를 수 있습니다.</li>
            <li><strong>뉴턴의 제3법칙:</strong> 줄이 막대에 가하는 힘과 막대가 줄에 가하는 힘은 크기가 같고 방향이 반대입니다.</li>
            <li><strong>에너지 보존 법칙:</strong> 아래쪽 막대들이 지면에 쌓이며 잃는 운동에너지가 위쪽 막대들의 추가 운동에너지로 전환됩니다.</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">3. 장력 분석 — 왜 a &gt; g 인가?</h3>
          <p>줄이 수직과 θ만큼 기울어진 경우, 각 막대에 연결된 두 줄은 위·아래 막대에 대해 비대칭적인 힘을 전달합니다. 맨 위 막대(막대 1)의 운동방정식은 다음과 같습니다:</p>
          <div className="my-4 flex justify-center">
            <LatexMath formula="m \cdot a_1 = m \cdot g + 2T \cdot \sin \theta" display />
          </div>
          <div className="my-4 flex justify-center">
            <LatexMath formula="a_1 = g + \frac{2T \cdot \sin \theta}{m}" display />
          </div>
          <p>T &gt; 0, θ &gt; 0 이면 <LatexMath formula="a_1 > g" /> 가 성립합니다. 아래쪽 막대가 지면에 충돌하거나 줄이 펴지는 순간 발생하는 충격력(impulsive force)이 줄을 통해 위 막대를 추가로 아래로 당깁니다.</p>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">4. 관련 변인 탐구</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>줄의 기울기 각도 θ:</strong> θ가 증가할수록 추가 가속 항이 커집니다.</li>
            <li><strong>막대의 질량 m:</strong> m이 작을수록 같은 장력에 대해 가속도 증가 효과가 큽니다.</li>
            <li><strong>막대의 수 N:</strong> N이 많을수록 충격이 반복되어 가속이 더 오래 지속됩니다.</li>
          </ul>
        </div>
      </TheorySection>
    </ProblemLayout>
  );
}
