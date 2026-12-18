"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const OL = "#111";
const GREET_MS = 4200;

/**
 * Floating Bengals-style tiger mascot linking to the Who Dey Tracker app.
 * Original cartoon tiger head drawn as inline SVG; all motion lives in whodey.css.
 *
 * Behavior: it peeks in from the right edge (ear and eye showing). The first time
 * the hero scrolls out of view it slides fully in, grins and says "Who Dey!" for a
 * few seconds, then slides back to peeking. Hover or keyboard focus brings it out
 * again (CSS). On touch screens the first tap brings it out instead of navigating.
 */
export default function WhoDey() {
  const [out, setOut] = useState(false);
  const greeted = useRef(false);
  const timer = useRef<number | undefined>(undefined);

  const wave = useCallback((ms: number) => {
    window.clearTimeout(timer.current);
    setOut(true);
    timer.current = window.setTimeout(() => setOut(false), ms);
  }, []);

  useEffect(() => {
    const hero = document.querySelector(".hero");
    if (!hero) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!greeted.current && !e.isIntersecting && e.boundingClientRect.bottom < 0) {
          greeted.current = true;
          wave(GREET_MS);
        }
      },
      { threshold: 0 },
    );
    io.observe(hero);
    return () => {
      io.disconnect();
      window.clearTimeout(timer.current);
    };
  }, [wave]);

  return (
    <a
      href="https://whodey-tracker.web.app/"
      target="_blank"
      rel="noopener noreferrer"
      className={out ? "whodey is-out" : "whodey"}
      aria-label="Who Dey Tracker, my Bengals game tracker app (opens in a new tab)"
      onClick={(e) => {
        // Touch screens have no hover: the first tap brings the tiger out, the second opens the app.
        if (!out && window.matchMedia("(hover: none)").matches) {
          e.preventDefault();
          wave(GREET_MS + 1500);
        }
      }}
    >
      <span className="whodey-bubble" aria-hidden="true">
        Who Dey!
      </span>
      <span className="whodey-float" aria-hidden="true">
        <svg className="whodey-svg" viewBox="0 0 120 120" focusable="false">
          <g className="wd-head" stroke={OL} strokeLinejoin="round" strokeLinecap="round">
            <g className="wd-rim" fill="#f4efe4" stroke="#f4efe4" strokeWidth="11">
              <path d="M22 46C14 32 15 18 21 10C33 12 44 19 48 27Z" />
              <path d="M98 46C106 32 105 18 99 10C87 12 76 19 72 27Z" />
              <path d="M60 18C80 18 96 28 100 44L109 50L101 57L110 65L100 70L105 80C97 95 80 106 60 107C40 106 23 95 15 80L20 70L10 65L19 57L11 50L20 44C24 28 40 18 60 18Z" />
            </g>
            <g className="wd-ear wd-ear-l">
              <path d="M22 46C14 32 15 18 21 10C33 12 44 19 48 27Z" fill="#FB4F14" strokeWidth="4" />
              <path d="M26 37C23 29 23 22 25 18C32 20 37 23 40 28Z" fill="#fff" strokeWidth="0" />
            </g>
            <g className="wd-ear wd-ear-r">
              <path d="M98 46C106 32 105 18 99 10C87 12 76 19 72 27Z" fill="#FB4F14" strokeWidth="4" />
              <path d="M94 37C97 29 97 22 95 18C88 20 83 23 80 28Z" fill="#fff" strokeWidth="0" />
            </g>
            <path
              d="M60 18C80 18 96 28 100 44L109 50L101 57L110 65L100 70L105 80C97 95 80 106 60 107C40 106 23 95 15 80L20 70L10 65L19 57L11 50L20 44C24 28 40 18 60 18Z"
              fill="#FB4F14"
              strokeWidth="4.5"
            />
            <g fill={OL} strokeWidth="0">
              <path d="M50 20Q60 25 70 20L65 31Q60 34 55 31Z" />
              <path d="M36 25L54 36L40 35Z" />
              <path d="M84 25L66 36L80 35Z" />
              <path d="M24 36L42 42L27 45Z" />
              <path d="M96 36L78 42L93 45Z" />
              <path d="M12 58L31 62L16 66Z" />
              <path d="M108 58L89 62L104 66Z" />
              <path d="M17 72L33 71L21 78Z" />
              <path d="M103 72L87 71L99 78Z" />
            </g>
            <ellipse cx="44" cy="55" rx="13" ry="10" fill="#fff" strokeWidth="0" />
            <ellipse cx="76" cy="55" rx="13" ry="10" fill="#fff" strokeWidth="0" />
            <path
              d="M60 62C49 58 34 64 34 78C34 92 48 97 60 90C72 97 86 92 86 78C86 64 71 58 60 62Z"
              fill="#fff"
              strokeWidth="3"
            />
            <path d="M48 93Q60 104 72 93Q60 98 48 93Z" fill="#fff" strokeWidth="3" />
            <g className="wd-eye wd-eye-l">
              <ellipse cx="45" cy="55" rx="8" ry="7" fill="#fff" strokeWidth="3" />
              <g className="wd-pupil">
                <circle cx="46.5" cy="56" r="4" fill={OL} strokeWidth="0" />
                <circle cx="48" cy="54.5" r="1.3" fill="#fff" strokeWidth="0" />
              </g>
            </g>
            <g className="wd-eye wd-eye-r">
              <ellipse cx="75" cy="55" rx="8" ry="7" fill="#fff" strokeWidth="3" />
              <g className="wd-pupil">
                <circle cx="73.5" cy="56" r="4" fill={OL} strokeWidth="0" />
                <circle cx="75" cy="54.5" r="1.3" fill="#fff" strokeWidth="0" />
              </g>
            </g>
            <path className="wd-brow" d="M35 46Q44 39 54 45" fill="none" strokeWidth="4.5" />
            <path className="wd-brow" d="M85 46Q76 39 66 45" fill="none" strokeWidth="4.5" />
            <g className="wd-whiskers" fill="none" strokeWidth="1.6">
              <path d="M36 76L20 73M36 81L21 83M37 86L25 92" />
              <path d="M84 76L100 73M84 81L99 83M83 86L95 92" />
            </g>
            <g fill={OL} strokeWidth="0">
              <circle cx="46" cy="77" r="1.3" />
              <circle cx="50" cy="73" r="1.3" />
              <circle cx="74" cy="77" r="1.3" />
              <circle cx="70" cy="73" r="1.3" />
            </g>
            <path className="wd-grin" d="M44 81Q52 90 60 80Q68 90 76 81" fill="none" strokeWidth="3.2" />
            <g className="wd-jaw">
              <path d="M45 81Q60 79 75 81Q72 98 60 99Q48 98 45 81Z" fill="#5a0d0d" strokeWidth="3.2" />
              <path d="M51 92Q60 86 69 92Q66 98 60 98Q54 98 51 92Z" fill="#ef5a6f" strokeWidth="0" />
              <path d="M48 81L50 86L52 81M68 81L70 86L72 81" fill="#fff" strokeWidth="1.2" />
            </g>
            <path d="M51 64L69 64Q69 71 60 75Q51 71 51 64Z" fill={OL} strokeWidth="2" />
            <path d="M60 75L60 80" fill="none" strokeWidth="3" />
          </g>
        </svg>
      </span>
    </a>
  );
}
