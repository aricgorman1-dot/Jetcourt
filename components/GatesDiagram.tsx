/** The three gates and what each is worth. */
export default function GatesDiagram() {
  return (
    <div className="gates" role="img" aria-label="Diagram of the three gates: two outside gates worth two points each and a high center gate worth three points">
      <svg viewBox="0 0 520 360" aria-hidden="true">
        <path className="arc" d="M40 330 C 150 300, 215 150, 260 88" />
        <g className="gate"><line x1="110" y1="340" x2="110" y2="225" /><polygon points="110,140 140,152 152,182 140,212 110,224 80,212 68,182 80,152" /><text x="110" y="194">2</text></g>
        <g className="gate high"><line x1="260" y1="340" x2="260" y2="128" /><polygon points="260,48 288,60 300,88 288,116 260,128 232,116 220,88 232,60" /><text x="260" y="100">3</text></g>
        <g className="gate"><line x1="410" y1="340" x2="410" y2="225" /><polygon points="410,140 440,152 452,182 440,212 410,224 380,212 368,182 380,152" /><text x="410" y="194">2</text></g>
        <circle className="core" r="9"><animateMotion dur="3.2s" repeatCount="indefinite" path="M40 330 C 150 300, 215 150, 260 88" keyPoints="0;1;1" keyTimes="0;0.7;1" calcMode="spline" keySplines=".3 0 .3 1;0 0 1 1" /></circle>
        <line className="turf" x1="20" y1="340" x2="500" y2="340" />
      </svg>
      <p className="gates-cap"><strong>Outside gates score two.</strong> The high gate scores three.</p>
    </div>
  );
}
