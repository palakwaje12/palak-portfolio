
import { useEffect, useRef } from 'react'

type Star = {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  alpha: number
}

type Burst = {
  x: number
  y: number
  radius: number
  life: number
}

const constellationbg = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')

    if (!canvas || !ctx) return

    let animationId = 0
    let width = 0
    let height = 0
    let stars: Star[] = []
    let bursts: Burst[] = []

    const mouse = { x: -1000, y: -1000 }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      width = window.innerWidth
      height = window.innerHeight

      canvas.width = width * dpr
      canvas.height = height * dpr

      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.min(
        100,
        Math.max(35, Math.floor((width * height) / 14000))
      )

      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.5 + 0.3,
      }))
    }

    const handleMouseMove = (event: MouseEvent) => {
      mouse.x = event.clientX
      mouse.y = event.clientY
    }

    const handleMouseLeave = () => {
      mouse.x = -1000
      mouse.y = -1000
    }

    const handleClick = (event: MouseEvent) => {
      bursts.push({
        x: event.clientX,
        y: event.clientY,
        radius: 0,
        life: 1,
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height)

      const currentSection = document
  .elementFromPoint(width / 2, height / 2)
  ?.closest('[data-constellation-theme]')

const theme = currentSection?.getAttribute(
  'data-constellation-theme'
)

const themeColors: Record<string, string> = {
  dark: '167, 139, 250',
  warm: '189, 102, 82',
}

const starColor = themeColors[theme || 'dark']

      // Move and draw stars
      stars.forEach((star) => {
        star.x += star.vx
        star.y += star.vy

        if (star.x < 0 || star.x > width) star.vx *= -1
        if (star.y < 0 || star.y > height) star.vy *= -1

        // Mouse interaction
        const dx = mouse.x - star.x
        const dy = mouse.y - star.y
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance < 120 && distance > 0) {
          const force = (120 - distance) / 120

          star.x -= (dx / distance) * force * 0.6
          star.y -= (dy / distance) * force * 0.6
        }

        // Draw connections
        stars.forEach((other) => {
          const ox = other.x - star.x
          const oy = other.y - star.y
          const dist = Math.sqrt(ox * ox + oy * oy)

          if (dist < 115) {
            ctx.beginPath()
            ctx.strokeStyle = `rgba(${starColor}, ${
              (1 - dist / 115) * 0.2
            })`
            ctx.lineWidth = 0.7
            ctx.moveTo(star.x, star.y)
            ctx.lineTo(other.x, other.y)
            ctx.stroke()
          }
        })

        // Draw star
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${starColor}, ${star.alpha})`
        ctx.fill()
      })

      bursts.forEach((burst) => {
  burst.radius += 2.5
  burst.life -= 0.025

  // Three expanding ripple rings
  ;[0, 18, 36].forEach((offset) => {
    const ringRadius = Math.max(0, burst.radius - offset)

    ctx.beginPath()
    ctx.arc(
      burst.x,
      burst.y,
      ringRadius,
      0,
      Math.PI * 2
    )

    ctx.strokeStyle = `rgba(${starColor}, ${
      burst.life * (1 - offset / 55)
    })`

    ctx.lineWidth = 1.2
    ctx.stroke()
  })
})

      bursts = bursts.filter((burst) => burst.life > 0)

      animationId = requestAnimationFrame(animate)
    }

    resize()
    animate()

    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseleave', handleMouseLeave)
    window.addEventListener('click', handleClick)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('click', handleClick)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  )
}

export default constellationbg
