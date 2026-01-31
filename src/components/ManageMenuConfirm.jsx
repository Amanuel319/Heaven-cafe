import { useEffect } from 'react'

const ManageMenuConfirm = () => {
  useEffect(() => {
    const links = document.querySelectorAll('.delete-btn[data-confirm]')
    const handler = (event) => {
      const message = event.currentTarget.dataset.confirm || 'Are you sure?'
      if (!window.confirm(message)) {
        event.preventDefault()
      }
    }

    links.forEach((link) => link.addEventListener('click', handler))
    return () => links.forEach((link) => link.removeEventListener('click', handler))
  }, [])

  return null
}

export default ManageMenuConfirm
