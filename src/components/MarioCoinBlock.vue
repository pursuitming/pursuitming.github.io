<script setup>
import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue'

const CHAR_W = 30, CHAR_H = 39, GRAVITY = 2600, JUMP_V = 640

const coins = ref(0)
const hits = ref(0)
const playing = ref(false)
const pfEl = ref(null)
const blockEl = ref(null)
const charEl = ref(null)
const spriteEl = ref(null)

let pfW = 0, blockCenter = 0, blockBottom = 70
let charX = 0, targetX = 0, y = 0, vy = 0
let grounded = true, hitThisJump = false, dirSign = 1, inited = false
let raf = 0, last = 0, offTimer = null, resizeObs = null

function buildBlock() {
  const S = 4
  let s = ''
  const r = (x, yy, w, h, c) => { s += `<rect x="${x * S}" y="${yy * S}" width="${w * S}" height="${h * S}" fill="${c}"/>` }
  r(0, 0, 12, 12, '#5A3410'); r(1, 1, 10, 10, '#F2A93B'); r(1, 1, 10, 2, '#FFD15C')
  r(1, 1, 2, 10, '#FFC94F'); r(9, 3, 2, 8, '#D98A26'); r(3, 10, 8, 1, '#C87A22')
  r(2, 2, 1, 1, '#FFF0B8'); r(9, 9, 1, 1, '#A9641A'); r(2, 9, 1, 1, '#A9641A'); r(9, 2, 1, 1, '#FFF0B8')
  const q = [
    '...####...', '..##..##..', '..##..##..', '......##..', '.....##...',
    '....##....', '....##....', '..........', '....##....', '....##....'
  ]
  q.forEach((row, yy) => [...row].forEach((c, x) => { if (c === '#') r(x + 2, yy + 2, 1, 1, '#8A4F16') }))
  q.forEach((row, yy) => [...row].forEach((c, x) => { if (c === '#') r(x + 1, yy + 1, 1, 1, '#FFF6DC') }))
  return `<svg viewBox="0 0 48 48" width="48" height="48" shape-rendering="crispEdges" aria-hidden="true">${s}</svg>`
}

function buildCoin() {
  const S = 4
  let s = ''
  const pal = { o: '#8A5A12', y: '#FFD15C', l: '#FFF0A8', d: '#E8A62B' }
  const map = [
    '...oooo...', '..oyyyyo..', '.oylyyyyo.', 'oylyyyyydo', 'oylyyyyydo',
    'oylyyyyydo', 'oylyyyyydo', '.oyyyyydo.', '..oyyyyo..', '...oooo...'
  ]
  map.forEach((row, yy) => [...row].forEach((c, x) => {
    if (pal[c]) s += `<rect x="${x * S}" y="${yy * S}" width="${S}" height="${S}" fill="${pal[c]}"/>`
  }))
  return `<svg viewBox="0 0 40 40" width="34" height="34" shape-rendering="crispEdges" aria-hidden="true">${s}</svg>`
}

function buildChar() {
  const S = 3
  let s = ''
  const pal = { r: '#D94A3D', R: '#F26B5B', s: '#F5C99A', k: '#3A2A24', b: '#3A6EA5', B: '#5C93CC', m: '#6B4423' }
  const map = [
    '...rrrr...', '..rRrrrr..', '..rrrrrr..', '..ssssss..', '..skssks..',
    '..ssssss..', '..rrrrrr..', '.rrbbbbrr.', 'srrbBBbrrs', '..bbbbbb..',
    '..bb..bb..', '..bb..bb..', '.mmm..mmm.'
  ]
  map.forEach((row, yy) => [...row].forEach((c, x) => {
    if (pal[c]) s += `<rect x="${x * S}" y="${yy * S}" width="${S}" height="${S}" fill="${pal[c]}"/>`
  }))
  return `<svg viewBox="0 0 30 39" width="30" height="39" shape-rendering="crispEdges" aria-hidden="true">${s}</svg>`
}

const blockSvg = buildBlock()
const coinSvg = buildCoin()
const charSvg = buildChar()

function clampX(v) {
  return Math.max(CHAR_W / 2, Math.min(Math.max(pfW - CHAR_W / 2, CHAR_W / 2), v))
}

function measure() {
  if (!pfEl.value) return
  const pf = pfEl.value.getBoundingClientRect()
  pfW = pf.width
  const blk = blockEl.value && blockEl.value.getBoundingClientRect()
  if (blk && blk.width) {
    blockCenter = blk.left - pf.left + blk.width / 2
    blockBottom = pf.bottom - blk.bottom
  }
  if (!inited && pfW > 0) {
    inited = true
    charX = targetX = clampX(pfW * 0.3)
  }
  charX = clampX(charX)
  targetX = clampX(targetX)
}

function onBlockHit() {
  coins.value++
  hits.value++
  playing.value = true
  clearTimeout(offTimer)
  offTimer = setTimeout(() => { playing.value = false }, 950)
}

function jump() {
  if (!grounded) return
  grounded = false
  hitThisJump = false
  vy = JUMP_V
}

function onMove(e) {
  if (e.pointerType === 'touch' || !pfEl.value) return
  const pf = pfEl.value.getBoundingClientRect()
  targetX = clampX(e.clientX - pf.left)
}

function onDown(e) {
  if (e.pointerType !== 'touch' || !pfEl.value) return
  const pf = pfEl.value.getBoundingClientRect()
  targetX = clampX(e.clientX - pf.left)
}

function onKey(e) {
  if (e.key === 'ArrowLeft') { e.preventDefault(); targetX = clampX(targetX - 40) }
  else if (e.key === 'ArrowRight') { e.preventDefault(); targetX = clampX(targetX + 40) }
  else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); jump() }
}

function frame(t) {
  if (!last) last = t
  const dt = Math.min(0.033, (t - last) / 1000)
  last = t

  const diff = targetX - charX
  charX += diff * Math.min(1, dt * 16)
  if (Math.abs(targetX - charX) < 0.2) charX = targetX
  if (diff > 0.6) dirSign = 1
  else if (diff < -0.6) dirSign = -1
  if (spriteEl.value) spriteEl.value.classList.toggle('flip', dirSign < 0)

  if (!grounded) {
    vy -= GRAVITY * dt
    y += vy * dt
    const charTop = y + CHAR_H
    if (vy > 0 && !hitThisJump && charTop >= blockBottom && Math.abs(charX - blockCenter) <= 44) {
      hitThisJump = true
      y = Math.max(0, blockBottom - CHAR_H)
      vy = -140
      onBlockHit()
    }
    if (y <= 0) { y = 0; vy = 0; grounded = true }
  }

  if (charEl.value) charEl.value.style.transform = `translate3d(${charX}px, ${-y}px, 0)`
  raf = requestAnimationFrame(frame)
}

onMounted(async () => {
  await nextTick()
  measure()
  window.addEventListener('resize', measure)
  if (window.ResizeObserver && pfEl.value) {
    resizeObs = new ResizeObserver(measure)
    resizeObs.observe(pfEl.value)
  }
  raf = requestAnimationFrame(frame)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  clearTimeout(offTimer)
  window.removeEventListener('resize', measure)
  if (resizeObs) resizeObs.disconnect()
})
</script>

<template>
  <div
    class="card mario-stage"
    role="button"
    tabindex="0"
    aria-label="移动鼠标控制小人，点击跳跃顶砖块"
    @pointermove="onMove"
    @pointerdown="onDown"
    @click="jump"
    @keydown="onKey"
  >
    <div class="mario-hud">
      <span class="mario-hud-item">
        <span class="hud-coin" v-html="coinSvg"></span>
        <span>× {{ String(coins).padStart(2, '0') }}</span>
      </span>
      <span class="mario-hint">MOVE &amp; CLICK TO JUMP!</span>
    </div>

    <div ref="pfEl" class="mario-playfield">
      <div class="mario-block-wrap">
        <span v-if="playing" :key="'s' + hits" class="mario-score">+200</span>
        <span v-if="playing" :key="'c' + hits" class="mario-coin" v-html="coinSvg"></span>
        <span ref="blockEl" :key="'b' + hits" class="mario-block" :class="{ bump: playing }" v-html="blockSvg"></span>
      </div>
      <div ref="charEl" class="mario-char">
        <div ref="spriteEl" class="mario-char-sprite" v-html="charSvg"></div>
      </div>
    </div>
    <div class="mario-ground"></div>
  </div>
</template>
