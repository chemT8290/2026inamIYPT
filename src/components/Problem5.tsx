import { useState, useMemo } from 'react';
import { ProblemLayout } from './ProblemLayout';
import { LatexMath } from './LatexMath';
import { TheorySection } from './TheorySection';
import { Line, Bar } from 'react-chartjs-2';
import { cn } from '@/src/lib/utils';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const FRUIT_RINT: Record<string, number> = {
  '0.6': 120,   // 레몬
  '1.0': 180,   // 오렌지
  '1.4': 280,   // 사과
  '1.8': 400,   // 감자
  '2.4': 600    // 바나나
};

export function Problem5() {
  const [anode, setAnode] = useState("-0.76");
  const [cathode, setCathode] = useState("0.34");
  const [fruit, setFruit] = useState("0.6");
  const [area, setArea] = useState(1.0);
  const [dist, setDist] = useState(1.0);
  const [N, setN] = useState(1);
  const [led, setLed] = useState("1.8,red");

  const results = useMemo(() => {
    const Ea = parseFloat(anode);
    const Ec = parseFloat(cathode);
    const [VfStr, ledColor] = led.split(',');
    const Vf = parseFloat(VfStr);
    const Rled = 200;

    const EMF1 = Math.max(0, Ec - Ea);
    const Rint1 = FRUIT_RINT[fruit] / area * dist;
    const EMF = EMF1 * N;
    const Rint = Rint1 * N;
    const I_mA = Math.max(0, (EMF - Vf) / (Rint + Rled)) * 1000;
    const Vt = EMF - (I_mA / 1000) * Rint;

    let status = "켜지지 않음";
    let level = 0;
    let statusColor = "text-[var(--text-muted)]";

    if (I_mA >= 10) { status = "매우 밝음"; level = 1.0; statusColor = "text-[#639922]"; }
    else if (I_mA >= 5) { status = "밝음"; level = 0.88; statusColor = "text-[#97C459]"; }
    else if (I_mA >= 2) { status = "보통 밝기"; level = 0.65; statusColor = "text-[#EF9F27]"; }
    else if (I_mA >= 0.5) { status = "희미하게 켜짐"; level = 0.3; statusColor = "text-[#D85A30]"; }
    else if (I_mA > 0) { status = "매우 희미"; level = 0.1; statusColor = "text-[#F0997B]"; }

    return { EMF, Rint, I_mA, Vt, Vf, ledColor, status, level, statusColor };
  }, [anode, cathode, fruit, area, dist, N, led]);

  return (
    <ProblemLayout
      id="p5"
      title="문제 5. 과일 전지"
      subtitle="fruit Electrochemical Cell"
      themeColor="var(--p5)"
    >
      <div className="mb-8">
        <p className="text-[var(--text-primary)] leading-relaxed">
          금속판과 과일이나 채소를 이용한 화학 전지를 설계하고, 전지에서 발생 되는 전압(기전력)이 관련 변인에 따라 어떻게 달라지는지 탐구하시오. 구성한 전지에 LED 1개를 연결했을 때 LED의 밝기에 영향을 주는 요인과 LED가 가능한 밝게 켜지기 위한 최적 조건을 탐구하시오.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-[var(--bg-secondary)] p-6 rounded-2xl border border-[var(--border-light)] space-y-4">
            <div className="space-y-2">
              <p className="text-[10px] font-bold text-[var(--text-muted)] uppercase">전지 기전력 (EMF)</p>
              <LatexMath formula="\mathcal{E}_{cell} = E°_{cathode} - E°_{anode}" display />
            </div>
            <div className="space-y-2">
              <p className="text-[10px] font-bold text-[var(--text-muted)] uppercase">단자 전압 & LED 전류</p>
              <div className="flex flex-col gap-2">
                <LatexMath formula="V_{terminal} = \mathcal{E} - I \cdot R_{int}" />
                <LatexMath formula="I = \frac{\mathcal{E}_{total} - V_f}{R_{int,total} + R_{LED}}" />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-[var(--text-muted)] uppercase">산화극 (−)</label>
              <select value={anode} onChange={(e) => setAnode(e.target.value)} className="w-full bg-[var(--bg-secondary)] border border-[var(--border-medium)] rounded-lg p-2 text-xs">
                <option value="-0.76">Zn (−0.76 V)</option>
                <option value="-0.44">Fe (−0.44 V)</option>
                <option value="-0.13">Pb (−0.13 V)</option>
                <option value="-0.25">Ni (−0.25 V)</option>
                <option value="0.00">H₂ (0.00 V)</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-[var(--text-muted)] uppercase">환원극 (+)</label>
              <select value={cathode} onChange={(e) => setCathode(e.target.value)} className="w-full bg-[var(--bg-secondary)] border border-[var(--border-medium)] rounded-lg p-2 text-xs">
                <option value="0.34">Cu (+0.34 V)</option>
                <option value="0.80">Ag (+0.80 V)</option>
                <option value="1.23">Au (+1.23 V)</option>
                <option value="-0.13">Pb (−0.13 V)</option>
                <option value="0.00">H₂ (0.00 V)</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-[var(--text-muted)] uppercase">과일 종류</label>
              <select value={fruit} onChange={(e) => setFruit(e.target.value)} className="w-full bg-[var(--bg-secondary)] border border-[var(--border-medium)] rounded-lg p-2 text-xs">
                <option value="0.6">레몬 (Rint↓)</option>
                <option value="1.0">오렌지</option>
                <option value="1.4">사과</option>
                <option value="1.8">감자</option>
                <option value="2.4">바나나 (Rint↑)</option>
              </select>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <label>전극 면적</label>
                <span>{area.toFixed(1)}×</span>
              </div>
              <input type="range" min="0.2" max="2.0" step="0.1" value={area} onChange={(e) => setArea(Number(e.target.value))} className="w-full accent-[var(--p5)]" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <label>직렬 전지 수 N</label>
                <span>{N}개</span>
              </div>
              <input type="range" min="1" max="6" step="1" value={N} onChange={(e) => setN(Number(e.target.value))} className="w-full accent-[var(--p5)]" />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-[var(--text-muted)] uppercase">LED 색상</label>
              <select value={led} onChange={(e) => setLed(e.target.value)} className="w-full bg-[var(--bg-secondary)] border border-[var(--border-medium)] rounded-lg p-2 text-xs">
                <option value="1.8,red">적색 (1.8 V)</option>
                <option value="2.1,orange">주황 (2.1 V)</option>
                <option value="2.4,green">녹색 (2.4 V)</option>
                <option value="3.1,blue">청색 (3.1 V)</option>
                <option value="3.3,white">백색 (3.3 V)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[var(--bg-secondary)] p-6 rounded-2xl border border-[var(--border-light)] flex flex-col items-center justify-center">
            <div className="flex items-center gap-8 mb-6">
              <div className="text-center">
                <div className="text-[10px] text-[var(--text-muted)] mb-2">LED 상태</div>
                <div 
                  className="w-12 h-12 rounded-full border-2 border-[var(--border-medium)] transition-all duration-300"
                  style={{ 
                    backgroundColor: results.level > 0 ? results.ledColor : 'transparent',
                    boxShadow: results.level > 0 ? `0 0 ${results.level * 20}px ${results.ledColor}` : 'none',
                    opacity: results.level > 0 ? 0.3 + results.level * 0.7 : 0.2
                  }}
                />
                <div className={cn("text-xs font-bold mt-2", results.statusColor)}>{results.status}</div>
              </div>
              <div className="flex-1 grid grid-cols-2 gap-4">
                <div className="bg-[var(--bg-primary)] p-3 rounded-xl border border-[var(--border-light)]">
                  <div className="text-[8px] text-[var(--text-muted)] uppercase">이론 EMF</div>
                  <div className="text-lg font-bold">{results.EMF.toFixed(2)} V</div>
                </div>
                <div className="bg-[var(--bg-primary)] p-3 rounded-xl border border-[var(--border-light)]">
                  <div className="text-[8px] text-[var(--text-muted)] uppercase">LED 전류</div>
                  <div className="text-lg font-bold">{results.I_mA.toFixed(2)} mA</div>
                </div>
                <div className="bg-[var(--bg-primary)] p-3 rounded-xl border border-[var(--border-light)]">
                  <div className="text-[8px] text-[var(--text-muted)] uppercase">내부 저항</div>
                  <div className="text-lg font-bold">{results.Rint.toFixed(0)} Ω</div>
                </div>
                <div className="bg-[var(--bg-primary)] p-3 rounded-xl border border-[var(--border-light)]">
                  <div className="text-[8px] text-[var(--text-muted)] uppercase">단자 전압</div>
                  <div className="text-lg font-bold">{results.Vt.toFixed(2)} V</div>
                </div>
              </div>
            </div>

            <div className="w-full h-[160px]">
              <Bar
                data={{
                  labels: ['1', '2', '3', '4', '5', '6'],
                  datasets: [
                    {
                      label: 'EMF (V)',
                      data: [1, 2, 3, 4, 5, 6].map(n => (parseFloat(cathode) - parseFloat(anode)) * n),
                      backgroundColor: '#B5D4F4',
                      borderColor: '#185FA5',
                      borderWidth: 1,
                      yAxisID: 'y',
                    },
                    {
                      label: '전류 (mA)',
                      data: [1, 2, 3, 4, 5, 6].map(n => {
                        const e = (parseFloat(cathode) - parseFloat(anode)) * n;
                        const r = (FRUIT_RINT[fruit] / area * dist) * n;
                        return Math.max(0, (e - parseFloat(led.split(',')[0])) / (r + 200)) * 1000;
                      }),
                      backgroundColor: '#9FE1CB',
                      borderColor: '#0F6E56',
                      borderWidth: 1,
                      yAxisID: 'y1',
                    }
                  ]
                }}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    y: { type: 'linear', position: 'left', title: { display: true, text: 'EMF (V)', font: { size: 10 } } },
                    y1: { type: 'linear', position: 'right', grid: { drawOnChartArea: false }, title: { display: true, text: '전류 (mA)', font: { size: 10 } } }
                  },
                  plugins: { legend: { labels: { font: { size: 10 } } } }
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <TheorySection themeColor="var(--p5)">
        <div>
          <h3 className="text-xl font-bold mb-4">1. 현상 요약</h3>
          <p>과일에 서로 다른 두 종류의 금속 전극을 꽂으면 전기가 발생하는 현상입니다. 과일 속에 포함된 유기산(구연산, 사과산 등)이 전해질 역할을 하여 전극 사이에서 산화-환원 반응이 일어나게 하며, 이를 통해 화학 에너지가 전기 에너지로 변환됩니다.</p>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">2. 핵심 물리 법칙</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>산화-환원 반응 (Redox Reaction):</strong> 이온화 경향이 큰 금속(예: 아연)은 전자를 잃고 산화되며, 이온화 경향이 작은 금속(예: 구리) 쪽에서는 전해질 속의 수소 이온 등이 전자를 얻어 환원됩니다.</li>
            <li><strong>표준 환원 전위와 기전력 (EMF):</strong> 전지의 이론적 전압은 두 전극의 표준 환원 전위 차이로 결정됩니다. <LatexMath formula="\mathcal{E}_{cell} = E^\circ_{cathode} - E^\circ_{anode}" /></li>
            <li><strong>내부 저항 (Internal Resistance):</strong> 전지 내부의 전해질 농도, 전극의 면적 및 간격 등에 의해 저항이 발생하며, 이는 실제 출력 전압을 낮추는 요인이 됩니다.</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">3. 단자 전압과 LED 점등</h3>
          <p>전지에 부하(LED 등)를 연결하면 전류 <LatexMath formula="I" />가 흐르게 되고, 내부 저항에 의한 전압 강하가 발생합니다. 이때 전지의 단자 전압 <LatexMath formula="V_t" />는 다음과 같습니다:</p>
          <div className="my-4 flex justify-center">
            <LatexMath formula="V_t = \mathcal{E} - I \cdot R_{int}" display />
          </div>
          <p>LED를 켜기 위해서는 단자 전압이 LED의 문턱 전압 <LatexMath formula="V_f" />보다 높아야 합니다. 과일 전지 하나로는 전압이 부족한 경우가 많으므로, 여러 개를 직렬로 연결하여 전체 기전력을 높입니다:</p>
          <div className="my-4 flex justify-center">
            <LatexMath formula="\mathcal{E}_{total} = N \cdot \mathcal{E}_{unit}, \quad R_{int,total} = N \cdot R_{int,unit}" display />
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">4. 관련 변인 탐구</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>전극의 조합:</strong> 두 금속의 이온화 경향 차이가 클수록 더 높은 기전력을 얻을 수 있습니다.</li>
            <li><strong>과일의 특성:</strong> 산도가 높고 수분이 많을수록 전도성이 좋아져 내부 저항이 감소합니다.</li>
            <li><strong>전극의 기하학적 구조:</strong> 전극이 과일에 깊게 꽂히고(면적 증가) 서로 가까울수록(간격 감소) 내부 저항이 줄어들어 더 큰 전류를 얻을 수 있습니다.</li>
          </ul>
        </div>
      </TheorySection>
    </ProblemLayout>
  );
}
