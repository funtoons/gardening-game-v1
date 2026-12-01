// Emberleaf Garden — render-shop.js
// One job: the seed shop overlay. Twelve seeds in two columns with
// prices, growth days and season badges, plus fertiliser and the
// scarecrow. The rects it draws are the rects input.js clicks.

import { MODAL, MODAL_CLOSE } from './layout.js';
import { CROP_LIST } from './crops.js';
import { shopGoods } from './shop.js';
import { seasonOf } from './seasons.js';

const CARD_W = 372;
const CARD_H = 60;
const CARD_GAP = 8;
const GRID_X = MODAL.x + 16;
const GRID_Y = MODAL.y + 62;

export function shopRowRects() {
  const rows = [];
  CROP_LIST.forEach((c, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    rows.push({
      kind: 'seed', id: c.id, name: c.name,
      rect: { x: GRID_X + col * (CARD_W + 8), y: GRID_Y + row * (CARD_H + CARD_GAP), w: CARD_W, h: CARD_H },
    });
  });
  const goods = shopGoods();
  goods.forEach((g, i) => {
    rows.push({
      kind: 'good', id: g.id, name: g.name,
      rect: { x: GRID_X + i * (CARD_W + 8), y: GRID_Y + 6 * (CARD_H + CARD_GAP) + 8, w: CARD_W, h: 52 },
    });
  });
  return rows;
}

export function shopBuyRects(row) {
  const r = row.rect;
  if (row.kind === 'good') {
    return [{ qty: 1, rect: { x: r.x + r.w - 128, y: r.y + 9, w: 56, h: 34 } }];
  }
  return [
    { qty: 1, rect: { x: r.x + r.w - 128, y: r.y + 12, w: 56, h: 34 } },
    { qty: 5, rect: { x: r.x + r.w - 66, y: r.y + 12, w: 56, h: 34 } },
  ];
}

export function drawShop(ctx, state) {
  ctx.fillStyle = 'rgba(20, 30, 15, 0.55)';
  ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = '#fff8e6';
  ctx.beginPath();
  ctx.roundRect(MODAL.x, MODAL.y, MODAL.w, MODAL.h, 14);
  ctx.fill();
  ctx.strokeStyle = '#8a6d3b';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#3d5a2e';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText('🌱 SEED SHOP', MODAL.x + 16, MODAL.y + 38);
  ctx.fillStyle = '#7a7a7a';
  ctx.font = '15px sans-serif';
  ctx.fillText(`Coins: ${state.coins}  ·  ${seasonOf(state.day).name} in season (★ = 2×)`, MODAL.x + 216, MODAL.y + 36);

  const season = seasonOf(state.day).name;
  const rows = shopRowRects();
  for (const row of rows) {
    const r = row.rect;
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.roundRect(r.x, r.y, r.w, r.h, 8);
    ctx.fill();
    ctx.strokeStyle = '#d8cbb0';
    ctx.lineWidth = 1;
    ctx.stroke();
    if (row.kind === 'seed') {
      const c = CROP_LIST.find((x) => x.id === row.id);
      const inSeason = c.seasons.includes(season);
      ctx.fillStyle = c.color;
      ctx.beginPath();
      ctx.arc(r.x + 24, r.y + r.h / 2, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#2d2d2d';
      ctx.font = 'bold 15px sans-serif';
      ctx.fillText(`${inSeason ? '★ ' : ''}${c.name}`, r.x + 46, r.y + 24);
      ctx.fillStyle = '#7a7a7a';
      ctx.font = '12px sans-serif';
      const code = (s) => s.slice(0, 3);
      const seasonShort = c.seasons.length === 4 ? 'all' : c.seasons.map(code).join('/');
      ctx.fillText(`${c.growDays} days · sells ${c.sellPrice}c · ${seasonShort}`, r.x + 46, r.y + 43);
      ctx.fillStyle = '#2d2d2d';
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(`${c.seedPrice}c`, r.x + r.w - 136, r.y + 24);
      ctx.textAlign = 'left';
      for (const b of shopBuyRects(row)) {
        ctx.fillStyle = '#2e7d32';
        ctx.beginPath();
        ctx.roundRect(b.rect.x, b.rect.y, b.rect.w, b.rect.h, 6);
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 13px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`BUY ×${b.qty}`, b.rect.x + b.rect.w / 2, b.rect.y + 22);
        ctx.textAlign = 'left';
      }
    } else {
      const g = shopGoods().find((x) => x.id === row.id);
      ctx.fillStyle = '#2d2d2d';
      ctx.font = 'bold 15px sans-serif';
      ctx.fillText(g.name, r.x + 16, r.y + 22);
      ctx.fillStyle = '#7a7a7a';
      ctx.font = '12px sans-serif';
      ctx.fillText(g.blurb, r.x + 16, r.y + 40);
      ctx.fillStyle = '#2d2d2d';
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(`${g.price}c`, r.x + r.w - 136, r.y + 22);
      ctx.textAlign = 'left';
      const b = { qty: 1, rect: { x: r.x + r.w - 128, y: r.y + 9, w: 56, h: 34 } };
      ctx.fillStyle = '#2e7d32';
      ctx.beginPath();
      ctx.roundRect(b.rect.x, b.rect.y, b.rect.w, b.rect.h, 6);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('BUY', b.rect.x + b.rect.w / 2, b.rect.y + 22);
      ctx.textAlign = 'left';
    }
  }

  drawClose(ctx);
}

export function drawClose(ctx) {
  ctx.fillStyle = '#c93a2e';
  ctx.beginPath();
  ctx.roundRect(MODAL_CLOSE.x, MODAL_CLOSE.y, MODAL_CLOSE.w, MODAL_CLOSE.h, 6);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 16px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('✕', MODAL_CLOSE.x + MODAL_CLOSE.w / 2, MODAL_CLOSE.y + 22);
  ctx.textAlign = 'left';
}
