import React from 'react';

interface EmblemProps {
  className?: string;
  title?: string;
}

/**
 * Crisp transparent Rose vector emblem (replaces generic leaf emoji in Satyanaam headers).
 */
export const RoseEmblem: React.FC<EmblemProps> = ({ className = 'w-5 h-5', title }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block align-middle ${className}`}
    role={title ? 'img' : undefined}
    aria-label={title}
    aria-hidden={title ? undefined : true}
  >
    {/* Left & right emerald leaves */}
    <path
      d="M27 38C18 35 11 38 7 45C15 47 22 44 27 38Z"
      fill="url(#bvRoseLeafL)"
    />
    <path
      d="M37 38C46 35 53 38 57 45C49 47 42 44 37 38Z"
      fill="url(#bvRoseLeafR)"
    />
    <path d="M27 38C21 40 15 42 10 44" stroke="#065f46" strokeWidth="1.2" strokeLinecap="round" opacity="0.65" />
    <path d="M37 38C43 40 49 42 54 44" stroke="#065f46" strokeWidth="1.2" strokeLinecap="round" opacity="0.65" />

    {/* Slender emerald stem & calyx */}
    <path d="M32 41V57" stroke="#047857" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M24 38C28 43 32 45 32 45C32 45 36 43 40 38C36 39 28 39 24 38Z" fill="#059669" />

    {/* Outer crimson rose petals */}
    <path
      d="M32 10C22 10 15 17 16 26C17 35 24 41 32 41C40 41 47 35 48 26C49 17 42 10 32 10Z"
      fill="url(#bvRoseOuter)"
    />
    <path
      d="M17 20C14 25 16 33 22 37C20 31 22 23 28 19C23 17 19 18 17 20Z"
      fill="#be123c"
      opacity="0.72"
    />
    <path
      d="M47 20C50 25 48 33 42 37C44 31 42 23 36 19C41 17 45 18 47 20Z"
      fill="#9f1239"
      opacity="0.68"
    />

    {/* Mid rose petals */}
    <path
      d="M32 13C24 14 20 20 21 28C22 34 27 38 32 38C37 38 42 34 43 28C44 20 40 14 32 13Z"
      fill="url(#bvRoseMid)"
    />

    {/* Inner spiral bud highlights */}
    <path
      d="M25 22C25 17.5 29 14.5 34 15.5C38.5 16.5 40.5 21 38.5 25.5C36.8 29.5 32.5 31.5 28.5 30C25 28.8 23.5 25.2 25 22Z"
      fill="#fb7185"
      opacity="0.88"
    />
    <path
      d="M28.5 22.5C29 19.5 32 18 34.5 19C36.8 20 37.2 23 35.5 25.2C33.8 27.2 30.8 27.4 29 25.8"
      stroke="#ffe4e6"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M26 28.5C29.5 32 35.5 32 38.5 28"
      stroke="#881337"
      strokeWidth="1.4"
      strokeLinecap="round"
      opacity="0.55"
    />
    <circle cx="32.2" cy="22.8" r="1.8" fill="#fef3c7" opacity="0.9" />

    <defs>
      <linearGradient id="bvRoseLeafL" x1="7" y1="36" x2="27" y2="45" gradientUnits="userSpaceOnUse">
        <stop stopColor="#10b981" />
        <stop offset="1" stopColor="#047857" />
      </linearGradient>
      <linearGradient id="bvRoseLeafR" x1="57" y1="36" x2="37" y2="45" gradientUnits="userSpaceOnUse">
        <stop stopColor="#10b981" />
        <stop offset="1" stopColor="#047857" />
      </linearGradient>
      <radialGradient id="bvRoseOuter" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(32 22) rotate(90) scale(21)">
        <stop stopColor="#f43f5e" />
        <stop offset="0.65" stopColor="#be123c" />
        <stop offset="1" stopColor="#881337" />
      </radialGradient>
      <radialGradient id="bvRoseMid" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(32 23) rotate(90) scale(16)">
        <stop stopColor="#fda4af" />
        <stop offset="0.55" stopColor="#e11d48" />
        <stop offset="1" stopColor="#9f1239" />
      </radialGradient>
    </defs>
  </svg>
);

/**
 * Crisp transparent Lotus-Bandagi vector emblem (replaces generic folded-hands emoji in Saheb Bandagi footers).
 */
export const LotusBandagiEmblem: React.FC<EmblemProps> = ({ className = 'w-6 h-6', title }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block align-middle ${className}`}
    role={title ? 'img' : undefined}
    aria-label={title}
    aria-hidden={title ? undefined : true}
  >
    {/* Subtle emerald lotus base */}
    <path
      d="M12 46C20 51 44 51 52 46C45 53 19 53 12 46Z"
      fill="url(#bvLotusBase)"
    />

    {/* Wide outer lotus petals */}
    <path
      d="M32 45C22 45 12 41 7 32C16 32 25 36 32 45Z"
      fill="url(#bvLotusOuter)"
      stroke="#b45309"
      strokeWidth="0.9"
    />
    <path
      d="M32 45C42 45 52 41 57 32C48 32 39 36 32 45Z"
      fill="url(#bvLotusOuter)"
      stroke="#b45309"
      strokeWidth="0.9"
    />

    {/* Mid golden-rose lotus petals */}
    <path
      d="M32 44C21 40 16 31 15 21C23 25 29 33 32 44Z"
      fill="url(#bvLotusMid)"
      stroke="#b45309"
      strokeWidth="0.9"
    />
    <path
      d="M32 44C43 40 48 31 49 21C41 25 35 33 32 44Z"
      fill="url(#bvLotusMid)"
      stroke="#b45309"
      strokeWidth="0.9"
    />

    {/* Center upright halo petal */}
    <path
      d="M32 43C23 36 22 22 32 10C42 22 41 36 32 43Z"
      fill="url(#bvLotusCenter)"
      stroke="#b45309"
      strokeWidth="1"
    />

    {/* Delicate Bandagi (folded hands) silhouette at the lotus heart */}
    <path
      d="M31.6 19.5C30.4 22.8 28.4 27.6 26.8 31.8C26.1 33.6 26.4 35.6 27.7 36.8L31.4 39.6V19.5H31.6Z"
      fill="#fef3c7"
      stroke="#92400e"
      strokeWidth="1.25"
      strokeLinejoin="round"
    />
    <path
      d="M32.4 19.5C33.6 22.8 35.6 27.6 37.2 31.8C37.9 33.6 37.6 35.6 36.3 36.8L32.6 39.6V19.5H32.4Z"
      fill="#fde68a"
      stroke="#92400e"
      strokeWidth="1.25"
      strokeLinejoin="round"
    />
    {/* Gold luminous crown dot above fingertips */}
    <circle cx="32" cy="15.2" r="1.8" fill="#fef08a" stroke="#b45309" strokeWidth="0.7" />
    {/* Graceful cuff lines */}
    <path d="M27.4 38.8C29.4 40.4 34.6 40.4 36.6 38.8" stroke="#92400e" strokeWidth="1.35" strokeLinecap="round" />

    <defs>
      <linearGradient id="bvLotusBase" x1="12" y1="46" x2="52" y2="51" gradientUnits="userSpaceOnUse">
        <stop stopColor="#047857" />
        <stop offset="0.5" stopColor="#10b981" />
        <stop offset="1" stopColor="#047857" />
      </linearGradient>
      <linearGradient id="bvLotusOuter" x1="7" y1="32" x2="57" y2="45" gradientUnits="userSpaceOnUse">
        <stop stopColor="#f59e0b" />
        <stop offset="0.5" stopColor="#fde68a" />
        <stop offset="1" stopColor="#d97706" />
      </linearGradient>
      <linearGradient id="bvLotusMid" x1="32" y1="21" x2="32" y2="44" gradientUnits="userSpaceOnUse">
        <stop stopColor="#fffbeb" />
        <stop offset="0.55" stopColor="#fcd34d" />
        <stop offset="1" stopColor="#d97706" />
      </linearGradient>
      <linearGradient id="bvLotusCenter" x1="32" y1="10" x2="32" y2="43" gradientUnits="userSpaceOnUse">
        <stop stopColor="#fffbeb" />
        <stop offset="0.6" stopColor="#fbbf24" />
        <stop offset="1" stopColor="#b45309" />
      </linearGradient>
    </defs>
  </svg>
);

/**
 * Draws a crisp vector Rose emblem onto a Canvas 2D context (transparent background, offline-safe).
 */
export function drawRoseEmblemOnCanvas(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number
): void {
  const s = size / 64;
  ctx.save();
  ctx.translate(cx - 32 * s, cy - 32 * s);
  ctx.scale(s, s);

  // Left emerald leaf
  const leafL = ctx.createLinearGradient(7, 36, 27, 45);
  leafL.addColorStop(0, '#10b981');
  leafL.addColorStop(1, '#047857');
  ctx.fillStyle = leafL;
  ctx.beginPath();
  ctx.moveTo(27, 38);
  ctx.bezierCurveTo(18, 35, 11, 38, 7, 45);
  ctx.bezierCurveTo(15, 47, 22, 44, 27, 38);
  ctx.fill();

  // Right emerald leaf
  const leafR = ctx.createLinearGradient(57, 36, 37, 45);
  leafR.addColorStop(0, '#10b981');
  leafR.addColorStop(1, '#047857');
  ctx.fillStyle = leafR;
  ctx.beginPath();
  ctx.moveTo(37, 38);
  ctx.bezierCurveTo(46, 35, 53, 38, 57, 45);
  ctx.bezierCurveTo(49, 47, 42, 44, 37, 38);
  ctx.fill();

  // Leaf veins
  ctx.strokeStyle = 'rgba(6, 95, 70, 0.65)';
  ctx.lineWidth = 1.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(27, 38);
  ctx.quadraticCurveTo(18, 41, 10, 44);
  ctx.moveTo(37, 38);
  ctx.quadraticCurveTo(46, 41, 54, 44);
  ctx.stroke();

  // Stem & calyx
  ctx.strokeStyle = '#047857';
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(32, 41);
  ctx.lineTo(32, 57);
  ctx.stroke();

  ctx.fillStyle = '#059669';
  ctx.beginPath();
  ctx.moveTo(24, 38);
  ctx.quadraticCurveTo(28, 43, 32, 45);
  ctx.quadraticCurveTo(36, 43, 40, 38);
  ctx.quadraticCurveTo(32, 39.5, 24, 38);
  ctx.fill();

  // Outer crimson petals
  const outer = ctx.createRadialGradient(32, 22, 2, 32, 24, 21);
  outer.addColorStop(0, '#f43f5e');
  outer.addColorStop(0.65, '#be123c');
  outer.addColorStop(1, '#881337');
  ctx.fillStyle = outer;
  ctx.beginPath();
  ctx.moveTo(32, 10);
  ctx.bezierCurveTo(22, 10, 15, 17, 16, 26);
  ctx.bezierCurveTo(17, 35, 24, 41, 32, 41);
  ctx.bezierCurveTo(40, 41, 47, 35, 48, 26);
  ctx.bezierCurveTo(49, 17, 42, 10, 32, 10);
  ctx.fill();

  // Side shaded fold petals
  ctx.fillStyle = 'rgba(190, 18, 60, 0.72)';
  ctx.beginPath();
  ctx.moveTo(17, 20);
  ctx.bezierCurveTo(14, 25, 16, 33, 22, 37);
  ctx.bezierCurveTo(20, 31, 22, 23, 28, 19);
  ctx.bezierCurveTo(23, 17, 19, 18, 17, 20);
  ctx.fill();

  ctx.fillStyle = 'rgba(159, 18, 57, 0.68)';
  ctx.beginPath();
  ctx.moveTo(47, 20);
  ctx.bezierCurveTo(50, 25, 48, 33, 42, 37);
  ctx.bezierCurveTo(44, 31, 42, 23, 36, 19);
  ctx.bezierCurveTo(41, 17, 45, 18, 47, 20);
  ctx.fill();

  // Mid rose petals
  const mid = ctx.createRadialGradient(32, 23, 1, 32, 25, 16);
  mid.addColorStop(0, '#fda4af');
  mid.addColorStop(0.55, '#e11d48');
  mid.addColorStop(1, '#9f1239');
  ctx.fillStyle = mid;
  ctx.beginPath();
  ctx.moveTo(32, 13);
  ctx.bezierCurveTo(24, 14, 20, 20, 21, 28);
  ctx.bezierCurveTo(22, 34, 27, 38, 32, 38);
  ctx.bezierCurveTo(37, 38, 42, 34, 43, 28);
  ctx.bezierCurveTo(44, 20, 40, 14, 32, 13);
  ctx.fill();

  // Inner soft blush bud
  ctx.fillStyle = 'rgba(251, 113, 133, 0.88)';
  ctx.beginPath();
  ctx.moveTo(25, 22);
  ctx.bezierCurveTo(25, 17.5, 29, 14.5, 34, 15.5);
  ctx.bezierCurveTo(38.5, 16.5, 40.5, 21, 38.5, 25.5);
  ctx.bezierCurveTo(36.8, 29.5, 32.5, 31.5, 28.5, 30);
  ctx.bezierCurveTo(25, 28.8, 23.5, 25.2, 25, 22);
  ctx.fill();

  // Highlighted spiral line
  ctx.strokeStyle = '#ffe4e6';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(28.5, 22.5);
  ctx.bezierCurveTo(29, 19.5, 32, 18, 34.5, 19);
  ctx.bezierCurveTo(36.8, 20, 37.2, 23, 35.5, 25.2);
  ctx.bezierCurveTo(33.8, 27.2, 30.8, 27.4, 29, 25.8);
  ctx.stroke();

  // Deep inner fold accent
  ctx.strokeStyle = 'rgba(136, 19, 55, 0.55)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(26, 28.5);
  ctx.quadraticCurveTo(32.5, 33, 38.5, 28);
  ctx.stroke();

  // Warm gold dew center
  ctx.fillStyle = 'rgba(254, 243, 199, 0.92)';
  ctx.beginPath();
  ctx.arc(32.2, 22.8, 1.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Draws a crisp vector Lotus-Bandagi emblem onto a Canvas 2D context (transparent background, offline-safe).
 */
export function drawLotusBandagiOnCanvas(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number
): void {
  const s = size / 64;
  ctx.save();
  ctx.translate(cx - 32 * s, cy - 32 * s);
  ctx.scale(s, s);

  // Emerald lotus base
  const baseGrad = ctx.createLinearGradient(12, 46, 52, 51);
  baseGrad.addColorStop(0, '#047857');
  baseGrad.addColorStop(0.5, '#10b981');
  baseGrad.addColorStop(1, '#047857');
  ctx.fillStyle = baseGrad;
  ctx.beginPath();
  ctx.moveTo(12, 46);
  ctx.bezierCurveTo(20, 51, 44, 51, 52, 46);
  ctx.bezierCurveTo(45, 53, 19, 53, 12, 46);
  ctx.fill();

  // Outer petals
  const outerGrad = ctx.createLinearGradient(7, 32, 57, 45);
  outerGrad.addColorStop(0, '#f59e0b');
  outerGrad.addColorStop(0.5, '#fde68a');
  outerGrad.addColorStop(1, '#d97706');
  ctx.fillStyle = outerGrad;
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 0.95;

  ctx.beginPath();
  ctx.moveTo(32, 45);
  ctx.bezierCurveTo(22, 45, 12, 41, 7, 32);
  ctx.bezierCurveTo(16, 32, 25, 36, 32, 45);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(32, 45);
  ctx.bezierCurveTo(42, 45, 52, 41, 57, 32);
  ctx.bezierCurveTo(48, 32, 39, 36, 32, 45);
  ctx.fill();
  ctx.stroke();

  // Mid petals
  const midGrad = ctx.createLinearGradient(32, 21, 32, 44);
  midGrad.addColorStop(0, '#fffbeb');
  midGrad.addColorStop(0.55, '#fcd34d');
  midGrad.addColorStop(1, '#d97706');
  ctx.fillStyle = midGrad;

  ctx.beginPath();
  ctx.moveTo(32, 44);
  ctx.bezierCurveTo(21, 40, 16, 31, 15, 21);
  ctx.bezierCurveTo(23, 25, 29, 33, 32, 44);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(32, 44);
  ctx.bezierCurveTo(43, 40, 48, 31, 49, 21);
  ctx.bezierCurveTo(41, 25, 35, 33, 32, 44);
  ctx.fill();
  ctx.stroke();

  // Center halo petal
  const centerGrad = ctx.createLinearGradient(32, 10, 32, 43);
  centerGrad.addColorStop(0, '#fffbeb');
  centerGrad.addColorStop(0.6, '#fbbf24');
  centerGrad.addColorStop(1, '#b45309');
  ctx.fillStyle = centerGrad;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(32, 43);
  ctx.bezierCurveTo(23, 36, 22, 22, 32, 10);
  ctx.bezierCurveTo(42, 22, 41, 36, 32, 43);
  ctx.fill();
  ctx.stroke();

  // Delicate folded Bandagi hands
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#92400e';
  ctx.lineWidth = 1.25;

  ctx.fillStyle = '#fef3c7';
  ctx.beginPath();
  ctx.moveTo(31.6, 19.5);
  ctx.bezierCurveTo(30.4, 22.8, 28.4, 27.6, 26.8, 31.8);
  ctx.bezierCurveTo(26.1, 33.6, 26.4, 35.6, 27.7, 36.8);
  ctx.lineTo(31.4, 39.6);
  ctx.lineTo(31.4, 19.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#fde68a';
  ctx.beginPath();
  ctx.moveTo(32.4, 19.5);
  ctx.bezierCurveTo(33.6, 22.8, 35.6, 27.6, 37.2, 31.8);
  ctx.bezierCurveTo(37.9, 33.6, 37.6, 35.6, 36.3, 36.8);
  ctx.lineTo(32.6, 39.6);
  ctx.lineTo(32.6, 19.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Radiant crown dot above fingertips
  ctx.fillStyle = '#fef08a';
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.arc(32, 15.2, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Subtle cuff arc
  ctx.strokeStyle = '#92400e';
  ctx.lineWidth = 1.35;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(27.4, 38.8);
  ctx.quadraticCurveTo(32, 40.8, 36.6, 38.8);
  ctx.stroke();

  ctx.restore();
}

/**
 * Removes decorative plain emojis (lightbulb, leaf, folded hands, etc.) from share-card prose.
 */
export function stripPlainShareEmojis(text: string): string {
  return text
    .replace(/[\u{1F33F}\u{1F64F}\u{1F4A1}\u{1FAB7}\u{1F9EC}\u{1F4D6}\u{2728}\u{1F514}\u{1F338}\u{1F339}]/gu, '')
    .replace(/\uFE0F/g, '')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}
