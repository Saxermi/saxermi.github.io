// Midpoint displacement with a fixed seed keeps the skyline stable across builds.
export function GET() {
  let seed = 916;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  function ridge(color: string, heights: number[]) {
    const points: string[] = [];
    function trace(x: number, y: number, width: number, end: number) {
      if (width < 5) {
        points.push(`${x},${Math.round(y)}`);
        return;
      }
      const mid =
        (y + end) / 2 + (random() - 0.5) * Math.pow(width, 0.72) * 1.5;
      trace(x, y, width / 2, mid);
      trace(x + width / 2, mid, width / 2, end);
    }
    for (let i = 0; i < heights.length - 1; i++) {
      trace(i * 160, heights[i], 160, heights[i + 1]);
    }
    const path = `M0 600 L${points.join(' ')} 1280,${heights.at(-1)} V600 Z`;
    const id = 'ridge-' + color.slice(1);
    return `<defs><path id="${id}" d="${path}"/></defs>
      <use href="#${id}" fill="${color}"/><use href="#${id}" fill="url(#hatch)"/>`;
  }
  const layers = [
    ridge('#eb857f', [205, 149, 220, 188, 258, 279, 140, 211, 170]),
    ridge('#b8588c', [236, 194, 270, 169, 238, 320, 226, 153, 248]),
    ridge('#743776', [324, 287, 256, 342, 187, 288, 349, 279, 317]),
    ridge('#4c266d', [359, 307, 327, 378, 417, 371, 321, 355, 270]),
    ridge('#331952', [392, 376, 410, 445, 493, 425, 471, 398, 363]),
    ridge('#201439', [484, 439, 498, 518, 572, 534, 469, 501, 450]),
  ];
  return new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="600" viewBox="0 0 1280 600">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#c7bcff"/><stop offset=".42" stop-color="#ffad90"/><stop offset="1" stop-color="#ff865b"/></linearGradient>
      <pattern id="hatch" width="5" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(43)"><path stroke="#fff5df" opacity=".1" d="M0 0V6"/></pattern>
      <pattern id="sun" width="8" height="8" patternUnits="userSpaceOnUse"><path fill="#fff3bd" d="M0 0H8V7H0Z"/></pattern>
    </defs>
    <path fill="url(#sky)" d="M0 0H1280V600H0Z"/>
    <circle cx="883" cy="188" r="132" fill="url(#sun)"/>
    ${layers.join('')}
  </svg>`,
    { headers: { 'Content-Type': 'image/svg+xml' } },
  );
}
