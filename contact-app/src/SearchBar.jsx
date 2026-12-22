function SearchBar({ search, onSearchChange, sortOrder, onSortChange, total, shown }) {
  return (
    <div className="card shadow-sm mb-3" style={{ borderRadius: '12px' }}>
      <div className="card-body">
        <div className="row g-2 align-items-center">
          <div className="col-12 col-md-7">
            <input
              type="text"
              className="form-control"
              placeholder="🔍 Search by full name..."
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
          <div className="col-12 col-md-5">
            <button
              className="btn btn-outline-primary w-100"
              onClick={() => onSortChange(sortOrder === 'asc' ? 'desc' : 'asc')}
            >
              Sort: {sortOrder === 'asc' ? 'A → Z' : 'Z → A'}
            </button>
          </div>
        </div>
        <small className="text-muted d-block mt-2">
          Showing {shown} of {total} contacts
        </small>
      </div>
    </div>
  )
}

export default SearchBar