import { useEffect, useRef } from 'react';

const ASCII_CHARS = ' .:-=+*#%@';

/**
 * Interactive ASCII torus-orb canvas that responds to cursor movement and clicks.
 */
export default function HeroCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 800;
    const height = 800;
    canvas.width = width;
    canvas.height = height;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let angleA = 0.6;
    let angleB = 0.4;
    let pointerX = -999;
    let pointerY = -999;
    let rippleStrength = 0;
    let animationId = 0;

    const cols = 44;
    const rows = 44;
    const cellW = width / cols;
    const cellH = height / rows;

    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width) * width;
      pointerY = ((e.clientY - rect.top) / rect.height) * height;
    };

    const handlePointerLeave = () => {
      pointerX = -999;
      pointerY = -999;
    };

    const handleClick = () => {
      rippleStrength = 1;
    };

    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerleave', handlePointerLeave);
    canvas.addEventListener('click', handleClick);

    const zBuffer = new Float32Array(cols * rows);
    const charBuffer = new Array(cols * rows);

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);
      zBuffer.fill(0);
      charBuffer.fill(null);

      const cosA = Math.cos(angleA);
      const sinA = Math.sin(angleA);
      const cosB = Math.cos(angleB);
      const sinB = Math.sin(angleB);

      const r1 = 1.0;
      const r2 = 2.05;
      const k2 = 5.2;
      const k1 = 36;

      for (let theta = 0; theta < Math.PI * 2; theta += 0.09) {
        const cosT = Math.cos(theta);
        const sinT = Math.sin(theta);

        for (let phi = 0; phi < Math.PI * 2; phi += 0.04) {
          const cosP = Math.cos(phi);
          const sinP = Math.sin(phi);

          const circleX = r2 + r1 * cosT;
          const circleY = r1 * sinT;

          const x =
            circleX * (cosB * cosP + sinA * sinB * sinP) -
            circleY * cosA * sinB;
          const y =
            circleX * (sinB * cosP - sinA * cosB * sinP) +
            circleY * cosA * cosB;
          const z = k2 + cosA * circleX * sinP + circleY * sinA;
          const ooz = 1 / z;

          const xp = Math.floor(cols / 2 + k1 * ooz * x);
          const yp = Math.floor(rows / 2 - k1 * ooz * y);

          if (xp < 0 || xp >= cols || yp < 0 || yp >= rows) continue;

          const lum =
            cosP * cosT * sinB -
            cosA * cosT * sinP -
            sinA * sinT +
            cosB * (cosA * sinT - cosT * sinA * sinP);

          const idx = xp + yp * cols;
          if (ooz > zBuffer[idx]) {
            zBuffer[idx] = ooz;
            const lumIdx = Math.max(
              1,
              Math.min(ASCII_CHARS.length - 1, Math.floor((lum + 1.2) * 3.8))
            );
            charBuffer[idx] = {
              ch: ASCII_CHARS[lumIdx],
              lum: lumIdx / (ASCII_CHARS.length - 1),
            };
          }
        }
      }

      ctx.font = 'bold 17px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const cell = charBuffer[col + row * cols];
          if (!cell) continue;

          let drawX = col * cellW + cellW / 2;
          let drawY = row * cellH + cellH / 2;

          const dx = drawX - pointerX;
          const dy = drawY - pointerY;
          const dist = Math.hypot(dx, dy);

          if (dist < 140 && dist > 0.1) {
            const force = ((140 - dist) / 140) * (18 + rippleStrength * 24);
            drawX += (dx / dist) * force;
            drawY += (dy / dist) * force;
          }

          const alpha = 0.28 + cell.lum * 0.72;
          ctx.fillStyle =
            cell.lum > 0.58
              ? `rgba(100, 255, 218, ${alpha.toFixed(2)})`
              : `rgba(136, 146, 176, ${alpha.toFixed(2)})`;
          ctx.fillText(cell.ch, drawX, drawY);
        }
      }

      rippleStrength *= 0.92;
      if (!reducedMotion) {
        angleA += 0.012;
        angleB += 0.007;
        animationId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(animationId);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
      canvas.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <div className="hero-canvas-wrap">
      <canvas
        ref={canvasRef}
        className="hero-canvas"
        aria-label="Interactive ASCII geometric simulation"
      />
    </div>
  );
}
