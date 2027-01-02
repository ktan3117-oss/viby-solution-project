import { useEffect, useRef } from "react";

function DotSphere() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, g = c.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf;
    const draw = (now) => {
      const t = still ? 4 : now / 1000, w = c.clientWidth, h = c.clientHeight;
      if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
      g.clearRect(0, 0, w, h);
      g.fillStyle = "#d6feac";
      const R = Math.min(w, h) * 0.4;
      for (let i = 0; i < 900; i++) {
        const v = 1 - (i / 899) * 2, r = Math.sqrt(1 - v * v), a = i * 2.39996 + t * 0.25;
        const z = (Math.sin(a) * r + 1) / 2;
        g.globalAlpha = 0.08 + z * 0.4;
        g.beginPath();
        g.arc(w / 2 + Math.cos(a) * r * R, h / 2 + v * R, 0.8 + z * 1.6, 0, 7);
        g.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} aria-hidden="true" />;
}

const css = `
.am{position:relative;overflow:hidden;min-height:100vh;display:grid;place-items:center;padding:96px 20px;text-align:center;color:#eeeeee;
  background:linear-gradient(165deg,#232323 0%,#2d4d31 55%,#6f9a5c 100%);font-family:Helvetica,'Helvetica Neue',Arial,sans-serif}
.am *{box-sizing:border-box;margin:0}
.am canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.am main{position:relative;animation:rise 1.2s .3s cubic-bezier(.16,1,.3,1) both}
.am h1{font-size:clamp(48px,10vw,124px);font-weight:300;letter-spacing:-.055em;line-height:1;text-shadow:0 2px 24px #232323}
.am p{margin:24px 0 32px;text-shadow:0 2px 24px #232323}
.am button{font:inherit;cursor:pointer;padding:16px 32px;margin:6px;border-radius:99px;border:1px solid #d6feac;background:#d6feac;color:#232323;transition:transform .3s}
.am button:hover{transform:translateY(-3px)}
.am .alt{background:#2d4d31;color:#eeeeee}
.am .toast{position:fixed;z-index:3;top:20px;right:20px;padding:16px 22px;border-radius:18px;background:#eeeeee;color:#2d4d31;border:1px solid #d6feac;box-shadow:0 20px 40px -22px #232323;animation:toast 5s 1s both;pointer-events:none}
@keyframes rise{from{opacity:0;transform:translateY(40px);filter:blur(14px)}}
@keyframes toast{0%{opacity:0;transform:translateY(-30px)}10%,88%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-30px);visibility:hidden}}
@media(prefers-reduced-motion:reduce){.am main{animation:none}}
`;

export default function DoctorWelcome({ name = "Dr. Meera", onContinue, onCompleteProfile }) {
  return (
    <div className="am">
      <style>{css}</style>
      <DotSphere />
      <div className="toast" role="status">✓ Signed in successfully</div>
      <main>
        <h1>Welcome,<br />{name}.</h1>
        <p>Your patients and schedule, in one calm space.</p>
        <button type="button" onClick={onCompleteProfile}>Complete my profile</button>
        <button type="button" className="alt" onClick={onContinue}>Go to dashboard</button>
      </main>
    </div>
  );
}
