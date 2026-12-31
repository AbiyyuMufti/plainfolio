// Shared by the three sketches: renderer, drag, labels, loop.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches
function partGeometry(name) {
  const [scale, data] = window.PARTS[name]
  const raw = Uint8Array.from(atob(data), c => c.charCodeAt(0))
  const ints = new Int16Array(raw.buffer), pos = new Float32Array(ints.length)
  for (let i = 0; i < ints.length; i++) pos[i] = ints[i] / 32767 * scale
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  g.computeVertexNormals()
  return g
}
function stage(camera, onResize) {
  const canvas = document.querySelector('canvas')
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  const resize = () => { renderer.setSize(innerWidth, innerHeight, false); onResize(innerWidth, innerHeight); camera.updateProjectionMatrix() }
  addEventListener('resize', resize); resize()
  return renderer
}
function drag(canvas, move) {
  let last = null
  canvas.addEventListener('pointerdown', e => { last = [e.clientX, e.clientY]; canvas.setPointerCapture(e.pointerId) })
  canvas.addEventListener('pointermove', e => { if (last) { move(e.clientX - last[0], e.clientY - last[1]); last = [e.clientX, e.clientY] } })
  for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, () => { last = null })
}
function label(text, object, dy = 0, above = false) {
  const el = document.createElement('span'); el.className = 'l'; el.textContent = text; document.body.append(el)
  const v = new THREE.Vector3()
  return camera => { object.getWorldPosition(v); v.y += dy; v.project(camera); el.style.transform = `translate(-50%,${above ? '-100%' : '0'}) translate(${(v.x + 1) / 2 * innerWidth}px,${(1 - v.y) / 2 * innerHeight}px)` }
}
