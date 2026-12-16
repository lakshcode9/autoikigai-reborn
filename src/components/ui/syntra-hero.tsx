'use client'

/**
 * Isometric "pipeline stack" visual, adapted from the Syntra hero block.
 * Five ceramic plates stacked into one object; hover (or tap) splits them apart into the five
 * steps of the Autoikigai process. The nav and hero copy of the original block are dropped; this
 * renders as a regular homepage section (#how-it-works).
 */

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactNode, RefObject, SVGProps } from 'react'
import {
  AnimatePresence,
  LazyMotion,
  animate,
  domAnimation,
  m,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform
} from 'framer-motion'
import type { MotionValue } from 'framer-motion'
import { ArrowRight, Calendar, ChevronsDown, Clock, FileText, Search, Shield, ShieldCheck, Target } from 'lucide-react'
import { cn } from '@/lib/utils'

const BLOCK_CSS = `
.n3-root {
  --color-n3-page: var(--bg-primary);
  --color-n3-ink: var(--text-primary);
  --color-n3-grey: var(--text-muted);
  --color-n3-line: var(--border-default);
  --color-n3-accent: var(--accent-color);
}

.n3-h2 {
  font-size: clamp(2rem, 1rem + 2.6vw, 3.4rem);
  line-height: 1.08;
  letter-spacing: -0.035em;
}

.n3-bg {
  background:
    radial-gradient(ellipse 60% 70% at 74% 52%, rgb(255 255 255 / 0.95) 0%, rgb(255 255 255 / 0) 70%),
    radial-gradient(ellipse 40% 45% at 78% 58%, rgb(47 79 208 / 0.06) 0%, rgb(47 79 208 / 0) 70%),
    radial-gradient(ellipse 50% 40% at 100% 0%, rgb(235 235 235 / 0.7) 0%, rgb(235 235 235 / 0) 70%),
    var(--color-n3-page);
}

.n3-halo {
  border-radius: 9999px;
  background: radial-gradient(closest-side, rgb(255 255 255 / 0.9), rgb(255 255 255 / 0));
}

.n3-floor,
.n3-floor-lit {
  --n3-floor-area: radial-gradient(ellipse 75% 80% at 72% 70%, #000 20%, transparent 100%);
  --n3-floor-edges:
    linear-gradient(to left, transparent 0%, #000 22%), linear-gradient(to top, transparent 0%, #000 28%);
  -webkit-mask-image: var(--n3-floor-area), var(--n3-floor-edges);
  mask-image: var(--n3-floor-area), var(--n3-floor-edges);
  -webkit-mask-composite: source-in;
  mask-composite: intersect;
}

.n3-floor { opacity: 0.35; }

.n3-floor-spot {
  position: absolute;
  top: 0;
  left: 0;
  opacity: 0;
  transition: opacity 400ms ease;
  will-change: transform, opacity;
  -webkit-mask-image: radial-gradient(closest-side, #000 0%, transparent 100%);
  mask-image: radial-gradient(closest-side, #000 0%, transparent 100%);
}

.n3-floor-lit {
  position: absolute;
  top: 0;
  left: 0;
  will-change: transform;
}

[data-spot='on'] > .n3-floor-spot { opacity: 0.7; }

@media (max-width: 1023px) {
  .n3-floor,
  .n3-floor-lit {
    --n3-floor-area: radial-gradient(ellipse 90% 60% at 50% 75%, #000 20%, transparent 100%);
  }
}

.n3-fade-edge {
  -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 14%);
  mask-image: linear-gradient(to right, transparent 0%, #000 14%);
}

@media (max-width: 1023px) {
  .n3-fade-edge {
    -webkit-mask-image: none;
    mask-image: none;
  }
}

.n3-flip { perspective: 600px; }

.n3-flip-box {
  --d: 0.75em;
  display: inline-grid;
  transform-style: preserve-3d;
  transform: translateZ(calc(var(--d) * -1)) rotateX(0deg);
  transition: transform 550ms cubic-bezier(0.22, 1, 0.36, 1);
}

.n3-flip-face {
  grid-area: 1 / 1;
  display: inline-flex;
  height: 1.5em;
  align-items: center;
  justify-content: center;
  line-height: 1.5em;
  backface-visibility: hidden;
  transform: translateZ(var(--d));
}

.n3-flip-back { transform: rotateX(-90deg) translateZ(var(--d)); }

.n3-flip:hover .n3-flip-box,
.n3-flip:focus-visible .n3-flip-box {
  transform: translateZ(calc(var(--d) * -1)) rotateX(90deg);
}

@media (prefers-reduced-motion: reduce) {
  .n3-flip-box { transition: none; }
  .n3-flip:hover .n3-flip-box,
  .n3-flip:focus-visible .n3-flip-box {
    transform: translateZ(calc(var(--d) * -1));
  }
}

.n3-dot { box-shadow: 0 0 0 4px rgb(47 79 208 / 0.14); }

@keyframes n3-float {
  from { transform: translateY(0); }
  to { transform: translateY(calc(var(--n3-float, 6) * -1px)); }
}

.n3-float {
  animation: n3-float var(--n3-float-seconds, 6.5s) ease-in-out infinite alternate;
  /* Own GPU layer: the blurred stack is rasterised once and slid, not re-blurred every frame */
  will-change: transform;
}

@keyframes n3-seam {
  from { opacity: 0.78; }
  to { opacity: 1; }
}

/* Pulse removed: animating opacity over blurred glows re-ran the blur every frame */
.n3-seam-pulse { opacity: 0.9; }

@media (prefers-reduced-motion: reduce) {
  .n3-float,
  .n3-seam-pulse { animation: none; }
}

/* Idle loops stop while the stack is open, off screen or the tab is hidden */
.n3-paused .n3-float,
.n3-paused .n3-seam-pulse { animation-play-state: paused; }

/* Touch devices: SVG blur is the main frame cost on phones, so drop the soft glows */
@media (pointer: coarse) {
  .n3-root [filter*='n3-blur'] { display: none; }
  .n3-root [filter*='n3-crystal-shadow'] { filter: none; }
}

.n3-stage-card {
  border: 1px solid rgb(23 23 23 / 0.06);
  border-radius: 1.3em;
  background: rgb(255 255 255 / 0.95);
  box-shadow:
    0 1px 2px rgb(40 48 70 / 0.04),
    0 14px 34px -18px rgb(50 62 100 / 0.3),
    inset 0 1px 0 rgb(255 255 255 / 0.9);
  transition:
    border-color 300ms ease,
    box-shadow 300ms ease;
}

.n3-stage-card-lit {
  border-color: rgb(47 79 208 / 0.35);
  box-shadow:
    0 1px 2px rgb(40 48 70 / 0.04),
    0 18px 38px -18px rgb(47 79 208 / 0.4),
    inset 0 1px 0 rgb(255 255 255 / 0.9);
}
`

// ───── Geometry ─────
const ISO_X = 0.866
const ISO_Y = 0.5
const CX = 500
const CY = 500
const RING_FLATTEN = 0.57
const RING_RX = [400, 530] as const

type SlabType = { half: number; radius: number; top: number; depth: number }

const BASE: SlabType = { half: 168, radius: 40, top: 475, depth: 34 }
const SEAM_GAP = 9
const MID: SlabType = { half: 151, radius: 36, top: BASE.top - SEAM_GAP - 28, depth: 28 }
const CAP: SlabType = { half: 101, radius: 28, top: MID.top - 14, depth: 14 }

type Point = [number, number]

const round = (n: number) => Math.round(n * 100) / 100

const project = (x: number, y: number, cx = CX, cy = CY): Point => [cx + (x - y) * ISO_X, cy + (x + y) * ISO_Y]

const footprint = (half: number, radius: number, steps = 14): Point[] => {
  const r = Math.min(radius, half)
  const c = half - r
  const corners: [number, number, number][] = [
    [c, c, 0],
    [-c, c, 90],
    [-c, -c, 180],
    [c, -c, 270]
  ]
  const pts: Point[] = []

  for (const [ox, oy, start] of corners) {
    for (let i = 0; i <= steps; i++) {
      const a = ((start + (90 * i) / steps) * Math.PI) / 180

      pts.push([ox + r * Math.cos(a), oy + r * Math.sin(a)])
    }
  }

  return pts
}

const toPath = (pts: Point[]) => `M${pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L')}Z`

const topPath = (slab: SlabType, inset = 0, cx = CX, dy = 0) => {
  const half = slab.half - inset
  const radius = Math.max(slab.radius - inset, 1)

  return toPath(footprint(half, radius).map(([x, y]) => project(x, y, cx, slab.top + dy)))
}

const hull = (points: Point[]): Point[] => {
  const pts = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1])
  const cross = (o: Point, a: Point, b: Point) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])

  const build = (list: Point[]) => {
    const out: Point[] = []

    for (const p of list) {
      while (out.length >= 2 && cross(out[out.length - 2], out[out.length - 1], p) <= 0) out.pop()
      out.push(p)
    }

    out.pop()

    return out
  }

  return [...build(pts), ...build([...pts].reverse())]
}

const bodyPath = (slab: SlabType, inset = 0) => {
  const half = slab.half - inset
  const radius = Math.max(slab.radius - inset, 1)
  const outline = footprint(half, radius)
  const upper = outline.map(([x, y]) => project(x, y, CX, slab.top))
  const lower = outline.map(([x, y]) => project(x, y, CX, slab.top + slab.depth))

  return toPath(hull([...upper, ...lower]))
}

const facePoint = (slab: SlabType, side: 'left' | 'right', u: number, v: number): Point => {
  const { half, top, depth } = slab

  if (side === 'left') {
    const [x, y] = project(-half + 2 * half * u, half, CX, top)

    return [x, y + depth * v]
  }

  const [x, y] = project(half, half - 2 * half * u, CX, top)

  return [x, y + depth * v]
}

const FACE_MATRIX = {
  left: `${ISO_X} ${ISO_Y} 0 1`,
  right: `${ISO_X} ${-ISO_Y} 0 1`,
  top: `${ISO_X} ${ISO_Y} ${-ISO_X} ${ISO_Y}`
}

const ringPoint = (rx: number, angleDeg: number): Point => {
  const a = (angleDeg * Math.PI) / 180

  return [round(CX + rx * Math.cos(a)), round(CY + rx * RING_FLATTEN * Math.sin(a))]
}

const ringPath = (rx: number) => {
  const ry = rx * RING_FLATTEN

  return `M${CX + rx} ${CY}A${rx} ${ry} 0 1 1 ${CX - rx} ${CY}A${rx} ${ry} 0 1 1 ${CX + rx} ${CY}Z`
}

// ───── Mark (four leaves) ─────
const LEAF = 'M11 0H19A3 3 0 0 1 22 3V11A11 11 0 0 1 11 22H3A3 3 0 0 1 0 19V11A11 11 0 0 1 11 0Z'
const TURNS = [0, 90, 180, 270]

const Leaves = ({ fill, stroke }: { fill: string; stroke?: string }) => (
  <>
    {TURNS.map(turn => (
      <path
        key={turn}
        d={LEAF}
        transform={`rotate(${turn}) translate(-25 -25)`}
        fill={fill}
        stroke={stroke}
        strokeWidth={stroke ? 0.6 : undefined}
      />
    ))}
  </>
)

// ───── Core parts ─────
const ACCENT = '#2F4FD0'

type FaceProps = { slab: SlabType; side: 'left' | 'right'; u: number; v: number }

const FaceMark = ({
  slab,
  side,
  u,
  v,
  w,
  h,
  fill,
  glow
}: FaceProps & { w: number; h: number; fill: string; glow?: boolean }) => {
  const [x, y] = facePoint(slab, side, u, v)

  return (
    <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) matrix(${FACE_MATRIX[side]} 0 0)`}>
      {glow && (
        <rect
          x={-w / 2 - 2}
          y={-h / 2 - 3}
          width={w + 4}
          height={h + 6}
          rx={h}
          fill={fill}
          filter='url(#n3-blur-sm)'
          opacity='0.75'
        />
      )}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={fill} />
    </g>
  )
}

const PanelLine = ({ slab, side, v, from = 0.14, to = 0.86 }: { slab: SlabType; side: 'left' | 'right'; v: number; from?: number; to?: number }) => {
  const [x1, y1] = facePoint(slab, side, from, v)
  const [x2, y2] = facePoint(slab, side, to, v)

  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke='#9EA3B0' strokeWidth='0.9' opacity='0.55' />
}

const Fastener = ({ slab, x, y }: { slab: SlabType; x: number; y: number }) => {
  const [px, py] = project(x, y, CX, slab.top)

  return (
    <g transform={`translate(${px.toFixed(2)} ${py.toFixed(2)}) matrix(${FACE_MATRIX.top} 0 0)`}>
      <circle r='6.5' fill='url(#n3-hole)' stroke='#C5C9D3' strokeWidth='1' />
    </g>
  )
}

const SlabBody = ({ slab }: { slab: SlabType }) => (
  <g>
    <path d={bodyPath(slab)} fill='url(#n3-side)' />
    <path d={bodyPath(slab)} fill='url(#n3-side-shade)' />
    <path d={bodyPath(slab)} fill='none' stroke='#C9CDD7' strokeWidth='1' opacity='0.85' />
  </g>
)

const SlabTop = ({ slab, groove }: { slab: SlabType; groove?: number }) => (
  <g>
    <path d={topPath(slab)} fill='url(#n3-bevel)' stroke='#D6D9E0' strokeWidth='1' />
    <path d={topPath(slab, 4.5)} fill='url(#n3-top)' stroke='#fff' strokeWidth='1' />
    {groove !== undefined && <path d={topPath(slab, groove)} fill='none' stroke='#D6D9E1' strokeWidth='1.2' />}
  </g>
)

const LOGO_SIDE = ['#0F1C55', '#132262', '#17286F', '#1B2E7C', '#1F3488', '#233A94']
const LOGO_SCALE = 1.42

const CoreLogo = ({ x, y }: { x: number; y: number }) => {
  const plane = (lift: number) => `translate(${x} ${y - lift}) matrix(${FACE_MATRIX.top} 0 0) scale(${LOGO_SCALE})`
  const top = LOGO_SIDE.length

  return (
    <g>
      <g transform={`${plane(0)} translate(2.4 2.4)`} opacity='0.22' filter='url(#n3-blur-sm)'>
        <Leaves fill='#5D6374' />
      </g>
      {LOGO_SIDE.map((fill, k) => (
        <g key={fill} transform={plane(k)}>
          <Leaves fill={fill} />
        </g>
      ))}
      <g transform={plane(top)}>
        <rect x='-27' y='-27' width='54' height='54' fill='url(#n3-logo-top)' clipPath='url(#n3-mark-clip)' />
        <Leaves fill='none' stroke='#D3DCFA' />
      </g>
    </g>
  )
}

const CoreDefs = () => (
  <defs>
    <linearGradient id='n3-side' x1='0' y1='0' x2='1' y2='0'>
      <stop offset='0' stopColor='#F3F4F7' />
      <stop offset='0.46' stopColor='#E8EAF0' />
      <stop offset='0.5' stopColor='#D6D9E2' />
      <stop offset='1' stopColor='#E1E4EB' />
    </linearGradient>
    <linearGradient id='n3-side-shade' x1='0' y1='0' x2='0' y2='1'>
      <stop offset='0.45' stopColor='#666C7C' stopOpacity='0' />
      <stop offset='1' stopColor='#666C7C' stopOpacity='0.16' />
    </linearGradient>
    <linearGradient id='n3-bevel' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0' stopColor='#FFFFFF' />
      <stop offset='1' stopColor='#E3E6ED' />
    </linearGradient>
    <linearGradient id='n3-top' x1='0.1' y1='0' x2='0.9' y2='1'>
      <stop offset='0' stopColor='#FFFFFF' />
      <stop offset='1' stopColor='#EFF1F5' />
    </linearGradient>
    <linearGradient id='n3-inlay' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0' stopColor='#ECEEF3' />
      <stop offset='1' stopColor='#FFFFFF' />
    </linearGradient>
    <linearGradient id='n3-seam' x1='0' y1='0' x2='1' y2='0'>
      <stop offset='0' stopColor='#B9C7F5' />
      <stop offset='0.5' stopColor={ACCENT} />
      <stop offset='1' stopColor='#7D95EA' />
    </linearGradient>
    <linearGradient id='n3-slot' x1='0' y1='0' x2='0' y2='1'>
      <stop offset='0' stopColor='#525866' />
      <stop offset='1' stopColor='#878C99' />
    </linearGradient>
    <linearGradient id='n3-logo-top' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0' stopColor='#8FA4EE' />
      <stop offset='0.55' stopColor='#4563DC' />
      <stop offset='1' stopColor='#2440B8' />
    </linearGradient>
    <clipPath id='n3-mark-clip'>
      <Leaves fill='#000' />
    </clipPath>
    <radialGradient id='n3-hole' cx='0.5' cy='0.4' r='0.7'>
      <stop offset='0' stopColor='#D5D8E0' />
      <stop offset='1' stopColor='#F3F4F7' />
    </radialGradient>
    <filter id='n3-blur-sm' x='-40%' y='-40%' width='180%' height='180%'>
      <feGaussianBlur stdDeviation='3.5' />
    </filter>
    <filter id='n3-blur-glow' x='-40%' y='-40%' width='180%' height='180%'>
      <feGaussianBlur stdDeviation='9' />
    </filter>
    <filter id='n3-blur-spill' x='-40%' y='-40%' width='180%' height='180%'>
      <feGaussianBlur stdDeviation='18' />
    </filter>
  </defs>
)

const SEAM: SlabType = { half: MID.half - 2, radius: MID.radius - 2, top: MID.top + MID.depth - 1, depth: SEAM_GAP + 1 }

const BaseMarks = () => (
  <>
    <FaceMark slab={BASE} side='right' u={0.5} v={0.62} w={4.5} h={4.5} fill='url(#n3-slot)' />
    <FaceMark slab={BASE} side='right' u={0.58} v={0.62} w={4.5} h={4.5} fill='url(#n3-slot)' />
    <FaceMark slab={BASE} side='right' u={0.66} v={0.62} w={4.5} h={4.5} fill='url(#n3-slot)' />
    <FaceMark slab={BASE} side='left' u={0.32} v={0.62} w={4.5} h={4.5} fill='url(#n3-slot)' />
    <FaceMark slab={BASE} side='left' u={0.4} v={0.62} w={4.5} h={4.5} fill='url(#n3-slot)' />
  </>
)

const MidDetails = () => (
  <>
    <PanelLine slab={MID} side='left' v={0.78} />
    <PanelLine slab={MID} side='right' v={0.78} />
    <FaceMark slab={MID} side='left' u={0.62} v={0.42} w={34} h={7.5} fill='url(#n3-slot)' />
    <FaceMark slab={MID} side='left' u={0.34} v={0.42} w={5} h={5} fill='url(#n3-slot)' />
    <FaceMark slab={MID} side='left' u={0.42} v={0.42} w={5} h={5} fill='url(#n3-slot)' />
    <FaceMark slab={MID} side='right' u={0.44} v={0.42} w={5} h={5} fill='url(#n3-slot)' />
    <FaceMark slab={MID} side='right' u={0.52} v={0.42} w={5} h={5} fill='url(#n3-slot)' />
    <FaceMark slab={MID} side='right' u={0.68} v={0.42} w={22} h={4.5} fill='url(#n3-slot)' />
    <g className='n3-seam-pulse'>
      <FaceMark slab={MID} side='left' u={0.2} v={0.42} w={7} h={2.6} fill={ACCENT} glow />
    </g>
    <Fastener slab={MID} x={0} y={-MID.half + 28} />
    <Fastener slab={MID} x={-MID.half + 28} y={0} />
    <Fastener slab={MID} x={MID.half - 28} y={0} />
    <Fastener slab={MID} x={0} y={MID.half - 28} />
  </>
)

const Inlay = ({ slab }: { slab: SlabType }) => (
  <>
    <path d={topPath(slab, 19)} fill='url(#n3-inlay)' stroke='#D9DCE4' strokeWidth='1.2' />
    <path d={topPath(slab, 20.5)} fill='none' stroke='#fff' strokeWidth='1' opacity='0.9' />
  </>
)

const CoreObject = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox='0 0 1000 1000' role='img' aria-label='The Autoikigai pipeline, stacked' {...props}>
    <CoreDefs />
    <SlabBody slab={BASE} />
    <SlabTop slab={BASE} groove={10} />
    <PanelLine slab={BASE} side='left' v={0.3} />
    <PanelLine slab={BASE} side='right' v={0.3} />
    <BaseMarks />
    <g className='n3-seam-pulse'>
      <path d={topPath(MID, 4, CX, BASE.top - MID.top)} fill={ACCENT} opacity='0.24' filter='url(#n3-blur-spill)' />
      <path d={bodyPath(SEAM)} fill={ACCENT} opacity='0.6' filter='url(#n3-blur-glow)' />
    </g>
    <path d={bodyPath(SEAM)} fill='url(#n3-seam)' />
    <SlabBody slab={MID} />
    <SlabTop slab={MID} groove={11} />
    <MidDetails />
    <SlabBody slab={CAP} />
    <SlabTop slab={CAP} />
    <Inlay slab={CAP} />
    <CoreLogo x={CX} y={CAP.top} />
  </svg>
)

const CoreShadow = (props: SVGProps<SVGSVGElement>) => {
  const floor = { ...BASE, top: BASE.top + BASE.depth + 30 }

  return (
    <svg viewBox='0 0 1000 1000' aria-hidden {...props}>
      <defs>
        <filter id='n3-blur-lg' x='-30%' y='-30%' width='160%' height='160%'>
          <feGaussianBlur stdDeviation='26' />
        </filter>
        <filter id='n3-blur-md' x='-30%' y='-30%' width='160%' height='160%'>
          <feGaussianBlur stdDeviation='9' />
        </filter>
      </defs>
      <path d={topPath(floor, -14)} fill='#7F8494' opacity='0.2' filter='url(#n3-blur-lg)' />
      <path d={topPath(floor, 6)} fill='#545A6A' opacity='0.22' filter='url(#n3-blur-md)' />
    </svg>
  )
}

const NODES: [number, number][] = [
  [118, 132],
  [318, 82],
  [690, 96],
  [884, 188],
  [936, 470],
  [70, 512],
  [150, 858],
  [850, 846]
]

const DepthBackdrop = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox='0 0 1000 1000' aria-hidden {...props}>
    <defs>
      <linearGradient id='n3-glass' x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0' stopColor='#fff' stopOpacity='0.7' />
        <stop offset='1' stopColor='#fff' stopOpacity='0.12' />
      </linearGradient>
    </defs>
    <g fill='url(#n3-glass)' stroke='#DFE2E9' strokeWidth='1' opacity='0.35'>
      <rect width='290' height='250' rx='22' transform='matrix(0.866 -0.5 0 1 232 300)' />
      <rect width='290' height='250' rx='22' transform='matrix(0.866 0.5 0 1 520 150)' />
    </g>
    <g fill='#fff' stroke='#C9CDD7' strokeWidth='1'>
      {NODES.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 4 : 3} opacity='0.85' />
      ))}
    </g>
  </svg>
)

// ───── Config ─────
const EASE = [0.22, 1, 0.36, 1] as const

const MOTION = {
  floatDistance: 10,
  floatSeconds: 6.5,
  tiltDegrees: 3.5,
  ringParallax: 12,
  backdropParallax: 5,
  orbitSeconds: [70, 95],
  orbitOpenOpacity: 0.15
}

const ARTBOARD = 1000

// The five plates, bottom to top, are the five steps from first audit to booked meeting.
const STAGES = [
  { title: 'Pipeline Audit', items: ['Offer review', 'Buyer analysis', 'Process gaps'], icon: Search, side: 'right' },
  { title: 'ICP & Offer', items: ['Target list', 'Buyer personas', 'Positioning'], icon: Target, side: 'left' },
  {
    title: 'Infrastructure',
    items: ['Sending domains', 'SPF / DKIM / DMARC', 'Inbox warmup'],
    icon: Shield,
    side: 'right',
    main: true
  },
  { title: 'Messaging', items: ['Cold email', 'LinkedIn', 'A/B testing'], icon: FileText, side: 'left' },
  { title: 'Launch & Booking', items: ['Reply handling', 'Qualification', 'Calendar bookings'], icon: Calendar, side: 'right' }
] as const

type Stage = (typeof STAGES)[number]

const isMain = (stage: Stage) => 'main' in stage && stage.main

const EXPLODE = {
  spring: { stiffness: 105, damping: 25, mass: 1 },
  gap: 94,
  aiLift: 12,
  topPlateY: 230,
  stagger: 0.05,
  scales: [0.63, 0.62, 0.7, 1.07, 1.06]
}

const STAGE_CARDS = {
  left: { edge: -2, width: 30 },
  right: { edge: 0, width: 29 },
  restInset: 10,
  outward: 2,
  beadSeconds: 1.6
}

// ───── Explode layout ─────
const PLATE_SLABS: SlabType[] = [
  { ...BASE, top: BASE.top + 17, depth: 17 },
  { ...BASE, top: BASE.top, depth: 17 },
  MID,
  { ...CAP, top: CAP.top + 7, depth: 7 },
  { ...CAP, top: CAP.top, depth: 7 }
]

const AI_PLATE = 2

const TARGET_TOPS = PLATE_SLABS.map(
  (_, i) => EXPLODE.topPlateY + (PLATE_SLABS.length - 1 - i) * EXPLODE.gap - (i === AI_PLATE ? EXPLODE.aiLift : 0)
)

const TRAVEL = PLATE_SLABS.map((slab, i) => TARGET_TOPS[i] - slab.top)

const clamp = (v: number) => Math.min(1, Math.max(0, v))

const plateProgress = (i: number, p: number) => {
  const delay = Math.abs(i - AI_PLATE) * EXPLODE.stagger

  return clamp((p - delay) / (1 - delay))
}

const plateY = (i: number, p: number) => TRAVEL[i] * plateProgress(i, p)
const plateScale = (i: number, p: number) => 1 + (EXPLODE.scales[i] - 1) * plateProgress(i, p)

const tipOffset = (i: number) => {
  const { half, radius } = PLATE_SLABS[i]

  return 0.866 * (2 * half - 0.586 * radius) * EXPLODE.scales[i]
}

const tipX = (i: number, side: 'left' | 'right') => CX + (side === 'right' ? 1 : -1) * tipOffset(i)
const cornerY = (i: number) => TARGET_TOPS[i] + PLATE_SLABS[i].depth / 2

// ───── Exploded core ─────
const SKIRT = [0, 4, 0, 10, 10]

const Plate = ({ index, progress, children }: { index: number; progress: MotionValue<number>; children: ReactNode }) => {
  const y = useTransform(progress, v => plateY(index, v))
  const scale = useTransform(progress, v => plateScale(index, v))
  const apart = useTransform(progress, v => plateProgress(index, v))
  const shadow = useTransform(apart, v => v * 0.16)
  const slab = PLATE_SLABS[index]
  const skirt = SKIRT[index]

  return (
    <m.g style={{ y, scale }}>
      {index > 0 && (
        <m.path
          d={topPath(slab, -6, CX, slab.depth + 34)}
          fill='#5D6374'
          filter='url(#n3-blur-spill)'
          style={{ opacity: shadow }}
        />
      )}
      {skirt > 0 && (
        <m.g style={{ opacity: apart }}>
          <SlabBody slab={{ ...slab, top: slab.top + slab.depth - 1, depth: skirt + 1 }} />
        </m.g>
      )}
      {children}
    </m.g>
  )
}

const PlateNumber = ({ slab, n, main = false, lit = false }: { slab: SlabType; n: number; main?: boolean; lit?: boolean }) => {
  const k = slab.half * 0.56
  const [x, y] = project(k, k, CX, slab.top)
  const plane = `matrix(${FACE_MATRIX.top} 0 0) rotate(-45)`
  const label = String(n).padStart(2, '0')
  const text = {
    textAnchor: 'middle' as const,
    dominantBaseline: 'central' as const,
    fontSize: 25,
    fontWeight: 500,
    letterSpacing: 2.5
  }

  return (
    <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`} aria-hidden>
      <text {...text} transform={`translate(0 0.9) ${plane}`} fill='#FFFFFF' opacity='0.95'>
        {label}
      </text>
      <text {...text} transform={plane} fill={lit ? ACCENT : main ? '#3F5CD8' : '#C6CAD4'} style={{ transition: 'fill 300ms ease' }}>
        {label}
      </text>
    </g>
  )
}

const AiEmphasis = ({ progress }: { progress: MotionValue<number> }) => {
  const on = useTransform(progress, v => clamp((v - 0.5) / 0.4))
  const rim = useTransform(on, v => v * 0.9)
  const halo = useTransform(on, v => v * 0.55)
  const spill = useTransform(halo, v => v * 0.35)

  return (
    <g transform={`translate(${CX} ${MID.top}) matrix(${FACE_MATRIX.top} 0 0)`}>
      <m.circle r='86' fill={ACCENT} filter='url(#n3-blur-spill)' style={{ opacity: spill }} />
      <m.circle r='56' fill='none' stroke={ACCENT} strokeWidth='1.4' style={{ opacity: rim }} />
      <m.circle r='38' fill='none' stroke={ACCENT} strokeWidth='1' strokeDasharray='3 6' style={{ opacity: halo }} />
      <m.circle r='9' fill={ACCENT} style={{ opacity: rim }} />
    </g>
  )
}

const ExplodedCore = ({ progress, active = -1, ...props }: SVGProps<SVGSVGElement> & { progress: MotionValue<number>; active?: number }) => {
  const strongGlow = useTransform(progress, v => clamp((v - 0.4) / 0.5) * 0.6)

  return (
    <svg viewBox='0 0 1000 1000' aria-hidden {...props}>
      <CoreDefs />

      <Plate index={0} progress={progress}>
        <SlabBody slab={PLATE_SLABS[0]} />
        <SlabTop slab={PLATE_SLABS[0]} groove={10} />
        <PlateNumber slab={PLATE_SLABS[0]} n={1} lit={active === 0} />
        <BaseMarks />
      </Plate>

      <Plate index={1} progress={progress}>
        <SlabBody slab={PLATE_SLABS[1]} />
        <SlabTop slab={PLATE_SLABS[1]} groove={10} />
        <PlateNumber slab={PLATE_SLABS[1]} n={2} lit={active === 1} />
        <PanelLine slab={BASE} side='left' v={0.3} />
        <PanelLine slab={BASE} side='right' v={0.3} />
      </Plate>

      <Plate index={AI_PLATE} progress={progress}>
        <g className='n3-seam-pulse'>
          <path d={topPath(MID, 4, CX, BASE.top - MID.top)} fill={ACCENT} opacity='0.24' filter='url(#n3-blur-spill)' />
          <path d={bodyPath(SEAM)} fill={ACCENT} opacity='0.6' filter='url(#n3-blur-glow)' />
        </g>
        <m.path d={bodyPath(SEAM)} fill={ACCENT} filter='url(#n3-blur-glow)' style={{ opacity: strongGlow }} />
        <path d={bodyPath(SEAM)} fill='url(#n3-seam)' />
        <SlabBody slab={MID} />
        <SlabTop slab={MID} groove={11} />
        <PlateNumber slab={MID} n={3} main lit={active === 2} />
        <MidDetails />
        <AiEmphasis progress={progress} />
      </Plate>

      <Plate index={3} progress={progress}>
        <SlabBody slab={PLATE_SLABS[3]} />
        <SlabTop slab={PLATE_SLABS[3]} />
        <Inlay slab={PLATE_SLABS[3]} />
        <PlateNumber slab={PLATE_SLABS[3]} n={4} lit={active === 3} />
      </Plate>

      <Plate index={4} progress={progress}>
        <SlabBody slab={PLATE_SLABS[4]} />
        <SlabTop slab={PLATE_SLABS[4]} />
        <Inlay slab={CAP} />
        <CoreLogo x={CX} y={CAP.top} />
      </Plate>
    </svg>
  )
}

// ───── Orbits and beads ─────
const OrbitalSystem = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox='0 0 1000 1000' aria-hidden {...props}>
    <g fill='none' stroke='#D6D9E0' strokeWidth='1'>
      <ellipse cx={CX} cy={CY} rx={RING_RX[0]} ry={RING_RX[0] * RING_FLATTEN} opacity='0.8' />
      <ellipse cx={CX} cy={CY} rx={RING_RX[1]} ry={RING_RX[1] * RING_FLATTEN} opacity='0.65' />
    </g>
  </svg>
)

type NodeType = { ring: 0 | 1; angle: number; size: number }

const BEADS: NodeType[] = [
  { ring: 0, angle: 20, size: 7 },
  { ring: 0, angle: 110, size: 5.5 },
  { ring: 0, angle: 200, size: 8 },
  { ring: 0, angle: 290, size: 6 },
  { ring: 1, angle: 60, size: 6 },
  { ring: 1, angle: 132, size: 8 },
  { ring: 1, angle: 204, size: 5.5 },
  { ring: 1, angle: 276, size: 7 },
  { ring: 1, angle: 348, size: 6.5 }
]

const Crystal = ({ size }: { size: number }) => (
  <g filter='url(#n3-crystal-shadow)'>
    <circle r={size * 1.55} fill='url(#n3-crystal-halo)' />
    <circle r={size} fill='url(#n3-crystal-body)' />
    <circle r={size} fill='url(#n3-crystal-refract)' />
    <circle r={size - 0.5} fill='none' stroke='url(#n3-crystal-rim)' strokeWidth='1' />
    <ellipse
      cx={-size * 0.32}
      cy={-size * 0.4}
      rx={size * 0.36}
      ry={size * 0.2}
      transform={`rotate(-30 ${-size * 0.32} ${-size * 0.4})`}
      fill='#FFFFFF'
      opacity='0.95'
    />
    <circle cx={size * 0.34} cy={-size * 0.5} r={Math.max(0.7, size * 0.07)} fill='#FFFFFF' opacity='0.85' />
  </g>
)

type ParticlesProps = SVGProps<SVGSVGElement> & { half: 'back' | 'front'; animate: boolean; paused?: boolean }

const Particles = ({ half, animate: run, paused = false, ...props }: ParticlesProps) => {
  const ref = useRef<SVGSVGElement>(null)
  const clipId = `n3-clip-${half}`

  useEffect(() => {
    const svg = ref.current

    if (!svg) return
    if (paused) svg.pauseAnimations()
    else svg.unpauseAnimations()
  }, [paused])

  return (
    <svg ref={ref} viewBox='0 0 1000 1000' aria-hidden {...props}>
      <defs>
        <clipPath id={clipId}>
          {half === 'back' ? (
            <rect x='-200' y='-200' width='1400' height={CY + 200} />
          ) : (
            <rect x='-200' y={CY} width='1400' height='700' />
          )}
        </clipPath>
        <linearGradient id='n3-crystal-body' x1='0.15' y1='0.1' x2='0.85' y2='0.95'>
          <stop offset='0' stopColor='#E3E9FD' stopOpacity='0.9' />
          <stop offset='0.5' stopColor='#7F97EC' stopOpacity='0.88' />
          <stop offset='1' stopColor='#2440B8' stopOpacity='0.95' />
        </linearGradient>
        <radialGradient id='n3-crystal-refract' cx='0.6' cy='0.78' r='0.45'>
          <stop offset='0' stopColor='#F2F5FF' stopOpacity='0.85' />
          <stop offset='1' stopColor='#F2F5FF' stopOpacity='0' />
        </radialGradient>
        <linearGradient id='n3-crystal-rim' x1='0' y1='0' x2='0' y2='1'>
          <stop offset='0' stopColor='#FFFFFF' stopOpacity='0.95' />
          <stop offset='1' stopColor='#162A80' stopOpacity='0.55' />
        </linearGradient>
        <radialGradient id='n3-crystal-halo' cx='0.5' cy='0.5' r='0.5'>
          <stop offset='0.5' stopColor='#2F4FD0' stopOpacity='0.12' />
          <stop offset='1' stopColor='#2F4FD0' stopOpacity='0' />
        </radialGradient>
        <filter id='n3-crystal-shadow' x='-80%' y='-80%' width='260%' height='260%'>
          <feDropShadow dx='0' dy='2.5' stdDeviation='2.5' floodColor='#1B2A6B' floodOpacity='0.25' />
        </filter>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        {BEADS.map((node, i) => {
          const rx = RING_RX[node.ring]
          const [x, y] = ringPoint(rx, node.angle)
          const dur = MOTION.orbitSeconds[node.ring]
          const reverse = node.ring === 1
          const start = node.angle / 360
          const begin = -dur * (reverse ? 1 - start : start)

          return (
            <g key={i} transform={run ? undefined : `translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
              <Crystal size={node.size} />
              {run && (
                <animateMotion
                  dur={`${dur}s`}
                  begin={`${begin}s`}
                  repeatCount='indefinite'
                  path={ringPath(rx)}
                  {...(reverse && { keyPoints: '1;0', keyTimes: '0;1', calcMode: 'linear' })}
                />
              )}
            </g>
          )
        })}
      </g>
    </svg>
  )
}

const DOTS = Array.from({ length: 26 }, (_, i) => {
  const a = (i * 137.5 * Math.PI) / 180
  const r = 160 + ((i * 53) % 340)

  return [round(CX + r * Math.cos(a) * 1.02), round(CY + r * Math.sin(a) * RING_FLATTEN * 1.6), 0.8 + (i % 3) * 0.5] as const
})

const TechnicalBackdrop = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox='0 0 1000 1000' aria-hidden {...props}>
    <defs>
      <linearGradient id='n3-axis-v' x1='0' y1='0' x2='0' y2='1'>
        <stop offset='0' stopColor='#C5C9D3' stopOpacity='0' />
        <stop offset='0.5' stopColor='#C5C9D3' stopOpacity='0.45' />
        <stop offset='1' stopColor='#C5C9D3' stopOpacity='0' />
      </linearGradient>
      <linearGradient id='n3-axis-h' x1='0' y1='0' x2='1' y2='0'>
        <stop offset='0' stopColor='#C5C9D3' stopOpacity='0' />
        <stop offset='0.5' stopColor='#C5C9D3' stopOpacity='0.7' />
        <stop offset='1' stopColor='#C5C9D3' stopOpacity='0' />
      </linearGradient>
    </defs>
    <rect x={CX - 0.5} y='110' width='1' height='780' fill='url(#n3-axis-v)' />
    <rect x='70' y={CY - 0.5} width='860' height='1' fill='url(#n3-axis-h)' />
    <g fill='#C5C9D3'>
      {DOTS.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} opacity={0.35 + (i % 4) * 0.12} />
      ))}
    </g>
    <g stroke='#C5C9D3' strokeWidth='1' opacity='0.5'>
      {(
        [
          [212, 292],
          [790, 690],
          [860, 430],
          [150, 560]
        ] as const
      ).map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M${x - 5} ${y}h10M${x} ${y - 5}v10`} />
      ))}
    </g>
  </svg>
)

// ───── Stage cards ─────
const StageCardBody = ({ index }: { index: number }) => {
  const stage = STAGES[index]
  const main = isMain(stage)
  const Icon = stage.icon

  return (
    <div className='grid grid-cols-[1.35em_minmax(0,1fr)] items-start gap-x-[0.5em]'>
      <span className='text-(color:--color-n3-grey) col-start-1 row-start-1 flex h-[1.64em] items-center text-[0.8em] font-medium tabular-nums'>
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className='col-start-2 row-start-1 flex flex-wrap items-baseline justify-between gap-x-[0.6em]'>
        <p className='text-(color:--color-n3-ink) text-[1.05em] leading-[1.25] font-semibold tracking-[-0.015em] md:whitespace-nowrap'>
          {stage.title}
        </p>
        {main && (
          <span className='text-(color:--color-n3-accent) shrink-0 text-[0.72em] font-semibold tracking-[0.12em] uppercase'>
            Foundation
          </span>
        )}
      </div>
      <span className='col-start-1 row-start-2 mt-[0.4em] flex h-[1.276em] items-center'>
        <Icon className='text-(color:--color-n3-accent) size-[1.25em]' strokeWidth={1.7} aria-hidden />
      </span>
      <div className='col-start-2 row-start-2 mt-[0.4em]'>
        <p className='text-(color:--color-n3-grey) text-[0.88em] leading-[1.45]'>{stage.items.join(' · ')}</p>
      </div>
    </div>
  )
}

const pct = (n: number) => `${(n / ARTBOARD) * 100}%`
const cardDirection = (index: number) => (STAGES[index].side === 'left' ? -1 : 1)

type StageCardProps = {
  index: number
  progress: MotionValue<number>
  open: boolean
  lit: boolean
  onHover: (index: number | null) => void
}

const StageCard = ({ index, progress, open, lit, onHover }: StageCardProps) => {
  const opacity = useTransform(progress, [0.35, 0.9], [0, 1])
  const x = useTransform(
    progress,
    [0, 1],
    [-cardDirection(index) * STAGE_CARDS.restInset, cardDirection(index) * STAGE_CARDS.outward]
  )
  const stage = STAGES[index]
  const { edge, width } = STAGE_CARDS[stage.side]
  const left = stage.side === 'left' ? edge : 100 - edge - width

  return (
    <li style={{ top: pct(cornerY(index)), left: `${left}%`, width: `${width}%` }} className='absolute -translate-y-1/2'>
      <m.div
        style={{ opacity, x }}
        onPointerEnter={(e: ReactPointerEvent) => {
          if (e.pointerType === 'mouse') onHover(index)
        }}
        onPointerLeave={() => onHover(null)}
        className={cn('n3-stage-card px-[0.9em] py-[0.85em]', open && 'pointer-events-auto', lit && 'n3-stage-card-lit')}
      >
        <StageCardBody index={index} />
      </m.div>
    </li>
  )
}

const StageCards = ({
  progress,
  open,
  hovered,
  onHover
}: {
  progress: MotionValue<number>
  open: boolean
  hovered: number | null
  onHover: (index: number | null) => void
}) => (
  <ul
    aria-hidden
    className='pointer-events-none absolute inset-0 m-0 hidden list-none p-0 text-[clamp(10px,1.7cqw,15px)] md:block'
  >
    {STAGES.map((stage, i) => (
      <StageCard key={stage.title} index={i} progress={progress} open={open} lit={hovered === i} onHover={onHover} />
    ))}
  </ul>
)

const lineEnds = (plate: number, card: number, side: 'left' | 'right') => {
  const dir = side === 'right' ? 1 : -1

  return { plateX: plate + dir * 7, nodeX: card - dir * 10 }
}

type ConnectorProps = {
  className?: string
  plate: number
  card: number
  y: number
  side: 'left' | 'right'
  index: number
  main: boolean
  lit: boolean
  active: boolean
  progress: MotionValue<number>
}

const StageConnector = ({ plate, card, y, side, index, main, lit, active, progress, className }: ConnectorProps) => {
  const show = useTransform(progress, [0.55, 0.9], [0, 1])
  const t = useMotionValue(0)
  const { plateX, nodeX } = lineEnds(plate, card, side)
  const beadX = useTransform(t, k => nodeX + (plateX - nodeX) * k)
  const beadOpacity = useTransform([t, show], ([k, s]: number[]) => s * Math.sin(Math.PI * k))

  useEffect(() => {
    if (!active) return

    const controls = animate(t, [0, 1], {
      duration: STAGE_CARDS.beadSeconds,
      ease: 'easeInOut',
      repeat: Infinity,
      repeatDelay: 1.4,
      delay: 0.5 + index * 0.25
    })

    return () => {
      controls.stop()
      t.set(0)
    }
  }, [active, index, t])

  return (
    <m.svg aria-hidden viewBox={`0 0 ${ARTBOARD} ${ARTBOARD}`} style={{ opacity: show }} className={className}>
      <line x1={plateX} x2={nodeX} y1={y} y2={y} stroke='#CBCFD9' strokeWidth='1' />
      <m.line
        x1={plateX}
        x2={nodeX}
        y1={y}
        y2={y}
        stroke={ACCENT}
        strokeWidth='1.2'
        initial={false}
        animate={{ opacity: lit ? 0.9 : 0 }}
        transition={{ duration: 0.25 }}
      />
      <circle cx={plateX} cy={y} r='2.6' fill='#A0A5B2' />
      <m.circle
        cx={nodeX}
        cy={y}
        r={main ? 10 : 8}
        fill={ACCENT}
        initial={false}
        animate={{ opacity: lit || main ? 0.22 : 0.12 }}
        transition={{ duration: 0.25 }}
      />
      <circle cx={nodeX} cy={y} r='3.6' fill={ACCENT} />
      <m.circle cx={beadX} cy={y} r='2.6' fill={ACCENT} style={{ opacity: beadOpacity }} />
    </m.svg>
  )
}

const StageConnectors = ({
  progress,
  active,
  hovered
}: {
  progress: MotionValue<number>
  active: boolean
  hovered: number | null
}) => (
  <div className='pointer-events-none absolute inset-0 hidden md:block'>
    {STAGES.map((stage, i) => {
      const { edge, width } = STAGE_CARDS[stage.side]
      const cardEdge = stage.side === 'left' ? (edge + width) * 10 : (100 - edge - width) * 10

      return (
        <StageConnector
          key={stage.title}
          plate={tipX(i, stage.side)}
          card={cardEdge}
          y={cornerY(i)}
          side={stage.side}
          index={i}
          main={isMain(stage)}
          lit={hovered === i}
          active={active}
          progress={progress}
          className='pointer-events-none absolute inset-0 size-full overflow-visible'
        />
      )
    })}
  </div>
)

// On a phone the cards can't sit beside the plates, so the active step shows in one card under the stack.
const MobileStep = ({ active, reduce }: { active: number; reduce: boolean }) => (
  <div className='relative z-10 mt-1 md:hidden'>
    <div className='relative min-h-[96px] text-[13.5px]'>
      <AnimatePresence mode='wait' initial={false}>
        {active < 0 ? (
          <m.p
            key='hint'
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EASE }}
            className='text-(color:--color-n3-grey) m-0 flex h-[96px] items-center justify-center gap-1.5 text-[13px]'
          >
            <ChevronsDown className='text-(color:--color-n3-accent) size-4' strokeWidth={1.8} aria-hidden />
            Keep scrolling to open the stack
          </m.p>
        ) : (
          <m.div
            key={active}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -14 }}
            transition={{ duration: 0.35, ease: EASE }}
            className='n3-stage-card n3-stage-card-lit px-[1.1em] py-[1em]'
          >
            <StageCardBody index={active} />
          </m.div>
        )}
      </AnimatePresence>
    </div>
    <div aria-hidden className='mt-4 flex items-center justify-center gap-2'>
      {STAGES.map((stage, i) => (
        <span
          key={stage.title}
          className={cn(
            'h-1.5 rounded-full transition-all duration-300',
            i === active ? 'w-6 bg-[var(--accent-color)]' : i < active ? 'w-1.5 bg-[var(--accent-color)] opacity-40' : 'w-1.5 bg-[#cfd3dc]'
          )}
        />
      ))}
    </div>
  </div>
)

const DESKTOP_QUERY = '(min-width: 1024px)'

const subscribeToDesktop = (onChange: () => void) => {
  const mq = window.matchMedia(DESKTOP_QUERY)

  mq.addEventListener('change', onChange)

  return () => mq.removeEventListener('change', onChange)
}

const isDesktopNow = () => window.matchMedia(DESKTOP_QUERY).matches
const isDesktopOnServer = () => false

/**
 * Scroll through the pinned section: the first third opens the stack, the rest walks through
 * the five steps one at a time.
 */
const OPEN_START = 0.04
const OPEN_END = 0.32
const STEPS_START = 0.36
const STEPS_END = 0.94

const stepOf = (p: number) =>
  p < STEPS_START ? -1 : Math.min(STAGES.length - 1, Math.floor(((p - STEPS_START) / (STEPS_END - STEPS_START)) * STAGES.length))

// ───── Core visual ─────
const subscribeToVisibility = (onChange: () => void) => {
  document.addEventListener('visibilitychange', onChange)

  return () => document.removeEventListener('visibilitychange', onChange)
}

const isPageVisible = () => !document.hidden
const isPageVisibleOnServer = () => true

const ParallaxLayer = ({ x, y, reach, children }: { x: MotionValue<number>; y: MotionValue<number>; reach: number; children: ReactNode }) => {
  const tx = useTransform(x, v => v * reach)
  const ty = useTransform(y, v => v * reach)

  return (
    <m.div style={{ x: tx, y: ty }} className='pointer-events-none absolute inset-0'>
      {children}
    </m.div>
  )
}

const Tilted = ({ rotateX, rotateY, children }: { rotateX: MotionValue<number>; rotateY: MotionValue<number>; children: ReactNode }) => (
  <div className='pointer-events-none absolute inset-0 [perspective:1400px]'>
    <m.div style={{ rotateX, rotateY }} className='absolute inset-0'>
      <div className='n3-float absolute inset-0'>{children}</div>
    </m.div>
  </div>
)

const CoreVisual = ({ desktopTrack }: { desktopTrack: RefObject<HTMLDivElement | null> }) => {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const [hovered, setHovered] = useState<number | null>(null)
  const visualRef = useRef<HTMLDivElement>(null)
  const mobileTrack = useRef<HTMLDivElement>(null)
  const isDesktop = useSyncExternalStore(subscribeToDesktop, isDesktopNow, isDesktopOnServer)
  const isDesktopRef = useRef(isDesktop)
  const reduce = useReducedMotion() ?? false
  const onScreen = useInView(visualRef, { initial: true, margin: '40px' })
  const pageVisible = useSyncExternalStore(subscribeToVisibility, isPageVisible, isPageVisibleOnServer)

  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const x = useSpring(px, { stiffness: 55, damping: 18, mass: 0.9 })
  const y = useSpring(py, { stiffness: 55, damping: 18, mass: 0.9 })
  const rotateY = useTransform(x, v => v * MOTION.tiltDegrees)

  // Desktop pins the whole section (copy + stack); phones and tablets pin just the stack.
  const { scrollYProgress: desktopScroll } = useScroll({ target: desktopTrack, offset: ['start start', 'end end'] })
  const { scrollYProgress: mobileScroll } = useScroll({ target: mobileTrack, offset: ['start start', 'end end'] })
  const scroll = useTransform([desktopScroll, mobileScroll], ([d, mob]: number[]) => (isDesktopRef.current ? d : mob))

  const target = useTransform(scroll, p => clamp((p - OPEN_START) / (OPEN_END - OPEN_START)))
  const sprung = useSpring(target, EXPLODE.spring)
  const progress = reduce ? target : sprung

  useEffect(() => {
    isDesktopRef.current = isDesktop
  }, [isDesktop])

  useMotionValueEvent(scroll, 'change', p => {
    setActive(stepOf(p))
    setOpen(p > OPEN_START + (OPEN_END - OPEN_START) * 0.6)
  })

  const rotateX = useTransform([y, progress], ([v, p]: number[]) => v * -MOTION.tiltDegrees + p * 4)
  const restOpacity = useTransform(progress, [0, 0.04], [1, 0])
  const explodedOpacity = useTransform(progress, [0, 0.03], [0, 1])
  const shadowOpacity = useTransform(progress, [0, 1], [1, 0.55])
  const orbitOpacity = useTransform(progress, [0, 0.6], [1, MOTION.orbitOpenOpacity])
  const hintOpacity = useTransform(progress, [0, 0.25], [1, 0])

  const beadsPaused = open || !onScreen || !pageVisible
  const lit = hovered ?? active

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse') return

    const box = e.currentTarget.getBoundingClientRect()

    px.set(((e.clientX - box.left) / box.width - 0.5) * 2)
    py.set(((e.clientY - box.top) / box.height - 0.5) * 2)
  }

  const handlePointerLeave = () => {
    px.set(0)
    py.set(0)
  }

  return (
    <LazyMotion features={domAnimation}>
      <div ref={mobileTrack} className='relative h-[230vh] lg:h-auto'>
      <div className='sticky top-[57px] flex h-[calc(100svh-57px)] flex-col justify-center lg:static lg:block lg:h-auto'>
      <div
        ref={visualRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={cn('@container relative -mx-[27%] -my-[24%] aspect-square w-[154%] max-w-none sm:mx-auto sm:-my-[3%] sm:w-[min(100%,calc(100svh-260px))] md:my-0 md:w-[min(100%,calc(100svh-110px))] lg:w-[min(104%,calc(100svh-110px))]', beadsPaused && 'n3-paused')}
      >
        <div className='absolute inset-0'>
          <div aria-hidden className='n3-halo pointer-events-none absolute inset-[6%]' />

          <div className='n3-fade-edge absolute inset-0'>
            <ParallaxLayer x={x} y={y} reach={-MOTION.backdropParallax}>
              <DepthBackdrop className='absolute inset-0 size-full overflow-visible' />
              <TechnicalBackdrop className='absolute inset-0 size-full overflow-visible' />
            </ParallaxLayer>
          </div>

          <ParallaxLayer x={x} y={y} reach={MOTION.ringParallax}>
            <m.div style={{ opacity: orbitOpacity }} className='absolute inset-0'>
              <OrbitalSystem className='absolute inset-0 size-full overflow-visible' />
              <Particles half='back' animate={!reduce} paused={beadsPaused} className='absolute inset-0 size-full overflow-visible' />
            </m.div>
          </ParallaxLayer>

          <m.div style={{ opacity: shadowOpacity }} className='absolute inset-0'>
            <CoreShadow className='pointer-events-none absolute inset-0 size-full overflow-visible' />
          </m.div>

          <Tilted rotateX={rotateX} rotateY={rotateY}>
            <m.div style={{ opacity: restOpacity }} className='absolute inset-0'>
              <CoreObject className='absolute inset-0 size-full overflow-visible' />
            </m.div>
            <m.div style={{ opacity: explodedOpacity }} className='absolute inset-0'>
              <ExplodedCore progress={progress} active={lit} className='absolute inset-0 size-full overflow-visible' />
            </m.div>
            <StageConnectors progress={progress} active={open && !reduce} hovered={lit < 0 ? null : lit} />
          </Tilted>

          <ParallaxLayer x={x} y={y} reach={MOTION.ringParallax}>
            <m.div style={{ opacity: orbitOpacity }} className='absolute inset-0'>
              <Particles half='front' animate={!reduce} paused={beadsPaused} className='absolute inset-0 size-full overflow-visible' />
            </m.div>
          </ParallaxLayer>

          <Tilted rotateX={rotateX} rotateY={rotateY}>
            <StageCards progress={progress} open={open} hovered={lit < 0 ? null : lit} onHover={setHovered} />
          </Tilted>
        </div>

        <m.p
          aria-hidden
          style={{ opacity: hintOpacity }}
          className='text-(color:--color-n3-grey) pointer-events-none absolute top-[84%] left-1/2 m-0 hidden -translate-x-1/2 items-center gap-1.5 text-[12.5px] whitespace-nowrap md:flex'
        >
          <ChevronsDown className='text-(color:--color-n3-accent) size-3.5' strokeWidth={1.8} />
          Scroll to see the 5 steps
        </m.p>
      </div>
      <MobileStep active={active} reduce={reduce} />
      </div>
      </div>
    </LazyMotion>
  )
}

// ───── Copy ─────
const FlipLabel = ({ children, className }: { children: ReactNode; className?: string }) => (
  <span className='n3-flip-box'>
    <span className={cn('n3-flip-face', className)}>{children}</span>
    <span aria-hidden className={cn('n3-flip-face n3-flip-back', className)}>
      {children}
    </span>
  </span>
)

const FACTS = [
  { value: '14 days', label: 'To first send', icon: Clock },
  { value: 'Done for you', label: 'List to booked call', icon: Target },
  { value: 'Main domain', label: 'Never touched', icon: ShieldCheck }
] as const

const SectionCopy = () => (
  <div className='flex flex-col justify-center'>
    <p className='text-(color:--color-n3-grey) flex items-center gap-3 font-mono text-[12px] font-medium tracking-[0.18em] uppercase'>
      <span aria-hidden className='n3-dot bg-(color:--color-n3-accent) size-2 rounded-full' />
      How It Works
    </p>

    <h2 className='n3-h2 text-(color:--color-n3-ink) mt-7 font-medium'>
      <span className='block'>From zero to</span>
      <span className='block'>booked meetings</span>
      <span className='block'>
        in <span className='text-(color:--color-n3-accent)'>5 steps.</span>
      </span>
    </h2>

    <p className='text-(color:--color-n3-grey) mt-7 max-w-[30rem] text-[16px] leading-[1.6] lg:text-[18px]'>
      One system, built layer by layer: audit, targeting, deliverability, messaging and booking. We run every
      layer. You just show up to the calls.
    </p>

    <div className='mt-9 flex flex-wrap items-center gap-3'>
      <a
        href='/book-a-call'
        style={{ color: '#fff' }}
        className='n3-flip bg-(color:--color-n3-accent) focus-visible:outline-(color:--color-n3-ink) inline-flex h-13 items-center rounded-full px-7 text-[15px] font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2'
      >
        <FlipLabel className='gap-2.5'>
          Book a discovery call
          <ArrowRight className='size-4' strokeWidth={1.8} aria-hidden />
        </FlipLabel>
      </a>
    </div>

    <dl className='mt-12 grid grid-cols-3 sm:flex sm:items-stretch lg:mt-12'>
      {FACTS.map(({ value, label, icon: Icon }, i) => (
        <div
          key={label}
          className={cn(
            'flex flex-col items-start gap-2 pr-3 sm:flex-row sm:items-center sm:gap-3 sm:pr-6',
            i > 0 && 'border-(color:--color-n3-line) border-l pl-4 sm:pl-6'
          )}
        >
          <Icon className='text-(color:--color-n3-ink) size-7 shrink-0' strokeWidth={1.25} aria-hidden />
          <div className='flex flex-col-reverse'>
            <dt className='text-(color:--color-n3-grey) text-[13px] leading-5'>{label}</dt>
            <dd className='text-(color:--color-n3-ink) text-[14px] leading-5 font-medium'>{value}</dd>
          </div>
        </div>
      ))}
    </dl>
  </div>
)

// ───── Floor grid ─────
const CELL = { w: 84, h: 48 }

const FloorGrid = ({ id, stroke = '#CFD3DC', strokeWidth = 0.8, ...props }: SVGProps<SVGSVGElement> & { id: string; stroke?: string; strokeWidth?: number }) => (
  <svg aria-hidden width='100%' height='100%' {...props}>
    <defs>
      <pattern id={id} width={CELL.w} height={CELL.h} patternUnits='userSpaceOnUse'>
        <path
          d={`M0 ${CELL.h / 2}L${CELL.w / 2} 0L${CELL.w} ${CELL.h / 2}M0 ${CELL.h / 2}L${CELL.w / 2} ${CELL.h}L${CELL.w} ${CELL.h / 2}`}
          fill='none'
          stroke={stroke}
          strokeWidth={strokeWidth}
        />
      </pattern>
    </defs>
    <rect width='100%' height='100%' fill={`url(#${id})`} />
  </svg>
)

const SPOT = 340

const Floor = () => {
  const ref = useRef<HTMLDivElement>(null)
  const spotRef = useRef<HTMLDivElement>(null)
  const litRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    const spot = spotRef.current
    const lit = litRef.current
    const section = el?.parentElement

    if (!el || !spot || !lit || !section) return

    const resize = new ResizeObserver(([entry]) => {
      lit.style.width = `${entry.contentRect.width}px`
      lit.style.height = `${entry.contentRect.height}px`
    })

    resize.observe(section)

    let frame = 0

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return

      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const box = section.getBoundingClientRect()
        const x = e.clientX - box.left - SPOT / 2
        const y = e.clientY - box.top - SPOT / 2

        spot.style.transform = `translate3d(${x}px, ${y}px, 0)`
        lit.style.transform = `translate3d(${-x}px, ${-y}px, 0)`
        el.dataset.spot = 'on'
      })
    }

    const handlePointerLeave = () => {
      cancelAnimationFrame(frame)
      el.dataset.spot = 'off'
    }

    section.addEventListener('pointermove', handlePointerMove)
    section.addEventListener('pointerleave', handlePointerLeave)

    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      section.removeEventListener('pointermove', handlePointerMove)
      section.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [])

  return (
    <div ref={ref} aria-hidden data-spot='off' className='pointer-events-none absolute inset-0 -z-10 overflow-hidden'>
      <FloorGrid id='n3-floor-cell' className='n3-floor absolute inset-0' />
      <div ref={spotRef} style={{ width: SPOT, height: SPOT }} className='n3-floor-spot'>
        <div ref={litRef} className='n3-floor-lit'>
          <FloorGrid id='n3-floor-cell-lit' stroke='#2F4FD0' strokeWidth={1} className='block size-full' />
        </div>
      </div>
    </div>
  )
}

// ───── Section ─────
const motionVars = {
  '--n3-float': MOTION.floatDistance,
  '--n3-float-seconds': `${MOTION.floatSeconds}s`
} as CSSProperties

export default function PipelineStackSection() {
  const track = useRef<HTMLDivElement>(null)

  return (
    <>
      <style>{BLOCK_CSS}</style>
      <section
        id='how-it-works'
        aria-label='How it works'
        style={motionVars}
        className='n3-root n3-bg text-(color:--color-n3-ink) relative isolate overflow-x-clip border-b border-dashed border-(--border-default) antialiased'
      >
        <Floor />
        <div ref={track} className='relative lg:h-[240vh]'>
          <div className='mx-auto grid items-center gap-6 px-4 pt-12 pb-6 sm:px-10 lg:sticky lg:top-[57px] lg:h-[calc(100svh-57px)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12 lg:px-[60px] lg:py-0 xl:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] xl:gap-16'>
            <SectionCopy />
            <CoreVisual desktopTrack={track} />
          </div>
        </div>
        <ol className='sr-only'>
          {STAGES.map(stage => (
            <li key={stage.title}>
              {stage.title}: {stage.items.join(', ')}
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
