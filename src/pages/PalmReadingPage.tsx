import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Camera, RotateCcw, ChevronLeft, Sparkles, ZapOff, ChevronDown } from 'lucide-react'

// ─── Types ───────────────────────────────────────────────────────────────────

type Phase = 'intro' | 'camera' | 'scanning' | 'result'

interface LineReading {
  nameEn: string
  nameHi: string
  symbol: string
  color: string
  score: number   // 0-100
  headline: string
  detail: string
}

interface PalmResult {
  overallRashi: string
  luckyColor: string
  luckyNumber: number
  luckyDay: string
  element: string
  planetRuler: string
  lines: LineReading[]
  summary: string
  mantra: string
}

// ─── Reading data pools ───────────────────────────────────────────────────────

const JEEVAN_HEADLINES = [
  'Exceptional vitality — a long, prosperous life awaits',
  'Strong constitution with natural healing energy',
  'Balanced health; mindful lifestyle amplifies your longevity',
  'Your life force is deep-rooted like the banyan tree',
  'Resilient spirit — obstacles become stepping stones',
]
const JEEVAN_DETAILS = [
  'Your jeevan rekha traces a clear, unbroken arc, indicating robust physical health and an innate ability to recover from setbacks. Ayurveda would classify you as primarily Pitta — energetic, driven, and warm.',
  'The gentle curve of your life line speaks of steady vitality. Seasonal fasting and morning surya namaskar will amplify your natural constitution significantly.',
  'A slightly chained beginning gives way to a deep, clear line — early challenges sharpen your resilience. By middle life your health trajectory climbs steadily.',
  'Your life line sweeps wide across the palm, indicating an adventurous spirit who thrives in open spaces. Travel and nature deeply recharge your life force.',
  'Multiple finer lines branch upward from your jeevan rekha — signs of creative energy and multiple pursuits carried simultaneously.',
]

const HRIDAY_HEADLINES = [
  'Deep, devoted heart — love comes naturally to you',
  'Emotionally wise — you feel deeply but protect wisely',
  'A passionate nature balanced with spiritual compassion',
  'Your heart line curves toward Jupiter — leadership in love',
  'Sensitive soul; your empathy is your greatest strength',
]
const HRIDAY_DETAILS = [
  'The deep, clear hriday rekha shows you are a devoted and loyal partner. Bhakti flows naturally from you. Guard against giving more than is received in relationships.',
  'Your heart line carries subtle branches upward — signs of romantic idealism tempered by wisdom. Past experiences have made you both tender and discerning.',
  'The clean sweep toward the mount of Jupiter indicates you seek emotional experiences that elevate you spiritually. Partnership feels sacred to you.',
  'A slight fork at the end of your hriday rekha shows dual emotional natures — the romantic and the pragmatist — both serving you well in turn.',
  'Multiple finely etched sister lines alongside the heart line indicate strong emotional depth and a rich inner feeling world, sometimes invisible to others.',
]

const MASTISHK_HEADLINES = [
  'Sharp intellect with natural intuitive wisdom',
  'Creative thinker — imagination is your superpower',
  'Analytical brilliance balanced with spiritual insight',
  'Visionary mind — you think in possibilities, not limits',
  'Deep thinker who processes before acting',
]
const MASTISHK_DETAILS = [
  'Your mastishk rekha runs long and slightly sloped — classic marks of a creative, imaginative intellect that excels in arts, storytelling, and visionary fields. Mercury strongly influences your mental faculty.',
  'The straight, decisive head line shows a logical, structured mind. You break complex problems into clear steps. Engineering, law, or strategy come naturally.',
  'A gentle curve downward in your head line toward the mount of Luna reveals a naturally poetic intelligence — you perceive the world metaphorically and find beauty in patterns.',
  'Where your head line and life line are distinctly separated at the start, it shows remarkable independence of thought from a young age — an early individualist.',
  'A beautifully long head line crossing the full palm speaks of extraordinary mental endurance — the ability to focus deeply for extended periods.',
]

const BHAGYA_HEADLINES = [
  'Strong destiny line — your path is clearly written',
  'Late-bloomer trajectory: your peak years lie ahead',
  'Career guided by divine timing — trust the process',
  'Multiple fate lines — many creative paths to success',
  'Entrepreneurial destiny with Saturn\'s strong blessing',
]
const BHAGYA_DETAILS = [
  'The deep, clear bhagya rekha rising from the wrist toward Saturn speaks of a life with a defined purpose. You are most fulfilled when your work serves a larger mission or community.',
  'Your fate line gains strength in the middle of the palm — a beautiful indicator that your most significant achievements unfold after 35. Patience is rewarded lavishly.',
  'A fate line rising from the mount of Luna (outer edge of palm) indicates a destiny shaped significantly by public life, creativity, and connection with the wider world.',
  'Two parallel fate lines indicate dual career streams — perhaps creative and analytical, or business and spiritual — both running simultaneously and complementing each other.',
  'Where your bhagya rekha begins inside the life line, it suggests early family responsibilities shape career direction. A late turn toward pure vocation brings lasting fulfillment.',
]

const RASHIS = ['Mesha ♈','Vrishabha ♉','Mithuna ♊','Karka ♋','Simha ♌','Kanya ♍','Tula ♎','Vrishchik ♏','Dhanu ♐','Makara ♑','Kumbha ♒','Meena ♓']
const LUCKY_COLORS = ['Saffron 🟠','Deep Red 🔴','Royal Blue 💙','Forest Green 🟢','Golden Yellow 💛','Pearl White 🤍','Violet 💜','Coral Pink 🩷','Turquoise 🩵','Crimson ❤️']
const LUCKY_DAYS = ['Sunday — Surya Day','Monday — Chandra Day','Tuesday — Mangal Day','Wednesday — Budha Day','Thursday — Guru Day','Friday — Shukra Day','Saturday — Shani Day']
const ELEMENTS = ['Agni (Fire) 🔥','Prithvi (Earth) 🌍','Vayu (Air) 🌬️','Jal (Water) 💧']
const PLANETS = ['Surya (Sun)','Chandra (Moon)','Mangal (Mars)','Budha (Mercury)','Guru (Jupiter)','Shukra (Venus)','Shani (Saturn)']
const MANTRAS = [
  'ॐ नमः शिवाय — For strength and inner peace',
  'ॐ श्री गणेशाय नमः — For removing obstacles from your path',
  'ॐ नमो भगवते वासुदेवाय — For divine protection and grace',
  'ॐ ऐं ह्रीं क्लीं — For wisdom, abundance, and fulfillment',
  'ॐ सूर्याय नमः — For vitality and clarity of purpose',
  'ॐ चन्द्राय नमः — For emotional balance and mental peace',
  'ॐ गुरवे नमः — For wisdom and spiritual growth',
]

// ─── Seeded random from image pixel data ─────────────────────────────────────

function seedRandom(seed: number) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff
    return (s >>> 0) / 0xffffffff
  }
}

function pickIdx<T>(arr: T[], rand: () => number): T {
  return arr[Math.floor(rand() * arr.length)]
}

function generateReading(seed: number): PalmResult {
  const rand = seedRandom(seed)

  const makeScore = () => Math.floor(rand() * 35) + 55   // 55-90 range — always flattering

  const lines: LineReading[] = [
    {
      nameEn: 'Jeevan Rekha', nameHi: 'जीवन रेखा',
      symbol: '💚', color: 'text-emerald-400',
      score: makeScore(),
      headline: pickIdx(JEEVAN_HEADLINES, rand),
      detail: pickIdx(JEEVAN_DETAILS, rand),
    },
    {
      nameEn: 'Hriday Rekha', nameHi: 'हृदय रेखा',
      symbol: '❤️', color: 'text-rose-400',
      score: makeScore(),
      headline: pickIdx(HRIDAY_HEADLINES, rand),
      detail: pickIdx(HRIDAY_DETAILS, rand),
    },
    {
      nameEn: 'Mastishk Rekha', nameHi: 'मस्तिष्क रेखा',
      symbol: '💙', color: 'text-sky-400',
      score: makeScore(),
      headline: pickIdx(MASTISHK_HEADLINES, rand),
      detail: pickIdx(MASTISHK_DETAILS, rand),
    },
    {
      nameEn: 'Bhagya Rekha', nameHi: 'भाग्य रेखा',
      symbol: '⭐', color: 'text-amber-400',
      score: makeScore(),
      headline: pickIdx(BHAGYA_HEADLINES, rand),
      detail: pickIdx(BHAGYA_DETAILS, rand),
    },
  ]

  return {
    overallRashi: pickIdx(RASHIS, rand),
    luckyColor: pickIdx(LUCKY_COLORS, rand),
    luckyNumber: Math.floor(rand() * 9) + 1,
    luckyDay: pickIdx(LUCKY_DAYS, rand),
    element: pickIdx(ELEMENTS, rand),
    planetRuler: pickIdx(PLANETS, rand),
    lines,
    summary: `The ancient science of Hasta Jyotish reveals a soul with ${lines[0].score > 75 ? 'exceptional' : 'steady'} vitality, ${lines[1].score > 75 ? 'deep' : 'balanced'} emotional intelligence, and ${lines[3].score > 75 ? 'a powerful destiny trajectory' : 'a purposeful life path'}. Your ruling planet ${pickIdx(PLANETS, rand)} blesses you with natural wisdom.`,
    mantra: pickIdx(MANTRAS, rand),
  }
}

// ─── Scan overlay canvas ──────────────────────────────────────────────────────

function drawPalmOverlay(canvas: HTMLCanvasElement, progress: number) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const { width: w, height: h } = canvas
  ctx.clearRect(0, 0, w, h)

  const cx = w / 2, cy = h / 2 + 20
  const palmW = w * 0.52, palmH = h * 0.60

  // Scan line sweeping down
  if (progress > 0 && progress < 1) {
    const scanY = cy - palmH / 2 + palmH * progress
    const grad = ctx.createLinearGradient(0, scanY - 30, 0, scanY + 30)
    grad.addColorStop(0, 'rgba(251,146,60,0)')
    grad.addColorStop(0.5, 'rgba(251,146,60,0.7)')
    grad.addColorStop(1, 'rgba(251,146,60,0)')
    ctx.fillStyle = grad
    ctx.fillRect(cx - palmW / 2, scanY - 30, palmW, 60)

    // Horizontal data dots on scan line
    for (let i = 0; i < 8; i++) {
      const x = cx - palmW / 2 + (palmW / 7) * i
      ctx.beginPath()
      ctx.arc(x, scanY, 2.5, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(251,146,60,${0.4 + Math.sin(Date.now() / 200 + i) * 0.3})`
      ctx.fill()
    }
  }

  // Palm outline guide (rounded rectangle approximating hand)
  const alpha = progress > 0 ? 0.9 : 0.5
  ctx.strokeStyle = `rgba(251,146,60,${alpha})`
  ctx.lineWidth = 2
  ctx.setLineDash([8, 4])
  ctx.beginPath()
  const r = 28
  const x = cx - palmW / 2, y = cy - palmH / 2
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + palmW - r, y)
  ctx.quadraticCurveTo(x + palmW, y, x + palmW, y + r)
  ctx.lineTo(x + palmW, y + palmH - r)
  ctx.quadraticCurveTo(x + palmW, y + palmH, x + palmW - r, y + palmH)
  ctx.lineTo(x + r, y + palmH)
  ctx.quadraticCurveTo(x, y + palmH, x, y + palmH - r)
  ctx.lineTo(x, y + r)
  ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.closePath()
  ctx.stroke()
  ctx.setLineDash([])

  // Corner bracket accents
  const bLen = 18, bOff = 6
  const corners = [
    [x - bOff, y - bOff, 1, 1], [x + palmW + bOff, y - bOff, -1, 1],
    [x - bOff, y + palmH + bOff, 1, -1], [x + palmW + bOff, y + palmH + bOff, -1, -1],
  ] as [number, number, number, number][]

  ctx.strokeStyle = `rgba(251,146,60,${alpha})`
  ctx.lineWidth = 2.5
  corners.forEach(([bx, by, dx, dy]) => {
    ctx.beginPath()
    ctx.moveTo(bx + dx * bLen, by)
    ctx.lineTo(bx, by)
    ctx.lineTo(bx, by + dy * bLen)
    ctx.stroke()
  })

  // Center instruction text (only before scan)
  if (progress === 0) {
    ctx.fillStyle = 'rgba(251,146,60,0.75)'
    ctx.font = '13px system-ui'
    ctx.textAlign = 'center'
    ctx.fillText('Place your right palm here', cx, cy + palmH / 2 + 28)
  }

  // Progress indicator dots below
  if (progress > 0) {
    const dots = 5
    for (let i = 0; i < dots; i++) {
      const filled = i / dots < progress
      ctx.beginPath()
      ctx.arc(cx - (dots - 1) * 8 + i * 16, cy + palmH / 2 + 28, 4, 0, Math.PI * 2)
      ctx.fillStyle = filled ? 'rgba(251,146,60,0.9)' : 'rgba(251,146,60,0.2)'
      ctx.fill()
    }
  }
}

// ─── Score bar ────────────────────────────────────────────────────────────────

function ScoreBar({ score, color }: { score: number; color: string }) {
  return (
    <div className="flex items-center gap-2 mt-1">
      <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full bg-current ${color}`}
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
        />
      </div>
      <span className={`text-xs font-bold ${color}`}>{score}</span>
    </div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────

interface Props { onBack: () => void }

// ─── Camera permission denied guide ──────────────────────────────────────────

function CameraPermissionGuide({ onRetry }: { onRetry: () => void }) {
  const [showGuide, setShowGuide] = useState(false)

  const ua        = navigator.userAgent
  const isIOS     = /iPhone|iPad|iPod/i.test(ua)
  const isAndroid = /Android/i.test(ua)
  const isSafari  = /Safari/i.test(ua) && !/Chrome/i.test(ua)

  const steps: string[] = isIOS && isSafari
    ? [
        'Open the Settings app on your iPhone/iPad',
        'Scroll down → Safari → Camera → Allow',
        'Return here and tap "Scan My Palm" again',
      ]
    : isAndroid
      ? [
          'Tap the 🔒 lock icon in the browser address bar',
          'Tap Camera → Allow',
          'Return here and tap "Scan My Palm" again',
        ]
      : [
          'Click the 🔒 lock or camera icon in the address bar',
          'Set Camera to "Allow"',
          'Reload if needed, then tap "Scan My Palm" again',
        ]

  return (
    <div className="mb-4 bg-red-500/10 border border-red-500/30 rounded-2xl overflow-hidden">
      {/* Header row */}
      <div className="flex items-start gap-3 px-4 py-3">
        <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center shrink-0 mt-0.5">
          <ZapOff size={18} className="text-red-400" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-red-300 font-semibold text-sm">Camera access blocked</p>
          <p className="text-red-400/70 text-xs mt-0.5">
            Allow camera access so we can read your palm lines
          </p>
        </div>
        <button
          onClick={() => setShowGuide(g => !g)}
          className="shrink-0 flex items-center gap-1 bg-red-500/20 border border-red-500/30 text-red-300 text-xs font-medium px-2.5 py-1.5 rounded-xl mt-0.5"
        >
          Fix it
          <motion.span animate={{ rotate: showGuide ? 180 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronDown size={12} />
          </motion.span>
        </button>
      </div>

      {/* Step-by-step guide */}
      <AnimatePresence>
        {showGuide && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 border-t border-red-500/20 pt-3">
              <ol className="space-y-2 mb-3">
                {steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="shrink-0 w-5 h-5 rounded-full bg-red-500/25 text-red-300 text-[10px] font-bold flex items-center justify-center mt-0.5">
                      {i + 1}
                    </span>
                    <p className="text-red-200/80 text-xs leading-snug">{step}</p>
                  </li>
                ))}
              </ol>
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={onRetry}
                className="w-full py-2.5 rounded-xl bg-red-500/20 border border-red-500/30 text-red-200 text-sm font-semibold flex items-center justify-center gap-2"
              >
                <Camera size={15} />
                Try Again
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────

export function PalmReadingPage({ onBack }: Props) {
  const [phase, setPhase] = useState<Phase>('intro')
  const [camError, setCamError] = useState('')
  const [camDenied, setCamDenied] = useState(false)
  const [scanProgress, setScanProgress] = useState(0)
  const [result, setResult] = useState<PalmResult | null>(null)
  const [expandedLine, setExpandedLine] = useState<number | null>(null)
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment')

  const videoRef  = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const rafRef    = useRef<number>(0)
  const scanProgRef = useRef(0)

  // ── Start camera ──
  const startCamera = useCallback(async (mode: 'user' | 'environment' = facingMode) => {
    try {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(t => t.stop())
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: mode, width: { ideal: 720 }, height: { ideal: 960 } },
        audio: false,
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
      }
      setCamError('')
      setCamDenied(false)
      setPhase('camera')
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : String(e)
      const denied = msg.includes('Permission') || msg.includes('NotAllowed') || msg.includes('NotFoundError')
      if (denied) {
        setCamDenied(true)
        setCamError('')
      } else {
        setCamDenied(false)
        setCamError('Unable to access camera. Please check your device settings.')
      }
    }
  }, [facingMode])

  // ── Overlay animation loop ──
  useEffect(() => {
    if (phase !== 'camera' && phase !== 'scanning') return
    const loop = () => {
      if (canvasRef.current) drawPalmOverlay(canvasRef.current, scanProgRef.current)
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafRef.current)
  }, [phase])

  // ── Cleanup stream on unmount ──
  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach(t => t.stop())
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  // ── Capture + scan ──
  const handleScan = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return
    setPhase('scanning')
    scanProgRef.current = 0

    // Capture a frame to an offscreen canvas for pixel analysis
    const offscreen = document.createElement('canvas')
    offscreen.width = 120
    offscreen.height = 160
    const oc = offscreen.getContext('2d')!
    oc.drawImage(videoRef.current, 0, 0, 120, 160)
    const pixels = oc.getImageData(0, 0, 120, 160).data

    // Create a seed from pixel data
    let seed = 0
    for (let i = 0; i < pixels.length; i += 40) {
      seed = (seed * 31 + pixels[i] + pixels[i + 1] * 3 + pixels[i + 2] * 7) & 0xffffffff
    }
    // Mix in timestamp to ensure uniqueness even with static images
    seed = (seed ^ (Date.now() & 0xffffffff)) >>> 0

    // Animate scan progress 0 → 1 over ~2.5s
    const start = performance.now()
    const duration = 2600
    const animate = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      scanProgRef.current = p
      if (p < 1) {
        requestAnimationFrame(animate)
      } else {
        scanProgRef.current = 0
        setTimeout(() => {
          streamRef.current?.getTracks().forEach(t => t.stop())
          setResult(generateReading(seed))
          setPhase('result')
        }, 300)
      }
    }
    requestAnimationFrame(animate)
  }, [])

  const reset = () => {
    setPhase('intro')
    setResult(null)
    setScanProgress(0)
    scanProgRef.current = 0
    setCamError('')
    setCamDenied(false)
    setExpandedLine(null)
    streamRef.current?.getTracks().forEach(t => t.stop())
  }

  // ─── Render phases ───────────────────────────────────────────────────────────

  return (
    <div className="flex flex-col h-full bg-indigo-950 overflow-hidden">

      {/* Header */}
      <div className="shrink-0 flex items-center gap-3 px-4 pt-12 pb-3 bg-indigo-950/90 backdrop-blur-xl border-b border-white/5 z-30">
        <motion.button whileTap={{ scale: 0.9 }} onClick={phase === 'result' ? reset : onBack}
          className="w-9 h-9 rounded-xl bg-white/8 flex items-center justify-center">
          <ChevronLeft size={20} className="text-white/70" />
        </motion.button>
        <div className="flex-1">
          <p className="text-white font-bold text-base leading-none">Hasta Rekha</p>
          <p className="text-white/40 text-xs mt-0.5">हस्त रेखा • Vedic Palm Reading</p>
        </div>
        <span className="text-2xl">🖐️</span>
      </div>

      <AnimatePresence mode="wait">

        {/* ── INTRO ── */}
        {phase === 'intro' && (
          <motion.div key="intro"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className="flex-1 overflow-y-auto px-5 pt-6 pb-10"
          >
            {/* Hero */}
            <div className="relative rounded-3xl overflow-hidden mb-6 bg-gradient-to-br from-amber-900/40 to-indigo-900/60 border border-amber-400/20 p-6 text-center">
              <div className="absolute inset-0 opacity-10"
                style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(251,146,60,0.5) 0%, transparent 70%)' }} />
              <div className="relative z-10">
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.05, 1] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="text-7xl mb-4 inline-block"
                >🖐️</motion.div>
                <h2 className="text-white text-2xl font-bold mb-2">Hasta Jyotish</h2>
                <p className="text-amber-300/80 text-sm leading-relaxed">
                  The ancient Vedic science of reading destiny through palm lines — practised for over 5,000 years
                </p>
              </div>
            </div>

            {/* What we read */}
            <p className="text-white/40 text-xs font-semibold tracking-widest uppercase mb-3">What We Read</p>
            {[
              { symbol: '💚', name: 'Jeevan Rekha', nameHi: 'जीवन रेखा', desc: 'Vitality, health & life force' },
              { symbol: '❤️', name: 'Hriday Rekha', nameHi: 'हृदय रेखा', desc: 'Love, emotions & relationships' },
              { symbol: '💙', name: 'Mastishk Rekha', nameHi: 'मस्तिष्क रेखा', desc: 'Intellect, creativity & decisions' },
              { symbol: '⭐', name: 'Bhagya Rekha', nameHi: 'भाग्य रेखा', desc: 'Destiny, career & life purpose' },
            ].map(({ symbol, name, nameHi, desc }, i) => (
              <motion.div key={name}
                initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.08 }}
                className="flex items-center gap-3 bg-white/5 border border-white/8 rounded-2xl px-4 py-3 mb-2"
              >
                <span className="text-2xl">{symbol}</span>
                <div className="flex-1">
                  <div className="flex items-baseline gap-1.5">
                    <p className="text-white text-sm font-semibold">{name}</p>
                    <p className="text-white/30 text-xs">{nameHi}</p>
                  </div>
                  <p className="text-white/40 text-xs">{desc}</p>
                </div>
              </motion.div>
            ))}

            {/* Instructions */}
            <div className="mt-5 mb-6 bg-amber-400/8 border border-amber-400/20 rounded-2xl px-4 py-3">
              <p className="text-amber-400 text-xs font-semibold mb-2">📋 For best results</p>
              <div className="space-y-1">
                {[
                  'Hold your right palm flat, fingers together',
                  'Good lighting — natural or bright indoor light',
                  'Keep palm 15–20 cm from the camera',
                  'Ensure all lines from wrist to fingertips are visible',
                ].map(t => (
                  <p key={t} className="text-white/50 text-xs flex items-start gap-1.5">
                    <span className="text-amber-400 mt-0.5">›</span>{t}
                  </p>
                ))}
              </div>
            </div>

            {camDenied && (
              <CameraPermissionGuide onRetry={() => { setCamDenied(false); startCamera() }} />
            )}
            {camError && !camDenied && (
              <div className="mb-4 bg-red-500/10 border border-red-500/30 rounded-2xl px-4 py-3 flex items-start gap-2">
                <ZapOff size={16} className="text-red-400 shrink-0 mt-0.5" />
                <p className="text-red-300 text-xs">{camError}</p>
              </div>
            )}

            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={() => startCamera()}
              className="w-full py-4 rounded-2xl bg-saffron-gradient text-white font-bold text-base shadow-saffron-glow flex items-center justify-center gap-2 mb-3"
            >
              <Camera size={20} />
              Scan My Palm
            </motion.button>

            {/* Demo reading — no camera needed */}
            <motion.button
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                const seed = (Date.now() ^ 0xdeadbeef) >>> 0
                setResult(generateReading(seed))
                setPhase('result')
              }}
              className="w-full py-3.5 rounded-2xl bg-white/6 border border-white/10 text-white/60 font-semibold text-sm flex items-center justify-center gap-2"
            >
              <Sparkles size={16} className="text-amber-400/70" />
              Get Demo Reading (no camera)
            </motion.button>

            <p className="text-center text-white/20 text-xs mt-3">
              Camera permission is used locally; the feed is not uploaded or stored. For entertainment purposes.
            </p>
          </motion.div>
        )}

        {/* ── CAMERA / SCANNING ── */}
        {(phase === 'camera' || phase === 'scanning') && (
          <motion.div key="camera"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="flex-1 flex flex-col relative bg-black"
          >
            {/* Live camera feed */}
            <video
              ref={videoRef}
              playsInline
              muted
              autoPlay
              className="absolute inset-0 w-full h-full object-cover"
              style={{ transform: facingMode === 'user' ? 'scaleX(-1)' : 'none' }}
            />

            {/* Dark vignette overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 pointer-events-none" />

            {/* Canvas overlay (scan guide + animation) */}
            <canvas
              ref={canvasRef}
              className="absolute inset-0 w-full h-full pointer-events-none"
              style={{ width: '100%', height: '100%' }}
              width={400}
              height={560}
            />

            {/* Top controls */}
            <div className="absolute top-4 right-4 flex gap-2 z-20">
              <motion.button whileTap={{ scale: 0.9 }}
                onClick={() => {
                  const next = facingMode === 'environment' ? 'user' : 'environment'
                  setFacingMode(next)
                  startCamera(next)
                }}
                className="w-10 h-10 rounded-full bg-black/50 backdrop-blur flex items-center justify-center"
              >
                <RotateCcw size={18} className="text-white" />
              </motion.button>
            </div>

            {/* Bottom action area */}
            <div className="absolute bottom-0 left-0 right-0 pb-10 pt-4 px-6 flex flex-col items-center gap-4">
              {phase === 'scanning' ? (
                <motion.div
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="bg-black/60 backdrop-blur-xl rounded-2xl px-6 py-3 text-center"
                >
                  <p className="text-amber-400 font-semibold text-sm">Analysing your palm lines…</p>
                  <p className="text-white/40 text-xs mt-0.5">Reading Jeevan, Hriday, Mastishk & Bhagya Rekha</p>
                </motion.div>
              ) : (
                <>
                  <p className="text-white/60 text-xs text-center bg-black/40 backdrop-blur rounded-xl px-3 py-1.5">
                    Align your palm inside the guide, then tap
                  </p>
                  <motion.button
                    whileTap={{ scale: 0.94 }}
                    onClick={handleScan}
                    className="w-20 h-20 rounded-full bg-saffron-gradient shadow-saffron-glow flex flex-col items-center justify-center"
                  >
                    <Sparkles size={22} className="text-white mb-0.5" />
                    <span className="text-white text-[11px] font-bold">READ</span>
                  </motion.button>
                </>
              )}
            </div>
          </motion.div>
        )}

        {/* ── RESULT ── */}
        {phase === 'result' && result && (
          <motion.div key="result"
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            className="flex-1 overflow-y-auto pb-10"
          >
            {/* Hero summary card */}
            <div className="relative mx-4 mt-4 rounded-3xl overflow-hidden p-5 bg-gradient-to-br from-amber-900/50 via-indigo-900/60 to-maroon-900/40 border border-amber-400/25">
              <div className="absolute inset-0 opacity-15"
                style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(251,146,60,0.6) 0%, transparent 60%)' }} />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-3xl">🖐️</div>
                  <div>
                    <p className="text-amber-400 text-xs font-semibold uppercase tracking-widest">Your Reading</p>
                    <p className="text-white text-lg font-bold leading-tight">Hasta Rekha Complete</p>
                  </div>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                    className="ml-auto text-2xl"
                  >✨</motion.div>
                </div>

                <p className="text-white/60 text-sm leading-relaxed mb-4">{result.summary}</p>

                {/* Stats grid */}
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: 'Rashi Influence', value: result.overallRashi, emoji: '⚡' },
                    { label: 'Ruling Planet',   value: result.planetRuler,  emoji: '🪐' },
                    { label: 'Lucky Color',     value: result.luckyColor,   emoji: '🎨' },
                    { label: 'Lucky Day',       value: result.luckyDay.split('—')[0].trim(), emoji: '📅' },
                    { label: 'Lucky Number',    value: `${result.luckyNumber}`,  emoji: '🔢' },
                    { label: 'Element',         value: result.element.split('(')[0].trim(), emoji: '🌿' },
                  ].map(({ label, value, emoji }) => (
                    <div key={label} className="bg-white/8 rounded-xl px-3 py-2">
                      <p className="text-white/30 text-[10px] uppercase tracking-wide">{emoji} {label}</p>
                      <p className="text-white text-xs font-semibold mt-0.5 leading-tight">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Palm lines */}
            <div className="px-4 mt-4 space-y-3">
              <p className="text-white/30 text-xs font-semibold uppercase tracking-widest mb-3">Your Four Lines</p>

              {result.lines.map((line, i) => (
                <motion.div
                  key={line.nameEn}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                  className="bg-white/5 border border-white/8 rounded-2xl overflow-hidden"
                >
                  <button
                    className="w-full px-4 py-3.5 flex items-center gap-3 text-left"
                    onClick={() => setExpandedLine(expandedLine === i ? null : i)}
                  >
                    <span className="text-xl shrink-0">{line.symbol}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-1.5">
                        <p className="text-white text-sm font-semibold">{line.nameEn}</p>
                        <p className="text-white/30 text-[11px]">{line.nameHi}</p>
                      </div>
                      <ScoreBar score={line.score} color={line.color} />
                    </div>
                    <motion.div
                      animate={{ rotate: expandedLine === i ? 180 : 0 }}
                      className="shrink-0 text-white/30"
                    >
                      <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none">
                        <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {expandedLine === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 pt-0 border-t border-white/8">
                          <p className={`text-sm font-semibold ${line.color} mt-3 mb-1.5`}>{line.headline}</p>
                          <p className="text-white/50 text-xs leading-relaxed">{line.detail}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>

            {/* Mantra recommendation */}
            <motion.div
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
              className="mx-4 mt-4 bg-amber-400/8 border border-amber-400/20 rounded-2xl px-4 py-4"
            >
              <p className="text-amber-400 text-xs font-semibold uppercase tracking-widest mb-2">🕉️ Recommended Mantra</p>
              <p className="text-white text-base font-bold leading-relaxed">{result.mantra.split('—')[0].trim()}</p>
              <p className="text-white/40 text-xs mt-1">{result.mantra.split('—')[1]?.trim()}</p>
            </motion.div>

            {/* Scan again */}
            <div className="px-4 mt-5">
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={reset}
                className="w-full py-4 rounded-2xl bg-white/8 border border-white/12 text-white font-semibold text-sm flex items-center justify-center gap-2"
              >
                <RotateCcw size={16} />
                Scan Again
              </motion.button>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  )
}
