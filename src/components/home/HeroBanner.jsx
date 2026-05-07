import { useState, useEffect } from 'react'
import { bannerSlides } from '../../mock/data'

export default function HeroBanner() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const t = setInterval(() => {
      setCurrent(c => (c + 1) % bannerSlides.length)
    }, 5000)
    return () => clearInterval(t)
  }, [])

  const prev = () => setCurrent(c => (c - 1 + bannerSlides.length) % bannerSlides.length)
  const next = () => setCurrent(c => (c + 1) % bannerSlides.length)
  const slide = bannerSlides[current]

  return (
    <div
      className="relative overflow-hidden rounded-xl mx-4 mt-4"
      style={{
        background: 'linear-gradient(135deg, #5b4fcf 0%, #1e1b6e 60%, #12123a 100%)',
        minHeight: 140,
      }}
    >
      {/* 装饰性光晕 */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 w-32 h-32 rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #fff 0%, transparent 70%)' }} />
      <div className="absolute right-24 top-4 w-20 h-20 rounded-full opacity-5"
        style={{ background: 'radial-gradient(circle, #fff 0%, transparent 70%)' }} />

      {/* 内容 */}
      <div className="relative px-8 py-6 pr-24">
        <span className="inline-block text-[11px] font-semibold tracking-widest text-white/60 mb-2 border border-white/20 px-2 py-0.5 rounded">
          {slide.tag}
        </span>
        <h1 className="text-xl font-bold text-white mb-2 leading-snug">
          {slide.title}
        </h1>
        <p className="text-[13px] text-white/65 leading-relaxed max-w-md">
          {slide.desc}
        </p>
      </div>

      {/* 左右箭头 */}
      <button
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-white/50 hover:text-white hover:bg-white/15 transition-all text-sm"
      >
        ‹
      </button>
      <button
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-white/50 hover:text-white hover:bg-white/15 transition-all text-sm"
      >
        ›
      </button>

      {/* 分页点 */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
        {bannerSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className="rounded-full transition-all"
            style={{
              width: i === current ? 16 : 5,
              height: 5,
              backgroundColor: i === current ? '#fff' : 'rgba(255,255,255,0.35)',
            }}
          />
        ))}
      </div>
    </div>
  )
}
