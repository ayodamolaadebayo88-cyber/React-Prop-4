import { useState, useEffect } from 'react'
import SearchBar from './SearchBar'
import ContactForm from './ContactForm'
import ContactList from './ContactList'

const STORAGE_KEY = 'contacts-v2'

const defaultContacts = [
  {
    id: 1,
    fullName: 'Amaka Okafor',
    email: 'amaka.okafor@gmail.com',
    phoneNumber: '+234 801 234 5678',
    image: 'https://ui-avatars.com/api/?name=Amaka+Okafor&size=200&background=0D8ABC&color=fff',
  },
  {
    id: 2,
    fullName: 'Tunde Bakare',
    email: 'tunde.bakare@gmail.com',
    phoneNumber: '+234 802 345 6789',
    image: 'https://ui-avatars.com/api/?name=Tunde+Bakare&size=200&background=7D3C98&color=fff',
  },
  {
    id: 3,
    fullName: 'Chidi Eze',
    email: 'chidi.eze@gmail.com',
    phoneNumber: '+234 803 456 7890',
    image: 'https://ui-avatars.com/api/?name=Chidi+Eze&size=200&background=1E8449&color=fff',
  },
]

function App() {
  const [contacts, setContacts] = useState([])
  const [loaded, setLoaded] = useState(false)
  const [search, setSearch] = useState('')
  const [sortOrder, setSortOrder] = useState('asc') // 'asc' = A-Z, 'desc' = Z-A
  const [editingContact, setEditingContact] = useState(null)

  // Load contacts from localStorage when the app first starts
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      setContacts(saved ? JSON.parse(saved) : defaultContacts)
    } catch {
      setContacts(defaultContacts)
    }
    setLoaded(true)
  }, [])

  // Save contacts to localStorage whenever the list changes
  useEffect(() => {
    if (loaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts))
    }
  }, [contacts, loaded])

  const addContact = (contact) => {
    setContacts([...contacts, { ...contact, id: Date.now() }])
  }

  const updateContact = (updated) => {
    setContacts(contacts.map((c) => (c.id === updated.id ? updated : c)))
    setEditingContact(null)
  }

  const deleteContact = (id) => {
    setContacts(contacts.filter((c) => c.id !== id))
    if (editingContact && editingContact.id === id) setEditingContact(null)
  }

  // Search by full name, then sort alphabetically
  const visibleContacts = contacts
    .filter((c) => c.fullName.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      const result = a.fullName.localeCompare(b.fullName)
      return sortOrder === 'asc' ? result : -result
    })

  return (
    <div className="container py-4">
      <h1
        className="text-center fw-bold mb-4"
        style={{ color: '#212529', fontWeight: 800 }}
      >
        📇 Contact Manager
      </h1>

      <div className="row g-4 mb-4">
        <div className="col-12 col-lg-5">
          <ContactForm
            editingContact={editingContact}
            onAdd={addContact}
            onUpdate={updateContact}
            onCancel={() => setEditingContact(null)}
          />
        </div>

        <div className="col-12 col-lg-7">
          <SearchBar
            search={search}
            onSearchChange={setSearch}
            sortOrder={sortOrder}
            onSortChange={setSortOrder}
            total={contacts.length}
            shown={visibleContacts.length}
          />
          <ContactList
            contacts={visibleContacts}
            onEdit={setEditingContact}
            onDelete={deleteContact}
          />
        </div>
      </div>
    </div>
  )
}

export default App
