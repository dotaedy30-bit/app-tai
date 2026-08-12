import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'

interface CarouselProps {
  slides: ReactNode[]
  autoPlayMs?: number
}

export function Carousel({ slides, autoPlayMs = 6000 }: CarouselProps) {
  const [index, setIndex] = useState(0)
  const [dragging, setDragging] = useState(false)
  const startX = useRef(0)
  const offset = useRef(0)
  const count = slides.length

  const go = useCallback(
    (next: number) => {
      setIndex(((next % count) + count) % count)
    },
    [count],
  )

  useEffect(() => {
    if (count <= 1 || dragging) return
    const t = setInterval(() => go(index + 1), autoPlayMs)
    return () => clearInterval(t)
  }, [index, count, dragging, autoPlayMs, go])

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    startX.current = e.clientX
    offset.current = 0
    setDragging(true)
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return
    offset.current = e.clientX - startX.current
    const el = e.currentTarget.querySelector('.carousel__track') as HTMLElement | null
    if (el) el.style.transform = `translateX(calc(-${index * 100}% + ${offset.current}px))`
  }

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return
    setDragging(false)
    const el = e.currentTarget.querySelector('.carousel__track') as HTMLElement | null
    if (el) el.style.transform = ''
    const delta = e.clientX - startX.current
    if (Math.abs(delta) > 48) go(delta < 0 ? index + 1 : index - 1)
  }

  return (
    <div
      className="carousel"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
      style={dragging ? { cursor: 'grabbing' } : undefined}
    >
      <div
        className="carousel__track"
        style={{ transform: `translateX(-${index * 100}%)`, transition: dragging ? 'none' : undefined }}
      >
        {slides}
      </div>
      {count > 1 && (
        <div className="carousel__indicators">
          {slides.map((_, i) => (
            <button
              key={i}
              aria-label={`Slide ${i + 1}`}
              onClick={() => go(i)}
              className={`carousel__indicator ${i === index ? 'carousel__indicator--active' : ''}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
