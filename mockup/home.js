{
  const stage = document.querySelector('header'), canvas = stage.querySelector('canvas'), work = document.querySelector('main')
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, .1, 300), dir = new THREE.Vector3(30, 25, 30), v = new THREE.Vector3(), at = new THREE.Vector3(), want = new THREE.Vector3()
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap
  const ground = [new THREE.Color('#ffc93c'), new THREE.Color('#a5d3ee')], tint = ground[0].clone()
  let isle = 0, yaw = 0, W = 0, H = 0, first = true

  // the chosen island also comes first in the text below
  const buttons = document.querySelectorAll('.sw button')
  buttons.forEach((b, i) => { b.onclick = () => { isle = i; yaw = 0; work.classList.toggle('ind', i === 1); buttons.forEach((o, k) => o.setAttribute('aria-pressed', k === i)) } })
  const open = id => document.getElementById('p-' + id).scrollIntoView()
  const tags = Object.values(World.models).map(g => { const b = document.createElement('button'); b.className = 'tag'; b.textContent = g.userData.name; b.onclick = () => open(g.userData.id); stage.append(b); return { b, g } })

  // drag sideways turns the island, a click opens the project
  const ray = new THREE.Raycaster(), hit = e => { const q = canvas.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2((e.clientX - q.left) / q.width * 2 - 1, 1 - (e.clientY - q.top) / q.height * 2), camera); let o = ray.intersectObjects(Object.values(World.models).filter(g => g.userData.isle === isle), true)[0]?.object; while (o && !o.userData.id) o = o.parent; return o }
  let down = null; canvas.addEventListener('pointerdown', e => { down = { x: e.clientX, y: yaw, m: 0 } })
  canvas.addEventListener('pointermove', e => { if (down) { down.m = Math.max(down.m, Math.abs(e.clientX - down.x)); yaw = down.y + (e.clientX - down.x) * .006 } else canvas.classList.toggle('hit', !!hit(e)) })
  addEventListener('pointerup', e => { if (down && down.m < 6 && e.target === canvas) { const o = hit(e); if (o) open(o.userData.id) } down = null }); canvas.addEventListener('pointercancel', () => { down = null })

  const tick = ms => {
    requestAnimationFrame(tick)
    if (stage.getBoundingClientRect().bottom < 0) return // nothing to draw once it has scrolled away
    const w = stage.clientWidth, h = stage.clientHeight, phone = w <= 800, asp = w / h, group = World.isles[isle]
    if (w !== W || h !== H) { W = w; H = h; r.setSize(w, h, false) }
    want.set(group.position.x, 1.2, 0); phone ? want.y += .8 : want.add(v.set(-1.5, .6, 1.5))
    const f = first || still ? 1 : .075; if (at.distanceTo(want) > 45 && !still) at.x = want.x + Math.sign(at.x - want.x) * 24
    at.lerp(want, f); tint.lerp(ground[isle], f); first = false; stage.style.background = '#' + tint.getHexString()
    const size = Math.max(phone ? 12 : 11.8, 15.4 / asp)
    camera.left = -size * asp; camera.right = size * asp; camera.top = size; camera.bottom = -size; camera.position.copy(at).add(dir); camera.lookAt(at); camera.updateProjectionMatrix(); camera.updateMatrixWorld()
    group.rotation.y = yaw; World.sun.target.position.set(group.position.x, 0, 0); World.sun.position.set(group.position.x - 10, 24, 13)
    World.isles.forEach((g, i) => { g.visible = i === isle }); World.update(still ? 3 : ms / 1000); World.scene.updateMatrixWorld()
    for (const { b, g } of tags) { b.hidden = g.userData.isle !== isle; v.set(0, g.userData.top, 0).applyMatrix4(g.matrixWorld).project(camera); b.style.transform = `translate(-50%,-50%) translate(${(v.x + 1) / 2 * w}px,${(1 - v.y) / 2 * h}px)` }
    r.render(World.scene, camera)
  }
  requestAnimationFrame(tick)
}
