import { useState } from 'react'

const ReservationForm = () => {
  const rootEl = document.getElementById('reservation-root')
  const isLoggedIn = rootEl?.dataset.isLoggedIn === 'true'
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    people: '',
    date_time: ''
  })

  const formStyle = {
    maxWidth: '500px',
    margin: '0 auto',
    background: 'white',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
  }

  const buttonStyle = {
    width: '100%',
    padding: '12px',
    background: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontWeight: 600
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    if (!isLoggedIn) {
      event.preventDefault()
      alert('You must log in to reserve a table!')
      window.location.href = 'login.php'
      return
    }

    const phone = form.phone.trim()
    if (phone === '') {
      event.preventDefault()
      alert('Phone number is required.')
      return
    }

    if (!/^[0-9]+$/.test(phone)) {
      event.preventDefault()
      alert('Phone number must contain only numbers.')
      return
    }

    if (phone.length !== 10) {
      event.preventDefault()
      alert('Phone number must be exactly 10 digits.')
    }
  }

  return (
    <form
      id="reservationForm"
      action="reservations.php"
      method="POST"
      style={formStyle}
      onSubmit={handleSubmit}
    >
      <input
        type="text"
        name="name"
        placeholder="Your Name"
        required
        value={form.name}
        onChange={handleChange}
      />
      <input
        type="email"
        name="email"
        placeholder="Your Email"
        required
        value={form.email}
        onChange={handleChange}
      />
      <input
        type="text"
        name="phone"
        id="phone"
        placeholder="Phone Number"
        required
        value={form.phone}
        onChange={handleChange}
      />
      <input
        type="number"
        name="people"
        placeholder="Number of People"
        required
        min="1"
        value={form.people}
        onChange={handleChange}
      />
      <input
        type="datetime-local"
        name="date_time"
        required
        value={form.date_time}
        onChange={handleChange}
      />
      <button type="submit" id="reserveBtn" style={buttonStyle}>
        Reserve Table
      </button>
    </form>
  )
}

export default ReservationForm
