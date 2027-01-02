// Soft leaf shadows on a forest green wall, drawn in code (no image files).
const LEAF = 'M0 0 C 60 -46, 190 -40, 290 0 C 190 26, 70 30, 0 0 Z';

// A ring of leaves that turns around its own centre (see auth.css).
function Wheel({ side }) {
  return (
    <svg className={`wheel wheel-${side}`} viewBox="-440 -440 880 880" aria-hidden="true">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
        <path key={angle} d={LEAF} transform={`rotate(${angle}) translate(30 0) scale(${i % 2 ? 1 : 1.35})`} />
      ))}
    </svg>
  );
}

export default function Background() {
  return (
    <>
    <svg className="bg" viewBox="0 0 1440 960" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9" /></filter>
        <filter id="wide" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="80" /></filter>
      </defs>
      <rect width="1440" height="960" fill="#344F3B" />
      <g filter="url(#wide)">
        <ellipse cx="1180" cy="300" rx="330" ry="270" fill="#D2E69E" opacity=".75" />
        <ellipse cx="1260" cy="240" rx="170" ry="140" fill="#FBFAF6" opacity=".55" />
        <ellipse cx="240" cy="850" rx="420" ry="130" fill="#D2E69E" opacity=".5" transform="rotate(14 240 850)" />
        <ellipse cx="120" cy="80" rx="420" ry="300" fill="#1f3125" opacity=".8" />
      </g>
    </svg>
    <Wheel side="left" />
    <Wheel side="right" />
    </>
  );
}
