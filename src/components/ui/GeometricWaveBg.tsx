interface GeometricWaveBgProps {
  variant?: 'light' | 'dark';
  position?: 'top-right' | 'bottom-right' | 'both';
}

/**
 * Generates fine parametric flowing ribbon/wave curves matching the
 * architectural geometric line-art aesthetic, rendered subtly behind content.
 */
function generateTopWavePaths(count: number): string[] {
  const paths: string[] = [];
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const startX = -60 + t * 240;
    const startY = -20 + t * 14;
    const cp1X = 180 + t * 140;
    const cp1Y = 230 - t * 90;
    const cp2X = 430 - t * 60;
    const cp2Y = 180 - t * 120;
    const midX = 520 + t * 35;
    const midY = 75 + t * 40;
    const cp3X = 610 + t * 50;
    const cp3Y = -10 + t * 110;
    const endX = 760 + t * 40;
    const endY = 175 - t * 145;

    paths.push(
      `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${cp1X.toFixed(1)} ${cp1Y.toFixed(1)}, ${cp2X.toFixed(1)} ${cp2Y.toFixed(1)}, ${midX.toFixed(1)} ${midY.toFixed(1)} S ${cp3X.toFixed(1)} ${cp3Y.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`
    );
  }
  return paths;
}

function generateBottomLoopPaths(count: number): string[] {
  const paths: string[] = [];
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const scale = 0.62 + t * 0.52;
    const shiftX = (t - 0.5) * 44;
    const shiftY = (t - 0.5) * 32;

    const cx = 260 + shiftX;
    const cy = 220 + shiftY;
    const rx = 175 * scale;
    const ry = 105 * scale;
    const rot = -18 + t * 26;

    // Parametric twisted ribbon loop
    const rad = (rot * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);

    const pt = (x: number, y: number) => {
      const px = cx + x * cos - y * sin;
      const py = cy + x * sin + y * cos;
      return `${px.toFixed(1)} ${py.toFixed(1)}`;
    };

    paths.push(
      `M ${pt(-rx, 0)} C ${pt(-rx, -ry * 1.25)}, ${pt(rx * 0.6, -ry * 1.15)}, ${pt(rx, 0)} C ${pt(rx * 1.15, ry * 0.9)}, ${pt(-rx * 0.25, ry * 1.25)}, ${pt(-rx * 0.85, ry * 0.35)} C ${pt(-rx * 1.1, -ry * 0.1)}, ${pt(-rx, -ry * 0.4)}, ${pt(-rx, 0)}`
    );
  }
  return paths;
}

const TOP_WAVE_PATHS = generateTopWavePaths(24);
const BOTTOM_LOOP_PATHS = generateBottomLoopPaths(24);

export function GeometricWaveBg({
  variant = 'light',
  position = 'both',
}: GeometricWaveBgProps) {
  const strokeColor = variant === 'dark' ? '#9DA8CF' : '#7186B8';
  const baseOpacity = variant === 'dark' ? 0.16 : 0.22;

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {(position === 'top-right' || position === 'both') && (
        <svg
          viewBox="0 0 760 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute -top-6 right-0 h-auto w-[460px] max-w-[85vw] sm:w-[620px] lg:w-[760px]"
          style={{ opacity: baseOpacity }}
        >
          {TOP_WAVE_PATHS.map((d, idx) => (
            <path
              key={idx}
              d={d}
              stroke={strokeColor}
              strokeWidth="0.9"
              strokeLinecap="round"
            />
          ))}
        </svg>
      )}

      {(position === 'bottom-right' || position === 'both') && (
        <svg
          viewBox="0 0 520 420"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute -right-12 -bottom-16 h-auto w-[340px] max-w-[75vw] sm:w-[440px] lg:w-[520px]"
          style={{ opacity: baseOpacity }}
        >
          {BOTTOM_LOOP_PATHS.map((d, idx) => (
            <path
              key={idx}
              d={d}
              stroke={strokeColor}
              strokeWidth="0.9"
              strokeLinecap="round"
            />
          ))}
        </svg>
      )}
    </div>
  );
}
