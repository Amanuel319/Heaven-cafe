import { createRoot } from 'react-dom/client'
import ReservationForm from './components/ReservationForm.jsx'
import UiEffects from './components/UiEffects.jsx'
import OrdersModal from './components/OrdersModal.jsx'
import ManageMenuConfirm from './components/ManageMenuConfirm.jsx'

const mountComponent = (rootId, Component, props = {}) => {
  const root = document.getElementById(rootId)
  if (!root || !Component) return
  createRoot(root).render(<Component {...props} />)
}

const mountAll = () => {
  mountComponent('reservation-root', ReservationForm)
  mountComponent('ui-effects-root', UiEffects)
  mountComponent('admin-orders-react-root', OrdersModal)
  mountComponent('manage-menu-react-root', ManageMenuConfirm)
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountAll)
} else {
  mountAll()
}
