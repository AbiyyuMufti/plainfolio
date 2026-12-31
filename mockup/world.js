// Two miniature islands. Every model is built from simple shapes in code with three.js.
const World = (() => {
  const scene = new THREE.Scene(), T = THREE
  const M = (c, x = {}) => new T.MeshStandardMaterial({ color: c, roughness: .65, ...x })
  const W = M('#fffdf8'), G = M('#e6e1d6'), D = M('#b9b3a6'), K = M('#26241f'), R = M('#d5141f', { roughness: .25 }), B = M('#1b49c4', { roughness: .3 }), O = M('#f07a13'), Y = M('#f5b400'), WOOD = M('#a8693a'), STEEL = M('#aeb6bd', { roughness: .3, metalness: .4 }), SEA = M('#3f9fd0', { roughness: .15 }), GREEN = M('#2f9e5b')
  const glass = M('#d6f0fa', { transparent: true, opacity: .32, roughness: .05, depthWrite: false })
  const add = (p, g, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.castShadow = m !== glass; o.receiveShadow = m !== glass; p.add(o); return o }
  const box = (p, m, w, h, d, x, y, z, ...r) => add(p, new T.BoxGeometry(w, h, d), m, x, y, z, ...r)
  const cyl = (p, m, r, h, x, y, z, ...q) => add(p, new T.CylinderGeometry(r, r, h, 32), m, x, y, z, ...q)
  // box with soft edges
  const soft = (p, m, w, h, d, x, y, z, ...r) => {
    const e = Math.min(.09, w / 5, h / 5, d / 5), a = w / 2 - e, b = h / 2 - e, s = new T.Shape()
    s.moveTo(-a, -b); s.lineTo(a, -b); s.lineTo(a, b); s.lineTo(-a, b)
    const g = new T.ExtrudeGeometry(s, { depth: d - 2 * e, bevelSize: e, bevelThickness: e, bevelSegments: 3 }); g.translate(0, 0, -d / 2 + e)
    return add(p, g, m, x, y, z, ...r)
  }
  const screen = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const paint = v => { draw(x, v); t.needsUpdate = true }; paint(0); return { m: new T.MeshBasicMaterial({ map: t }), paint } }
  const moves = [], models = {}
  const model = (id, isle, name, x, z, size, lift, top) => { const g = new T.Group(); g.position.set(x, 0, z); g.userData = { id, size, lift, top, name, isle: isle.userData.i }; isle.add(g); models[id] = g; return g }
  const isle = (i, x) => { const g = new T.Group(); g.userData.i = i; g.position.x = x; scene.add(g); const s = new T.Shape(), a = 12, b = 9, r = 2.2; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b)
    add(g, new T.ExtrudeGeometry(s, { depth: .55, bevelSize: .12, bevelThickness: .12, bevelSegments: 4 }), W, 0, -.67, 0, -Math.PI / 2); add(g, new T.ExtrudeGeometry(s, { depth: .5, bevelEnabled: false }), D, 0, -1.25, 0, -Math.PI / 2); return g }
  const packets = []
  const cable = (g, pts) => { const c = new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, .1, z))); add(g, new T.TubeGeometry(c, 60, .07, 8), K); for (const o of [0, .5]) packets.push({ c, o, m: add(g, new T.SphereGeometry(.17, 16, 12), R) }) }
  const tree = (g, x, z, s = 1) => { cyl(g, WOOD, .08 * s, .5 * s, x, .25 * s, z); add(g, new T.IcosahedronGeometry(.55 * s, 1), GREEN, x, .95 * s, z) }

  // ---------- University ----------
  const U = isle(0, 0)
  { // hall and airship
    const g = model('air', U, 'Airship', -5, -3.6, 6.3, 1.9, 5.6)
    box(g, G, 10.6, .1, 8.2, 0, .12, 0); for (let i = -2; i <= 2; i++) { box(g, W, .08, .03, 8.2, i * 2.1, .18, 0); box(g, W, 10.6, .03, .08, 0, .18, i * 1.8) }
    soft(g, W, 10.6, 3.9, .25, 0, 2, -4.1); for (let i = 0; i < 6; i++) box(g, WOOD, .72, 3.2, .06, -4.75 + i * .78, 1.8, -3.95)
    for (let i = 0; i < 3; i++) { box(g, STEEL, 1.65, 2.9, .08, .9 + i * 1.75, 1.75, -3.95); box(g, M('#9fd0e2', { roughness: .1 }), 1.45, 2.7, .1, .9 + i * 1.75, 1.75, -3.93) }
    const ship = new T.Group(); g.add(ship); const pts = []
    for (let i = 0; i <= 48; i++) { const t = i / 48; pts.push(new T.Vector2(1.02 * Math.pow(Math.sin(Math.PI * Math.pow(t, .82)), .74) + .001, (.5 - t) * 8)) } pts.reverse()
    add(ship, new T.LatheGeometry(pts, 64), M('#d5141f', { roughness: .16, transparent: true, opacity: .94 }), 0, 0, 0, 0, 0, Math.PI / 2)
    for (const a of [0, 1, 2, 3]) { const f = new T.Group(); f.rotation.x = a * Math.PI / 2; ship.add(f); soft(f, W, .95, .95, .05, 3.35, .72, 0) }
    // the gondola is his original CAD part, enlarged
    const gm = new T.Mesh(partGeometry('gondola'), M('#c5121c', { side: T.DoubleSide })); gm.scale.setScalar(1.15); gm.position.set(-.3, -1.42, 0); gm.castShadow = true; ship.add(gm)
    box(ship, GREEN, .7, .05, .45, -.3, -1.5, 0); box(ship, M('#1d4e8f'), .5, .12, .2, -.3, -1.42, 0)
    for (const s of [-1, 1]) { box(ship, W, .08, .08, .55, -.3, -1.45, s * .62); cyl(ship, W, .2, .22, -.3, -1.45, s * .95); cyl(ship, K, .1, .3, -.3, -1.45, s * .95) }
    for (const [x, z] of [[-4, 2.9], [3.6, 3], [3.4, -2.6]]) { for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(g, new T.TorusGeometry(.2, .025, 8, 24), W, x + a * .24, .42, z + b * .24, Math.PI / 2); soft(g, K, .42, .12, .42, x, .4, z); for (const s of [-.1, .1]) cyl(g, W, .06, .4, x + s, .62, z) }
    moves.push(t => { ship.position.y = 3.5 + Math.sin(t * .8) * .14; ship.rotation.y = Math.sin(t * .35) * .14 - .08 })
  }
  { // swimming pixels
    const g = model('pix', U, 'Swimming Pixel', 6.6, -4.2, 4.5, .7, 2.9)
    const s = new T.Shape(); for (let i = 0; i <= 60; i++) { const a = i / 60 * 6.2832, r = 3.5 + Math.sin(a * 3 + 1) * .32; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r * 1.1, Math.sin(a) * r) } add(g, new T.ExtrudeGeometry(s, { depth: .1, bevelEnabled: false }), SEA, 0, .1, 0, -Math.PI / 2)
    ;[[-1.7, .3], [1.2, 1.4], [.9, -1.6]].forEach(([x, z], i) => {
      const b = new T.Group(); b.position.set(x, .95, z); b.rotation.y = i; g.add(b); add(b, new T.SphereGeometry(1, 40, 24), glass)
      for (const r of [0, Math.PI / 2]) { add(b, new T.TorusGeometry(1.01, .035, 8, 60), K, 0, 0, 0, 0, r); } for (const [p, q, w] of [[1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1], [0, 1, 0]]) add(b, new T.SphereGeometry(.1, 14, 10), K, p * 1.03, q * 1.03, w * 1.03)
      soft(b, O, .8, .22, .42, 0, -.5, 0); soft(b, R, .34, .26, .36, .16, -.28, 0); for (const u of [-.27, .27]) for (const v of [-.24, .24]) cyl(b, K, .13, .1, u, -.62, v, Math.PI / 2)
      const led = []; for (let a = 0; a < 4; a++) for (let c = 0; c < 4; c++) led.push(add(b, new T.BoxGeometry(.1, .1, .02), new T.MeshBasicMaterial(), -.2 + a * .13, .02 + c * .13, 0))
      moves.push(t => { b.position.y = .95 + Math.sin(t * 1.3 + i * 2) * .07; b.rotation.y = i + t * .3; led.forEach((l, k) => l.material.color.setHSL((t * .15 + i / 3 + k * .02) % 1, .95, .58)) })
    })
    tree(g, -4.4, -3.4, 1.1); tree(g, 4.4, 2.8, .9)
  }
  { // racing car as a simulator
    const g = model('car', U, 'Driving simulator', -6.6, 4.9, 4.3, .8, 3)
    for (const z of [-.8, .8]) box(g, STEEL, 5.4, .2, .2, 0, .32, z); for (const x of [-2.2, 0, 2.2]) box(g, STEEL, .2, .2, 1.8, x, .52, 0)
    for (const x of [-1.5, 1.4]) { cyl(g, B, .26, .7, x, .72, 0, 0, 0, Math.PI / 2); box(g, K, .25, .22, .22, x, 1, 0) }
    const n = new T.CylinderGeometry(.2, .52, 2.3, 4); n.rotateY(Math.PI / 4); add(g, n, B, -2.1, 1.25, 0, 0, 0, Math.PI / 2 + .05); soft(g, B, 2.2, .62, .86, .1, 1.35, 0); soft(g, B, 1.5, .5, .5, 1.7, 1.3, 0); for (const s of [-1, 1]) soft(g, B, 1.5, .4, .34, .35, 1.2, s * .68)
    soft(g, B, .55, .07, 2, -3.05, .98, 0); for (const s of [-1, 1]) soft(g, K, .6, .3, .06, -3.05, 1.05, s * 1); soft(g, B, .5, .07, 1.7, 2.7, 2.1, 0); for (const s of [-1, 1]) soft(g, K, .7, .9, .06, 2.6, 1.8, s * .85)
    soft(g, K, .8, .3, .52, .05, 1.62, 0); add(g, new T.TorusGeometry(.34, .045, 8, 24, Math.PI), K, .72, 1.65, 0, 0, Math.PI / 2); cyl(g, K, .2, .05, -.42, 1.75, 0, 0, 0, 1.1)
    for (const x of [-1.65, 1.75]) for (const z of [-1.15, 1.15]) { cyl(g, K, .55, .48, x, 1.12, z, Math.PI / 2); cyl(g, W, .32, .5, x, 1.12, z, Math.PI / 2); cyl(g, K, .07, .53, x, 1.12, z, Math.PI / 2); box(g, K, .06, .06, .7, x, 1.2, z * .55) }
    const e = screen(128, 64, x => { x.fillStyle = '#fff'; x.fillRect(0, 0, 128, 64); x.fillStyle = '#111'; x.font = '900 50px sans-serif'; x.fillText('E13', 12, 50) }); add(g, new T.PlaneGeometry(.75, .36), e.m, .3, 1.23, .86)
  }
  { // master's thesis: flight simulation
    const g = model('sim', U, 'Flight simulation', 4.7, 5, 3.6, 1, 3.7)
    soft(g, WOOD, 4.2, .14, 1.9, 0, 1.25, 0); for (const x of [-1.9, 1.9]) for (const z of [-.75, .75]) box(g, K, .1, 1.2, .1, x, .6, z)
    const s = screen(512, 288, (x, t) => { x.fillStyle = '#0d2340'; x.fillRect(0, 0, 512, 288); x.fillStyle = '#4c7a4e'; x.beginPath(); x.moveTo(0, 288); for (let i = 0; i <= 16; i++) x.lineTo(i * 32, 235 - 28 * Math.sin(i * .9) - 16 * Math.sin(i * 2.1)); x.lineTo(512, 288); x.fill(); const f = u => [40 + u * 430, 215 - Math.sin(u * Math.PI) * 170]; x.strokeStyle = '#ffd34d'; x.lineWidth = 6; x.beginPath(); const e = (t * .16) % 1.15; for (let u = 0; u <= Math.min(1, e); u += .02) { const [a, b] = f(u); u ? x.lineTo(a, b) : x.moveTo(a, b) } x.stroke(); const [a, b] = f(Math.min(1, e)); x.fillStyle = '#fff'; x.beginPath(); x.arc(a, b, 9, 0, 7); x.fill() })
    soft(g, K, 2.5, 1.5, .1, -.3, 2.4, -.35); add(g, new T.PlaneGeometry(2.36, 1.34), s.m, -.3, 2.4, -.29); box(g, K, .15, .4, .1, -.3, 1.5, -.4); soft(g, K, .8, .06, .5, -.3, 1.35, -.35); soft(g, W, 1.3, .06, .42, -.4, 1.36, .4); soft(g, W, .2, .07, .3, .6, 1.36, .4); soft(g, K, .5, 1, 1, 1.55, 1.85, -.2); cyl(g, R, .13, .3, -1.7, 1.48, .3)
    cyl(g, K, .5, .1, -.3, .12, 1.8); cyl(g, STEEL, .06, .6, -.3, .4, 1.8); soft(g, B, .9, .14, .85, -.3, .75, 1.8); soft(g, B, .9, .95, .12, -.3, 1.35, 2.2)
    let last = 0; moves.push(t => { if (t - last > .08 || t < last) { s.paint(t); last = t } })
  }
  cable(U, [[-1, .4], [.5, 1.8], [2, 3.2], [2.8, 4.6]]); cable(U, [[3, -3.6], [1.8, -2], [1.4, -.4], [.5, -.4]]); cable(U, [[-4, 5.4], [-2.4, 6.4], [.4, 5], [2.7, 5.2]])

  // ---------- Industry ----------
  const N = isle(1, 70)
  { // OEE: machines, their state, one board
    const g = model('oee', N, 'Machine performance', -5, -4.3, 5.6, 1.4, 4.7)
    soft(g, K, 10, .16, 1, 0, 1.05, 1); for (const x of [-4.5, -1.5, 1.5, 4.5]) box(g, STEEL, .16, 1, .8, x, .5, 1)
    const lamps = [], mach = []; for (const [i, x] of [-3.1, 0, 3.1].entries()) { const m = new T.Group(); m.position.set(x, 0, 1); g.add(m); mach.push(m); soft(m, W, 1.9, 2.5, .8, 0, 1.35, -.9); soft(m, W, 1.9, .7, 1.9, 0, 2.35, -.1); box(m, K, .75, .5, .04, -.35, 1.75, .87 - 1.36); box(m, glass, 1.8, .85, .05, 0, 1.6, .8); cyl(m, STEEL, .16, .5, .3, 1.85, 0); cyl(m, STEEL, .05, .7, .7, 3, -.4); const l = ['#2fbf60', '#f5b400', '#e0202c'].map((c, k) => cyl(m, M(c, { emissive: c, emissiveIntensity: 0 }), .13, .2, .7, 3.35 + k * .21, -.4)); lamps.push(l) }
    const jars = Array.from({ length: 12 }, () => { const b = new T.Group(); g.add(b); cyl(b, O, .17, .42, 0, 1.36, 1); cyl(b, W, .1, .14, 0, 1.64, 1); return b })
    const bd = screen(512, 256, (x, t) => { x.fillStyle = '#17233a'; x.fillRect(0, 0, 512, 256); for (let i = 0; i < 3; i++) { const stop = i === 1 && t % 12 > 8, v = stop ? .42 : .8 + .1 * Math.sin(t * .6 + i * 2); x.fillStyle = '#31425f'; x.fillRect(40, 45 + i * 66, 432, 36); x.fillStyle = stop ? '#ff5a4f' : '#4fd08a'; x.fillRect(40, 45 + i * 66, 432 * v, 36) } })
    soft(g, K, 3.9, 2, .12, 0, 3.6, -2.4); add(g, new T.PlaneGeometry(3.7, 1.85), bd.m, 0, 3.6, -2.33); for (const x of [-1.5, 1.5]) box(g, STEEL, .12, 2.7, .12, x, 1.35, -2.45)
    let run = 0, prev = 0, last = -1; moves.push(t => { const stop = t % 12 > 8; if (!stop) run += Math.min(.05, Math.max(0, t - prev)); prev = t; jars.forEach((j, i) => { j.position.x = (run * .9 + i * .8) % 9.6 - 4.8 }); lamps.forEach((l, i) => l.forEach((c, k) => { c.material.emissiveIntensity = k === (stop ? (i === 1 ? 2 : 1) : 0) ? 1.1 : 0 })); if (t - last > .1 || t < last) { bd.paint(t); last = t } })
  }
  { // stock forecast: shelves empty, a truck refills them
    const g = model('mrp', N, 'Stock forecast', -5.6, 4.4, 5.2, 1, 3.9)
    const shelf = [], cols = [B, O, Y, R]; for (const x of [-4.6, -1.7]) box(g, STEEL, .1, 3, 1, x, 1.6, -1.5); for (let r = 0; r < 3; r++) { box(g, STEEL, 3, .08, 1.05, -3.15, .5 + r * .95, -1.5); for (let c = 0; c < 4; c++) shelf.push(soft(g, cols[(r + c) % 4], .58, .52, .75, -4.2 + c * .7, .82 + r * .95, -1.5)) }
    soft(g, K, 8, .12, 1.9, .8, .25, 1.6); const cars = [0, 1, 2].map(i => { const c = new T.Group(); g.add(c); const m = [W, R, B][i]; soft(c, m, 1.9, .42, .95, 0, .75, 1.6); if (i) soft(c, m, 1, .4, .8, -.05, 1.12, 1.6); if (i) box(c, K, .9, .22, .83, -.05, 1.14, 1.6); for (const x of [-.6, .6]) for (const z of [1.15, 2.05]) cyl(c, K, .24, .18, x, .57, z, Math.PI / 2); return c })
    const tr = new T.Group(); tr.position.set(0, 0, -1.5); g.add(tr); soft(tr, W, 2.4, 1.5, 1.3, .7, 1.3, 0); soft(tr, B, .9, 1.15, 1.25, -1.05, 1.05, 0); box(tr, K, .1, .42, 1.05, -1.5, 1.3, 0); for (const x of [-1, .2, 1.4]) for (const z of [-.55, .55]) cyl(tr, K, .28, .2, x, .38, z, Math.PI / 2)
    moves.push(t => { const k = t % 14, left = k < 10 ? 12 - Math.floor(k) : Math.min(12, 3 + Math.floor((k - 10) * 3)); shelf.forEach((b, i) => { b.visible = i < left }); tr.position.x = k < 8 ? 3.9 : k < 9.5 ? 3.9 - (k - 8) * 1.7 : k < 13 ? 1.35 : 1.35 + (k - 13) * 2.55; cars.forEach((c, i) => { c.position.x = (t * .35 + i * 2.5) % 7.5 - 2.6; c.visible = true }) })
  }
  { // ship-to-shore crane
    const g = model('crane', N, 'Port cranes', 7.4, -3.4, 6, 2.6, 8)
    soft(g, SEA, 5.2, .1, 8.6, 1.6, .1, .3)
    const C = M('#e8542f'); for (const x of [-2.9, -1.2]) for (const z of [-1.3, 1.3]) box(g, C, .24, 5.2, .24, x, 2.7, z); for (const y of [1.6, 5.2]) for (const z of [-1.3, 1.3]) box(g, C, 1.9, .2, .2, -2.05, y, z); for (const x of [-2.9, -1.2]) { box(g, C, .2, .2, 2.8, x, 5.2, 0); box(g, C, .2, .2, 2.8, x, .35, 0) }
    for (const z of [-.45, .45]) box(g, C, 8, .22, .16, .3, 5.45, z); for (let i = 0; i < 8; i++) box(g, C, .08, .08, .9, -3.4 + i * 1.05, 5.45, 0); box(g, C, .2, 1.9, .2, -1.2, 6.4, 0); const st = (x1, y1, x2, y2) => { const l = Math.hypot(x2 - x1, y2 - y1); box(g, K, l, .05, .05, (x1 + x2) / 2, (y1 + y2) / 2, 0, 0, 0, Math.atan2(y2 - y1, x2 - x1)) }; st(-1.2, 7.3, 3.6, 5.5); st(-1.2, 7.3, -3.5, 5.5); soft(g, W, 1.3, .7, 1, -3, 5.95, 0)
    const hs = new T.Shape(); hs.moveTo(-1.1, -3.2); hs.lineTo(1.1, -3.2); hs.lineTo(1.1, 2.4); hs.quadraticCurveTo(.9, 3.4, 0, 3.9); hs.quadraticCurveTo(-.9, 3.4, -1.1, 2.4); add(g, new T.ExtrudeGeometry(hs, { depth: .9, bevelSize: .06, bevelThickness: .06 }), K, 2, .12, .3, -Math.PI / 2); soft(g, W, 1.7, 1.5, .8, 2, 1.8, 3); box(g, K, 1.5, .25, .84, 2, 2.1, 3)
    const cc = [B, O, W, GREEN, R]; for (let a = 0; a < 3; a++) for (let b = 0; b < 2; b++) for (let c = 0; c < (a === 1 ? 1 : 2); c++) soft(g, cc[(a * 2 + b + c) % 5], .9, .75, 1.55, 1.52 + b * .96, 1.45 + c * .78, 1.4 - a * 1.65); soft(g, B, .9, .75, 1.55, -2.05, .5, .4)
    const tl = new T.Group(); g.add(tl); soft(tl, K, .7, .25, 1, 0, 5.25, 0); const rope = box(tl, K, .04, 1, .04, 0, 4, 0), load = soft(tl, O, .9, .75, 1.55, 0, 0, 0)
    moves.push(t => { const k = (Math.sin(t * .45) + 1) / 2, y = 3.6 - 1.1 * Math.abs(Math.cos(t * .45)); tl.position.x = -2 + k * 4; load.position.y = y; rope.scale.y = 5.2 - y; rope.position.y = (5.2 + y) / 2 })
  }
  { // pilot line: wafer handling in a clean room
    const g = model('chip', N, 'Pilot line data', 5.6, 5.3, 3.9, 1, 3.6)
    soft(g, W, 5.4, .16, 3.5, 0, .2, 0); for (const [w, d, x, z] of [[5.3, .06, 0, -1.7], [.06, 3.4, -2.65, 0], [.06, 3.4, 2.65, 0]]) box(g, glass, w, 2.5, d, x, 1.5, z); for (const x of [-2.65, 2.65]) for (const z of [-1.7, 1.7]) box(g, STEEL, .1, 2.6, .1, x, 1.5, z); for (const z of [-1.7, 1.7]) box(g, STEEL, 5.4, .1, .1, 0, 2.8, z); for (const x of [-2.65, 2.65]) box(g, STEEL, .1, .1, 3.5, x, 2.8, 0)
    const wm = M('#9b8cf0', { metalness: .6, roughness: .15 }); soft(g, W, 1.3, 1.1, 1.3, -1.7, .8, -.6); cyl(g, K, .5, .08, -1.7, 1.4, -.6); cyl(g, wm, .44, .04, -1.7, 1.46, -.6); soft(g, W, 1.3, 1.7, 1.3, 1.7, 1.1, -.6); box(g, K, .8, .4, .04, 1.7, 1.5, .07); cyl(g, wm, .44, .04, 1.7, 1.98, -.6)
    cyl(g, STEEL, .32, .7, 0, .6, .5); const arm = new T.Group(); arm.position.set(0, 1.1, .5); g.add(arm); cyl(arm, W, .22, .3, 0, 0, 0); soft(arm, W, 1.3, .14, .3, .6, .12, 0); cyl(arm, STEEL, .13, .24, 1.2, .2, 0); cyl(arm, wm, .46, .04, 1.55, .36, 0)
    moves.push(t => { arm.rotation.y = Math.PI / 2 + Math.sin(t * .6) * 1.25 })
  }
  { // the platform all of them report to
    const g = new T.Group(); g.position.set(.6, 0, .6); N.add(g); for (let i = 0; i < 3; i++) { cyl(g, W, .95, .5, 0, .4 + i * .58, 0); cyl(g, R, .96, .07, 0, .68 + i * .58, 0) }
  }
  cable(N, [[-3.2, -1.9], [-2.4, .3], [-1, .1], [.1, .6]]); cable(N, [[-2.6, 3], [-1.6, 1.6], [-.8, 1.6], [.2, .9]]); cable(N, [[4.3, -2.4], [3, -2], [2, .6], [1, .6]]); cable(N, [[3.4, 3.8], [2.6, 2.4], [1.6, 2.4], [.9, 1]]); tree(N, -10.6, .6); tree(N, -9.4, 1, .8); tree(U, -10.9, 1.4, .9); tree(U, 10.4, 7, 1.1); tree(U, 9.4, 7.5, .8)

  scene.add(new T.HemisphereLight('#ffffff', '#cbbf9f', 1.35)); const sun = new T.DirectionalLight('#fff6e6', 2.3); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -19, right: 19, top: 19, bottom: -19, near: 1, far: 80 }); sun.shadow.bias = -.0005; sun.shadow.normalBias = .035; scene.add(sun, sun.target)
  return { scene, models, isles: [U, N], sun, update(t) { for (const m of moves) m(t); for (const p of packets) p.c.getPointAt((t * .2 + p.o) % 1, p.m.position) } }
})()
