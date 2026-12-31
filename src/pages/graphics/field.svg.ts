// Sweep two families of ellipses along a parametric curve at build time.
export function GET() {
  const rings = Array.from({ length: 86 }, (_, i) => {
    const t = (i / 85) * 3.9 - 2;
    const x = 296 + 144 * Math.sin(t);
    const y = 218 - 72 * Math.sin(t * 1.35);
    const radius = 130 + 32 * Math.cos(t * 2.1);
    return `<ellipse transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${(t * 44 + 36).toFixed(2)})" rx="${radius.toFixed(2)}" ry="${(radius * 0.57).toFixed(2)}" stroke="${i < 43 ? '#171714' : '#fff8e9'}"/>`;
  });
  return new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 588 428" fill="none">
    <path stroke="#171714" d="M33 32h12m-6 -6v12M546 32h12m-6 -6v12M33 395h12m-6 -6v12M546 395h12m-6 -6v12"/>
    <g stroke-width="2.85">${rings.join('')}</g></svg>`,
    { headers: { 'Content-Type': 'image/svg+xml' } },
  );
}
