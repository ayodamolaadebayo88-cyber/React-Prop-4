import ContactCard from './ContactCard'

function ContactList({ contacts, onEdit, onDelete }) {
  if (contacts.length === 0) {
    return <p className="text-center text-muted fs-5 mt-4">No contacts found.</p>
  }

  return (
    <div className="row g-3">
      {contacts.map((contact) => (
        <div className="col-12 col-md-6" key={contact.id}>
          <ContactCard contact={contact} onEdit={onEdit} onDelete={onDelete} />
        </div>
      ))}
    </div>
  )
}

export default ContactList