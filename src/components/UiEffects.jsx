import { useEffect } from 'react'

const UiEffects = () => {
  useEffect(() => {
    const buttons = document.querySelectorAll('.dropdown-btn')
    const buttonHandlers = []

    buttons.forEach((button) => {
      const handler = () => {
        const container = button.nextElementSibling
        if (!container) return
        container.classList.toggle('show')
        if (container.classList.contains('show')) {
          button.innerText = button.innerText.replace('Show More ▼', 'Show Less ▲')
        } else {
          button.innerText = button.innerText.replace('Show Less ▲', 'Show More ▼')
        }
      }
      button.addEventListener('click', handler)
      buttonHandlers.push({ button, handler })
    })

    const anchorHandler = (event) => {
      const targetSelector = event.currentTarget.getAttribute('href')
      if (!targetSelector || !targetSelector.startsWith('#')) return
      const target = document.querySelector(targetSelector)
      if (!target) return
      event.preventDefault()
      window.scrollTo({ top: target.offsetTop - 100, behavior: 'smooth' })
    }
    const anchors = document.querySelectorAll('a[href^="#"]')
    anchors.forEach((anchor) => anchor.addEventListener('click', anchorHandler))

    const scrollHandler = () => {
      const navbar = document.querySelector('.navbar')
      if (!navbar) return
      navbar.style.boxShadow =
        window.scrollY > 10
          ? '0 2px 20px rgba(0,0,0,0.15)'
          : '0 2px 10px rgba(0,0,0,0.1)'
    }
    window.addEventListener('scroll', scrollHandler)

    return () => {
      buttonHandlers.forEach(({ button, handler }) => button.removeEventListener('click', handler))
      anchors.forEach((anchor) => anchor.removeEventListener('click', anchorHandler))
      window.removeEventListener('scroll', scrollHandler)
    }
  }, [])

  return null
}

export default UiEffects
