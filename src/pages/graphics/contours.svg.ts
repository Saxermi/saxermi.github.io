// Nested closed elevation bands for the project index. Decorative, not measured data.
export function GET() {
  const hills = [
    [72, 110],
    [347, 294],
    [624, 86],
    [808, 270],
    [1080, 120],
  ];
  const lines = hills.map(([x, y], i) => {
    const paths = Array.from({ length: 23 }, (_, level) => {
      const points = Array.from({ length: 72 }, (_, n) => {
        const t = (n * Math.PI) / 36;
        const r =
          (level + 1) *
          10 *
          (1 + 0.12 * Math.sin(3 * t + i) + 0.04 * Math.cos(7 * t));
        return `${Math.round(x + r * Math.cos(t))},${Math.round(y + r * 0.85 * Math.sin(t))}`;
      });
      return `<path d="M${points.join(' ')}Z" stroke-width="${level % 5 === 0 ? 1.8 : 0.7}"/>`;
    });
    return paths.join('');
  });
  return new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 400" preserveAspectRatio="none">
    <defs><linearGradient id="land" x2="1" y2=".5"><stop stop-color="#492574"/><stop offset=".5" stop-color="#b55c87"/><stop offset="1" stop-color="#ff996a"/></linearGradient></defs>
    <rect width="1200" height="400" fill="url(#land)"/>
    <g fill="none" stroke="#361843" opacity=".48">${lines.join('')}</g>
  </svg>`,
    { headers: { 'Content-Type': 'image/svg+xml' } },
  );
}
