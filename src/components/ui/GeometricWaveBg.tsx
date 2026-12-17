interface GeometricWaveBgProps {
  variant?: 'light' | 'dark';
  position?: 'top-right' | 'bottom-right' | 'left' | 'both' | 'full';
}

/**
 * Full-width flowing top wave that curves smoothly from the top edge
 * all the way to the right border with zero mid-section clipping.
 */
function generateTopRightWavePaths(count: number): string[] {
  const paths: string[] = [];
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const startX = 180 + t * 280;
    const startY = -20;
    const cp1X = 520 + t * 140;
    const cp1Y = 260 - t * 90;
    const cp2X = 940 - t * 80;
    const cp2Y = 220 - t * 130;
    const midX = 1100 + t * 50;
    const midY = 95 + t * 45;
    const cp3X = 1260 + t * 60;
    const cp3Y = -20 + t * 130;
    const endX = 1500;
    const endY = 210 - t * 180;

    paths.push(
      `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${cp1X.toFixed(1)} ${cp1Y.toFixed(1)}, ${cp2X.toFixed(1)} ${cp2Y.toFixed(1)}, ${midX.toFixed(1)} ${midY.toFixed(1)} S ${cp3X.toFixed(1)} ${cp3Y.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`
    );
  }
  return paths;
}

/**
 * Full-bleed left-to-bottom sweeping curve: enters from the left edge,
 * sweeps gracefully in a deep smooth arc, and joins seamlessly into the bottom border
 * (never cut off mid-section).
 */
function generateLeftSweepPaths(count: number): string[] {
  const paths: string[] = [];
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const startX = -40;
    const startY = 20 + t * 260;
    const cp1X = 240 + t * 120;
    const cp1Y = 180 + t * 140;
    const cp2X = 560 + t * 110;
    const cp2Y = 390 + t * 45;
    const endX = 820 + t * 180;
    const endY = 460;

    paths.push(
      `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${cp1X.toFixed(1)} ${cp1Y.toFixed(1)}, ${cp2X.toFixed(1)} ${cp2Y.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`
    );
  }
  return paths;
}

/**
 * Smooth bottom-right ribbon curve that enters from the bottom edge
 * and exits cleanly through the right edge.
 */
function generateBottomRightLoopPaths(count: number): string[] {
  const paths: string[] = [];
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const startX = 740 + t * 220;
    const startY = 460;
    const cp1X = 960 + t * 80;
    const cp1Y = 260 - t * 60;
    const cp2X = 1220 - t * 40;
    const cp2Y = 180 + t * 110;
    const endX = 1500;
    const endY = 60 + t * 240;

    paths.push(
      `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${cp1X.toFixed(1)} ${cp1Y.toFixed(1)}, ${cp2X.toFixed(1)} ${cp2Y.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`
    );
  }
  return paths;
}

const TOP_RIGHT_WAVE_PATHS = generateTopRightWavePaths(22);
const LEFT_SWEEP_PATHS = generateLeftSweepPaths(22);
const BOTTOM_RIGHT_LOOP_PATHS = generateBottomRightLoopPaths(20);

export function GeometricWaveBg({
  variant = 'light',
  position = 'full',
}: GeometricWaveBgProps) {
  const strokeColor = variant === 'dark' ? '#9DA8CF' : '#7186B8';
  const baseOpacity = variant === 'dark' ? 0.16 : 0.22;

  const showLeft = position === 'left' || position === 'full';
  const showTopRight = position === 'top-right' || position === 'both' || position === 'full';
  const showBottomRight = position === 'bottom-right' || position === 'both';

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {showLeft && (
        <svg
          viewBox="0 0 1440 440"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-x-0 bottom-0 h-[75%] w-full"
          style={{ opacity: baseOpacity }}
        >
          {LEFT_SWEEP_PATHS.map((d, idx) => (
            <path
              key={idx}
              d={d}
              stroke={strokeColor}
              strokeWidth="0.95"
              strokeLinecap="round"
            />
          ))}
        </svg>
      )}

      {showTopRight && (
        <svg
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-x-0 top-0 h-[65%] w-full"
          style={{ opacity: baseOpacity }}
        >
          {TOP_RIGHT_WAVE_PATHS.map((d, idx) => (
            <path
              key={idx}
              d={d}
              stroke={strokeColor}
              strokeWidth="0.95"
              strokeLinecap="round"
            />
          ))}
        </svg>
      )}

      {showBottomRight && (
        <svg
          viewBox="0 0 1440 440"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-x-0 bottom-0 h-[75%] w-full"
          style={{ opacity: baseOpacity }}
        >
          {BOTTOM_RIGHT_LOOP_PATHS.map((d, idx) => (
            <path
              key={idx}
              d={d}
              stroke={strokeColor}
              strokeWidth="0.95"
              strokeLinecap="round"
            />
          ))}
        </svg>
      )}
    </div>
  );
}
