import { useEffect } from 'react'

const OrdersModal = () => {
  useEffect(() => {
    const modal = document.getElementById('screenshotModal')
    const modalImg = document.getElementById('modalImg')
    const closeBtn = modal?.querySelector('.close')
    const screenshots = document.querySelectorAll('img.screenshot')

    const openModal = (event) => {
      if (!modal || !modalImg) return
      modalImg.src = event.currentTarget.src
      modal.style.display = 'flex'
      modal.style.justifyContent = 'center'
      modal.style.alignItems = 'center'
    }

    const closeModal = () => {
      if (!modal) return
      modal.style.display = 'none'
    }

    screenshots.forEach((img) => img.addEventListener('click', openModal))
    closeBtn?.addEventListener('click', closeModal)

    return () => {
      screenshots.forEach((img) => img.removeEventListener('click', openModal))
      closeBtn?.removeEventListener('click', closeModal)
    }
  }, [])

  return null
}

export default OrdersModal
