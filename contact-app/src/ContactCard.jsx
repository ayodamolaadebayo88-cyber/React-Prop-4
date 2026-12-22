function ContactCard({ contact, onEdit, onDelete }) {
  const { id, fullName, email, phoneNumber, image } = contact

  const fallbackImage = `https://ui-avatars.com/api/?name=${encodeURIComponent(
    fullName
  )}&size=200&background=6c757d&color=fff`

  return (
    <div
      className="card h-100 shadow-sm"
      style={{ borderRadius: '12px', overflow: 'hidden', border: '2px solid #0d6efd' }}
    >
      <div className="card-body text-center">
        <img
          src={image || fallbackImage}
          alt={fullName}
          style={{
            width: '100px',
            height: '100px',
            objectFit: 'cover',
            borderRadius: '50%',
            border: '3px solid #0d6efd',
          }}
          onError={(e) => {
            e.target.onerror = null
            e.target.src = fallbackImage
          }}
          className="mb-3"
        />
        <h5 className="card-title fw-bold" style={{ color: '#0d6efd' }}>
          {fullName}
        </h5>
        <p className="card-text mb-1" style={{ wordBreak: 'break-word' }}>
          ✉️ {email}
        </p>
        <p className="card-text mb-3">📞 {phoneNumber || 'No phone number'}</p>

        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-primary btn-sm flex-fill"
            onClick={() => onEdit(contact)}
          >
            Edit
          </button>
          <button
            className="btn btn-outline-danger btn-sm flex-fill"
            onClick={() => onDelete(id)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}

export default ContactCard