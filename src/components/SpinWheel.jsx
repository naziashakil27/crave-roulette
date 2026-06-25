import { useRef, useEffect, useCallback } from 'react';
import { getSliceColor, truncate } from '../utils/constants';

export default function SpinWheel({ restaurants, currentAngle, size = 320 }) {
  const canvasRef = useRef(null);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const W = size * dpr;
    canvas.width = W;
    canvas.height = W;
    ctx.scale(dpr, dpr);
    const cx = size / 2, cy = size / 2, r = size / 2 - 6;
    ctx.clearRect(0, 0, size, size);

    if (!restaurants.length) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = '#1c1c22';
      ctx.fill();
      ctx.fillStyle = '#4a4a60';
      ctx.font = '500 14px Plus Jakarta Sans, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Add restaurants', cx, cy - 8);
      ctx.fillText('to get started', cx, cy + 12);
      return;
    }

    if (restaurants.length === 1) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = getSliceColor(0);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.95)';
      ctx.font = '600 16px Plus Jakarta Sans, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(restaurants[0].emoji + ' ' + truncate(restaurants[0].name, 16), cx, cy);
      const hubR = 22;
      ctx.beginPath(); ctx.arc(cx, cy, hubR, 0, Math.PI * 2);
      ctx.fillStyle = '#0d0d0f'; ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 1.5; ctx.stroke();
      return;
    }

    const slice = (Math.PI * 2) / restaurants.length;

    restaurants.forEach((rest, i) => {
      const start = currentAngle + slice * i - Math.PI / 2;
      const end = start + slice;
      const color = getSliceColor(i);

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, start, end);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = '#0d0d0f';
      ctx.lineWidth = 2;
      ctx.stroke();

      const labelR = r * 0.62;
      const midAngle = start + slice / 2;
      const lx = cx + Math.cos(midAngle) * labelR;
      const ly = cy + Math.sin(midAngle) * labelR;
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(midAngle + Math.PI / 2);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const fontSize = restaurants.length > 8 ? 10 : 12;
      ctx.font = `600 ${fontSize}px Plus Jakarta Sans, sans-serif`;
      ctx.fillStyle = 'rgba(0,0,0,0.55)';
      const label = truncate(rest.name, restaurants.length > 8 ? 8 : 12);
      ctx.fillText(label, 1, 1);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(label, 0, 0);
      if (restaurants.length <= 8) {
        ctx.font = `${fontSize + 2}px serif`;
        ctx.fillText(rest.emoji, 0, -(fontSize + 4));
      }
      ctx.restore();
    });

    const hubR = 24;
    ctx.beginPath(); ctx.arc(cx, cy, hubR, 0, Math.PI * 2);
    ctx.fillStyle = '#0d0d0f'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#7c6ef5'; ctx.fill();
  }, [restaurants, currentAngle, size]);

  useEffect(() => { draw(); }, [draw]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: size, height: size, display: 'block' }}
      aria-label={`Spinning wheel with ${restaurants.length} restaurants`}
    />
  );
}
