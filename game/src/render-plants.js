// Emberleaf Garden — render-plants.js
// One job: draw one plant. Every crop is recognisable at every stage:
// seed dots, sprout, stem with leaves, buds, then the ripe fruit in the
// crop's own shape and colour. Wilted plants droop grey; aphids crawl.

export function drawPlant(ctx, crop, stage, cx, baseY, size, wilted, pest, t) {
  ctx.save();
  ctx.translate(cx, baseY);
  const s = size / 70;
  ctx.scale(s, s);
  const grey = wilted ? '#8a8a7a' : null;
  const leaf = grey || crop.color;
  const fruit = grey || crop.fruit;
  const stem = grey || '#4d8a3a';

  if (stage <= 0) {
    // Seeds: three dots in the soil.
    ctx.fillStyle = grey || '#6b4a2f';
    ctx.beginPath(); ctx.arc(-12, -2, 3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(0, 2, 3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(12, -2, 3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    return;
  }

  // Stem.
  const h = stage === 1 ? 14 : stage === 2 ? 26 : stage === 3 ? 36 : 42;
  const lean = wilted ? 10 : Math.sin(t / 900 + cx) * 1.5;
  ctx.strokeStyle = stem;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(lean * 0.4, -h * 0.6, lean, -h);
  ctx.stroke();

  // Leaves.
  ctx.fillStyle = leaf;
  const leafCount = stage === 1 ? 2 : stage === 2 ? 3 : 4;
  for (let i = 0; i < leafCount; i++) {
    const ly = -8 - i * 9;
    const dir = i % 2 === 0 ? -1 : 1;
    ctx.beginPath();
    ctx.ellipse(dir * 10, ly, 11, 5, dir * 0.5, 0, Math.PI * 2);
    ctx.fill();
  }

  if (stage >= 3) drawFruit(ctx, crop, lean, -h - 6, fruit, stage, t);
  if (stage >= 4) {
    // Ripe glow ring.
    ctx.strokeStyle = 'rgba(255, 217, 77, 0.9)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(lean, -h - 6, 20 + Math.sin(t / 300) * 1.5, 0, Math.PI * 2);
    ctx.stroke();
  }
  if (pest) {
    ctx.fillStyle = '#2d2d2d';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(-14 + i * 10 + Math.sin(t / 400 + i) * 2, -30 - i * 4, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawFruit(ctx, crop, x, y, fruit, stage, t) {
  ctx.fillStyle = fruit;
  ctx.strokeStyle = 'rgba(0,0,0,0.15)';
  ctx.lineWidth = 1;
  const big = stage >= 4 ? 1.25 : 1;
  if (crop.shape === 'flower') {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx.beginPath();
      ctx.ellipse(x + Math.cos(a) * 9 * big, y + Math.sin(a) * 9 * big, 7 * big, 4.5 * big, a, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#ff9a3d';
    ctx.beginPath(); ctx.arc(x, y, 5 * big, 0, Math.PI * 2); ctx.fill();
  } else if (crop.shape === 'berry') {
    for (let i = 0; i < 5; i++) {
      const bx = x - 12 + (i % 3) * 11;
      const by = y - 4 + Math.floor(i / 3) * 10;
      ctx.beginPath(); ctx.arc(bx, by, 5.5 * big, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
  } else if (crop.shape === 'tall') {
    ctx.fillStyle = '#ffe066';
    ctx.beginPath();
    ctx.ellipse(x, y + 8, 7 * big, 16 * big, 0.1, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#7fb069';
    ctx.lineWidth = 2;
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath(); ctx.moveTo(x + i * 4, y - 6); ctx.lineTo(x + i * 9, y - 16); ctx.stroke();
    }
  } else if (crop.shape === 'leaf') {
    ctx.fillStyle = fruit;
    ctx.beginPath(); ctx.ellipse(x, y, 13 * big, 10 * big, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x, y - 8, 9 * big, 7 * big, 0, 0, Math.PI * 2); ctx.fill();
  } else if (crop.shape === 'root') {
    ctx.fillStyle = fruit;
    ctx.beginPath();
    ctx.moveTo(x - 8, y - 12);
    ctx.quadraticCurveTo(x + 10, y - 10, x + 6, y + 8);
    ctx.quadraticCurveTo(x, y + 18, x - 6, y + 6);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else {
    // round / pod
    ctx.beginPath(); ctx.arc(x, y, 10 * big, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (crop.shape === 'pod') {
      ctx.beginPath(); ctx.arc(x + 12, y + 4, 7 * big, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
  }
}
