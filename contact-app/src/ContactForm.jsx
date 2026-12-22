import { useState, useEffect } from 'react'

const emptyForm = { fullName: '', email: '', phoneNumber: '', image: '' }

function ContactForm({ editingContact, onAdd, onUpdate, onCancel }) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  // Pre-fill the form when a contact is selected for editing
  useEffect(() => {
    if (editingContact) {
      setForm({
        fullName: editingContact.fullName,
        email: editingContact.email,
        phoneNumber: editingContact.phoneNumber,
        image: editingContact.image,
      })
    } else {
      setForm(emptyForm)
    }
    setErrors({})
  }, [editingContact])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const validate = () => {
    const newErrors = {}
    if (!form.fullName.trim()) {
      newErrors.fullName = 'Full name is required.'
    }
    if (!form.email.trim()) {
      newErrors.email = 'Email is required.'
    } else if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      newErrors.email = 'Enter a valid email address.'
    }
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    const contactData = {
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phoneNumber: form.phoneNumber.trim(),
      image: form.image.trim(),
    }

    if (editingContact) {
      onUpdate({ ...contactData, id: editingContact.id })
    } else {
      onAdd(contactData)
    }
    setForm(emptyForm)
  }

  return (
    <div className="card shadow-sm" style={{ borderRadius: '12px' }}>
      <div className="card-body">
        <h5 className="card-title fw-bold mb-3">
          {editingContact ? '✏️ Edit Contact' : '➕ Add a Contact'}
        </h5>

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-2">
            <input
              type="text"
              name="fullName"
              className={`form-control ${errors.fullName ? 'is-invalid' : ''}`}
              placeholder="Full name *"
              value={form.fullName}
              onChange={handleChange}
            />
            {errors.fullName && <div className="invalid-feedback">{errors.fullName}</div>}
          </div>

          <div className="mb-2">
            <input
              type="email"
              name="email"
              className={`form-control ${errors.email ? 'is-invalid' : ''}`}
              placeholder="Email *"
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
          </div>

          <div className="mb-2">
            <input
              type="tel"
              name="phoneNumber"
              className="form-control"
              placeholder="Phone number"
              value={form.phoneNumber}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <input
              type="text"
              name="image"
              className="form-control"
              placeholder="Image URL (optional)"
              value={form.image}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn btn-primary me-2">
            {editingContact ? 'Save Changes' : 'Add Contact'}
          </button>
          {editingContact && (
            <button type="button" className="btn btn-outline-secondary" onClick={onCancel}>
              Cancel
            </button>
          )}
        </form>
      </div>
    </div>
  )
}

export default ContactForm