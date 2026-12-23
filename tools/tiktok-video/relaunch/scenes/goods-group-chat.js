// The types of goods in one group chat, as a full-screen phone chat. Look: a plain light chat app of our own, big bubbles.
(() => { const { E, g, big, site, rect, round } = K;
const M = [ // [time, who, colour, text, side]
  [-1, 'Normal good', '#e8792b', 'PAYDAY!! who’s buying me', 0], [.9, 'Inferior good', '#7a8794', 'great. ghosted again', 0], [2.1, 'Veblen good', '#d6359b', 'doubled my price. they want me MORE', 0],
  [3.6, 'Giffen good', '#b98a00', 'doubled mine. now they can’t afford anything else', 0], [5.6, 'Public good', '#1f7ae0', 'can someone pay for me pls', 0], [6.8, '', '', 'Seen by everyone', 2], [7.6, 'Free rider', '#1c9a4b', 'love your work btw', 1]];
const DUR = 9.6, TOP = 545, F = 88, LH = 96, WMAX = 740, X0 = 90;
const wrap = s => { K.setFont('mid', F, 600); const o = []; let l = ''; for (const w of s.split(' ')) { const t = l ? l + ' ' + w : w; if (l && g.measureText(t).width > WMAX) { o.push(l); l = w; } else l = t; } o.push(l); return o; };
const H = m => m[4] === 2 ? 92 : wrap(m[3]).length * LH + 128;
window.SCENE = { dur: DUR, cover: 5.2, music: { bpm: 100, prog: [48, 45, 41, 43], per: 16, chord: [0, 4, 7, 11], seed: 9, kick: 'x.......x.x.....', snare: '....x.......x...', hat: '..x...x...x...x.', arp: [0, null, 2, null, 1, null, 3, null], bass: 'x.....x.x.......', lead: .11, ring: .2, vol: .75 },
  cues: M.slice(1).map(m => [m[0], m[4] === 2 ? 'low' : 'msg', 1.3]),
  draw(t) {
    K.bg('#e9edf2'); const R = K.rng(3); for (let i = 0; i < 60; i++) { const x = R() * 1080, y = (R() * 2100 - t * 12) % 2100; rect(x, y, 14, 14, '#dde3ea'); } // faint pixels drifting behind
    // the thread sits on the bottom of the safe area and is pushed up by each new message
    const LINE = 1360, live = M.filter(m => t >= m[0]); let total = 0; live.forEach((m, i) => { const p = i ? E.out(E.seg(t, m[0], m[0] + .2)) : 1; total += (H(m) + 22) * p; });
    let y = TOP + 28 - Math.max(0, total - (LINE - TOP - 28));
    live.forEach((m, i) => { const h = H(m), p = i ? E.out(E.seg(t, m[0], m[0] + .2)) : 1, s = E.lerp(.85, 1, p);
      if (y + h > TOP - 60) { g.save(); g.globalAlpha = E.clamp(p * 1.4) * E.clamp((y + h - TOP + 60) / 80);
        if (m[4] === 2) big(m[3], { y: y + 40, h: 60, max: 56, f: 'mid', col: '#5a6570', safe: false }); else { const L = wrap(m[3]); K.setFont('mid', F, 600); const bw = Math.max(...L.map(l => g.measureText(l).width), 380) + 76, bx = m[4] ? 920 - bw : X0; g.translate(bx, y + h); g.scale(s, s); g.translate(-bx, -(y + h));
          round(bx, y, bw, h, 40, m[4] ? '#d3f5c4' : '#ffffff'); rect(bx, y + 40, 12, h - 80, m[2]); g.textAlign = 'left'; g.textBaseline = 'alphabetic'; K.setFont('mid', 52, 800); g.fillStyle = m[2]; g.fillText(m[1], bx + 38, y + 70); K.setFont('mid', F, 600); g.fillStyle = '#10151b'; L.forEach((l, k) => g.fillText(l, bx + 38, y + 92 + 68 + k * LH)); if (p > .99) K.keep(m[1], bx, Math.max(TOP, y), bw, h - Math.max(0, TOP - y)); }
        g.restore(); } y += (h + 22) * p; });
    // someone is typing
    const nx = M.find(m => m[0] > t && m[4] !== 2); if (nx && nx[0] - t < .95 && y < 1300) { round(X0, y, 200, 92, 40, '#fff'); for (let k = 0; k < 3; k++) { g.fillStyle = Math.floor(t * 6) % 3 === k ? '#5b6672' : '#b9c2cc'; g.beginPath(); g.arc(X0 + 55 + k * 45, y + 46, 13, 0, 7); g.fill(); } }
    // chat header
    rect(0, 0, 1080, TOP, '#1d2733'); big('If goods had a group chat', { y: 415, h: 215, max: 118, col: '#fff' });
    // message box and keyboard, under TikTok's own buttons
    rect(0, 1470, 1080, 450, '#c9d0d8'); round(40, 1490, 1000, 96, 48, '#fff'); if (Math.floor(t * 2.5) % 2 === 0) rect(86, 1512, 6, 52, '#1f7ae0'); for (let r = 0; r < 3; r++) for (let c = 0; c < 10 - r; c++) round(22 + r * 52 + c * 104.5, 1612 + r * 104, 92, 90, 12, Math.floor(t * 9 + r * 7 + c * 3) % 23 === 0 && nx ? '#9aa5b1' : '#fff');
    site(t, { box: '#1d2733', big: 8.5, large: 62 });
  } };
})();
