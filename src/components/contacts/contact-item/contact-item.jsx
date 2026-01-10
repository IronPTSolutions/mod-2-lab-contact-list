

function ContactItem({ contact, accordionParentId, onDelete, onToggleFav }) {

  const handleDelete = (event) => {
    event.stopPropagation();
    onDelete();
  }

  const handleToggleFav = (event) => {
    event.stopPropagation();
    onToggleFav();
  }

  return (
    <div className="accordion-item">
      <h2 className="accordion-header">
        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target={`#collapse-${contact.id}`} aria-expanded="false" aria-controls={`collapse-${contact.id}`}>
          <div className="d-flex gap-3 w-100 pe-3 flex-wrap position-relative">
            {contact.favorite && (<i className="fa fa-star text-warning position-absolute fs-5" style={{ top: '-5px' }}></i>)}
            <img src={contact.avatar} className="img-fluid rounded-circle" alt={contact.name} style={{ maxHeight: '50px' }} />
            <div className="d-flex flex-column align-self-center gap-1 me-auto">
              <h6 className="fw-light mb-0">{contact.firstName} {contact.lastName}</h6>
              <div className="text-muted">{contact.email}</div>
            </div>
            <div className="d-flex gap-2 align-self-center">
              <a className="rounded-circle text-bg-danger p-1" onClick={handleDelete}><i className="fa fa-times fa-fw"></i></a>
              <a className="rounded-circle text-bg-warning p-1" onClick={handleToggleFav}><i className="fa fa-star fa-fw text-white"></i></a>
              <a className="rounded-circle text-bg-secondary p-1"><i className="fa fa-envelope fa-fw"></i></a>
              <a className="rounded-circle text-bg-success p-1"><i className="fa fa-phone fa-fw"></i></a>
            </div>
          </div>
        </button>
      </h2>
      
      <div id={`collapse-${contact.id}`} className="accordion-collapse collapse" data-bs-parent={`#${accordionParentId}`}>
        <div className="accordion-body d-flex gap-1 flex-wrap">
          <div><i className="fa fa-phone me-1 fa-fw text-secondary"></i> {contact.phoneNumber}</div>
          <div><i className="fa fa-envelope me-1 fa-fw text-secondary"></i> {contact.email}</div>
          <div><i className="fa fa-birthday-cake me-1 fa-fw text-secondary"></i> {contact.dateOfBirth}</div>
          <div><i className="fa fa-tags me-1 fa-fw text-secondary"></i> {contact.categories.map((category) => (<span key={category} className="badge text-bg-success me-1">{category}</span>))}</div>
        </div>
      </div>
    </div>
  )
}

export default ContactItem;