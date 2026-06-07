import { useEffect } from 'react'

export function useScrollAnimations() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.1 }
    )

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])
}

export function useCounterAnimation() {
  useEffect(() => {
    const counters = document.querySelectorAll<HTMLElement>('.counter')
    const speed = 200

    counters.forEach(counter => {
      const updateCount = () => {
        const target = +(counter.getAttribute('data-target') ?? 0)
        const count = +(counter.innerText)
        const inc = target / speed

        if (count < target) {
          counter.innerText = String(Math.ceil(count + inc))
          setTimeout(updateCount, 15)
        } else {
          counter.innerText = String(target)
        }
      }

      const obs = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          updateCount()
          obs.unobserve(counter)
        }
      }, { threshold: 0.5 })

      obs.observe(counter)
    })
  }, [])
}
