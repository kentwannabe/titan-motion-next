import { useState, useRef, useEffect } from 'react';

const Y_LABELS = [200, 150, 100, 50, 0];
const MAX_VALUE = 200;
const CHART_H = 160;

function BarChart({ data = [] }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [animatedHeights, setAnimatedHeights] = useState(() => data.map(() => 0));
  const hasAnimated = useRef(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedHeights(data.map((d) => d.value));
    }, 80);
    return () => clearTimeout(timer);
  }, [data]);

  const getBarH = (idx) => {
    const v = Math.min(Math.max(animatedHeights[idx] ?? 0, 0), MAX_VALUE);
    return Math.round((v / MAX_VALUE) * CHART_H);
  };

  return (
    <div className="relative w-full flex flex-row" aria-label="Spending bar chart">

      {/* Y-axis labels */}
      <div
        className="flex flex-col justify-between shrink-0 pr-2"
        style={{ height: CHART_H + 20, paddingBottom: 20 }}
      >
        {Y_LABELS.map((label) => (
          <span
            key={label}
            className="text-[10px] font-medium text-[#98A2B3] leading-none select-none text-right"
            style={{ display: 'block', width: 28 }}
          >
            {label}
          </span>
        ))}
      </div>

      {/* Chart area */}
      <div className="relative flex-1 overflow-x-auto">
        <div className="relative min-w-max">

          {/* Gridlines */}
          <div className="relative" style={{ height: CHART_H }}>
            {Y_LABELS.map((label, i) => (
              <div
                key={label}
                className="absolute left-0 right-0"
                style={{
                  top: `${(i / (Y_LABELS.length - 1)) * 100}%`,
                  borderTop: '1px solid #D0D5DD',
                }}
              />
            ))}

            {/* Bars */}
            <div className="absolute inset-0 flex flex-row items-end px-1" style={{ gap: 6 }}>
              {data.map((item, index) => {
                const barH = getBarH(index);
                const isHovered = hoveredIndex === index;

                return (
                  <div
                    key={item.day ?? index}
                    className="relative flex flex-col items-center justify-end"
                    style={{ height: CHART_H, minWidth: 26 }}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    onFocus={() => setHoveredIndex(index)}
                    onBlur={() => setHoveredIndex(null)}
                    tabIndex={0}
                    role="graphics-symbol"
                    aria-label={`Day ${item.day}: ${item.value}`}
                  >
                    {/* Tooltip */}
                    {isHovered && (
                      <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#183460] text-white text-[10px] font-semibold rounded-full px-2 py-0.5 whitespace-nowrap shadow-md z-20 pointer-events-none">
                        {item.value}
                      </div>
                    )}
                    {/* Bar */}
                    <div
                      className="rounded-t-[10px] transition-all ease-out"
                      style={{
                        width: 16,
                        height: barH,
                        transitionDuration: '300ms',
                        backgroundColor: '#01143D',
                        opacity: isHovered ? 1 : hoveredIndex === null ? 0.88 : 0.4,
                        transform: isHovered ? 'translateY(-2px)' : 'none',
                      }}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* X-axis day labels */}
          <div className="flex flex-row px-1 pt-1" style={{ gap: 6 }}>
            {data.map((item, index) => (
              <div
                key={item.day ?? index}
                className="flex items-center justify-center"
                style={{ minWidth: 26 }}
              >
                <span className="text-[10px] text-[#667085] select-none leading-none">
                  {item.day}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BarChart;
