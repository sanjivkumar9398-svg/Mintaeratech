"use client";

import { useEffect, useRef } from "react";

/**
 * Hero visual: the Mintaera elephant (AI circuit ears + spark), in brand teal,
 * with light CSS animations (float, ear flap, circuit draw-in, blink, spark pulse).
 * Pure SVG + CSS — no libraries. Animations stop for users with reduced motion.
 */
export default function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);

  // Ears flap faster while the page is scrolling, then settle back to the idle flap.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let t: ReturnType<typeof setTimeout> | undefined;
    const onScroll = () => {
      el.classList.add("el-scrolling");
      if (t) clearTimeout(t);
      t = setTimeout(() => el.classList.remove("el-scrolling"), 450);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (t) clearTimeout(t);
    };
  }, []);

  return (
    <div ref={ref} className="el-wrap group relative mx-auto hidden aspect-square w-full max-w-[440px] cursor-pointer lg:block lg:scale-[0.85] xl:scale-100" aria-hidden>
      {/* glow + slow ring behind the elephant */}
      <div className="absolute inset-[14%] rounded-full bg-brand/30 blur-[80px]" />
      <svg className="el-ring absolute inset-0 h-full w-full" viewBox="0 0 400 400">
        <circle cx="200" cy="200" r="186" fill="none" stroke="rgba(127,207,196,.22)" strokeDasharray="2 7" />
        <circle cx="200" cy="14" r="4" fill="#7FCFC4" />
        <circle cx="386" cy="200" r="3" fill="#B5E3DC" opacity=".7" />
        <circle cx="68" cy="332" r="3" fill="#7FCFC4" opacity=".6" />
      </svg>
      <svg className="el-ring-rev absolute inset-[9%] h-[82%] w-[82%]" viewBox="0 0 400 400">
        <circle cx="200" cy="200" r="190" fill="none" stroke="rgba(127,207,196,.12)" />
        <circle cx="10" cy="200" r="3.5" fill="#4DB8AA" />
      </svg>

      <svg className="el-float relative h-full w-full drop-shadow-[0_30px_40px_rgba(0,0,0,.35)]" viewBox="0 0 400 400">
        <defs>
          <linearGradient id="elHead" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset=".6" stopColor="#F2FAF8" />
            <stop offset="1" stopColor="#D5EEE9" />
          </linearGradient>
          <linearGradient id="elEar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#E6F5F2" />
            <stop offset="1" stopColor="#C3E7E0" />
          </linearGradient>
          <radialGradient id="elShine">
            <stop offset="0" stopColor="#fff" stopOpacity=".22" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <filter id="elGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* ears (each flaps from where it meets the head) */}
        <g className="el-ear-l">
          <path d="M146 110 C80 80 34 130 44 200 C52 256 104 276 150 240 Z" fill="url(#elEar)" />
          <g stroke="#0E9C8E" strokeWidth="3" fill="none" strokeLinecap="round">
            <polyline className="el-trace" pathLength={1} points="138,140 96,140 78,168" />
            <polyline className="el-trace" style={{ animationDelay: ".25s, 1.6s" }} pathLength={1} points="96,140 84,206 112,236" />
          </g>
          <g fill="#0E9C8E">
            <circle className="el-node" cx="78" cy="168" r="5" />
            <circle className="el-node" style={{ animationDelay: ".6s" }} cx="112" cy="236" r="5" />
            <circle className="el-node" style={{ animationDelay: "1.2s" }} cx="96" cy="140" r="4" />
          </g>
        </g>
        <g className="el-ear-r">
          <path d="M254 110 C320 80 366 130 356 200 C348 256 296 276 250 240 Z" fill="url(#elEar)" />
          <g stroke="#0E9C8E" strokeWidth="3" fill="none" strokeLinecap="round">
            <polyline className="el-trace" style={{ animationDelay: ".15s, 1.5s" }} pathLength={1} points="262,140 304,140 322,168" />
            <polyline className="el-trace" style={{ animationDelay: ".4s, 1.7s" }} pathLength={1} points="304,140 316,206 288,236" />
          </g>
          <g fill="#0E9C8E">
            <circle className="el-node" style={{ animationDelay: ".3s" }} cx="322" cy="168" r="5" />
            <circle className="el-node" style={{ animationDelay: ".9s" }} cx="288" cy="236" r="5" />
            <circle className="el-node" style={{ animationDelay: "1.5s" }} cx="304" cy="140" r="4" />
          </g>
        </g>

        {/* tusks */}
        <path d="M176 252 C164 276 150 284 136 282" fill="none" stroke="#0E9C8E" strokeWidth="9" strokeLinecap="round" />
        <path d="M232 252 C244 276 258 284 272 282" fill="none" stroke="#0E9C8E" strokeWidth="9" strokeLinecap="round" />

        {/* head + trunk */}
        <path
          d="M200 80 C262 80 268 140 262 196 C258 236 236 250 226 268 V300 C226 334 250 346 270 334 C282 326 296 330 294 342 C290 362 262 372 240 368 C210 362 186 340 180 300 V266 C164 250 142 236 138 196 C132 140 138 80 200 80 Z"
          fill="url(#elHead)"
        />
        {/* soft highlight on the forehead */}

        {/* eyes (blink) — swap to happy eyes on hover */}
        <g className="el-eyes-normal">
          <g className="el-eye">
            <circle cx="172" cy="178" r="8" fill="#0B2420" />
            <circle cx="169.5" cy="175.5" r="2.4" fill="#fff" />
          </g>
          <g className="el-eye">
            <circle cx="228" cy="178" r="8" fill="#0B2420" />
            <circle cx="225.5" cy="175.5" r="2.4" fill="#fff" />
          </g>
        </g>
        <g className="el-eyes-happy" stroke="#0B2420" strokeWidth="5" strokeLinecap="round" fill="none">
          <path d="M160 182 Q173 166 186 180" />
          <path d="M240 182 Q227 166 214 180" />
        </g>
        {/* cheeks (appear on hover) */}
        <g className="el-cheeks" fill="#0E9C8E" opacity=".28">
          <ellipse cx="158" cy="203" rx="11" ry="6.5" />
          <ellipse cx="242" cy="203" rx="11" ry="6.5" />
        </g>

        {/* spark held by the trunk */}
        <circle className="el-spark-ring" cx="300" cy="316" r="14" fill="none" stroke="#7FCFC4" strokeWidth="2" />
        <circle className="el-spark-ring" style={{ animationDelay: "1.2s" }} cx="300" cy="316" r="14" fill="none" stroke="#7FCFC4" strokeWidth="2" />
        <circle cx="300" cy="316" r="20" fill="none" stroke="#7FCFC4" strokeWidth="2" opacity=".45" />
        <circle className="el-spark" cx="300" cy="316" r="10" fill="#0E9C8E" />
      </svg>
    </div>
  );
}
