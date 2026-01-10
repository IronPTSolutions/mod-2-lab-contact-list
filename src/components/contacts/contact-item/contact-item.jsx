import { useState } from "react";


function ContactItem({ contact, accordionParentId, onDelete, onToggleFav }) {
  const [open, setOpen] = useState(false);

  const handleDelete = (event) => {
    event.stopPropagation();
    onDelete();
  }

  const handleToggleFav = (event) => {
    event.stopPropagation();
    onToggleFav();
  }

  const handleToggleAccordion = () => setOpen((open) => !open);

  return (
    <div className="accordion-item">
      <h2 className="accordion-header">
        <div className={`accordion-button ${open ? '' : 'collapsed'}`} role="button" aria-expanded={open} onClick={handleToggleAccordion}>
          <div className="d-flex gap-3 w-100 pe-3 flex-wrap position-relative">
            {contact.favorite && (<i className="fa fa-star text-warning position-absolute fs-5" style={{ top: '-5px' }}></i>)}
            <img src={contact.avatar} className="img-fluid rounded-circle" alt={contact.firstName} style={{ maxHeight: '50px' }} />
            <div className="d-flex flex-column align-self-center gap-1 me-auto">
              <h6 className="fw-light mb-0">{contact.firstName} {contact.lastName}</h6>
              <div className="text-muted">{contact.email}</div>
            </div>
            <div className="d-flex gap-2 align-self-center">
              <a className="rounded-circle text-bg-danger p-1" onClick={handleDelete}><i className="fa fa-times fa-fw"></i></a>
              <a className="rounded-circle text-bg-warning p-1" onClick={handleToggleFav}><i className="fa fa-star fa-fw text-white"></i></a>
              <a className="rounded-circle text-bg-secondary p-1" href={`mailto:${contact.email}?Subject=${encodeURI(`Dear ${contact.firstName} ${contact.lastName}`)}`}><i className="fa fa-envelope fa-fw"></i></a>
              <a className="rounded-circle text-bg-success p-1" href={`tel:${contact.phoneNumber}`}><i className="fa fa-phone fa-fw"></i></a>
            </div>
          </div>
        </div>
      </h2>
      
      <div className={`accordion-collapse collapse ${open ? 'show' : ''}`} data-bs-parent={`#${accordionParentId}`}>
        <div className="accordion-body d-flex gap-1 flex-wrap">
          <div><i className="fa fa-phone me-1 fa-fw text-secondary"></i> {contact.phoneNumber}</div>
          <div><i className="fa fa-envelope me-1 fa-fw text-secondary"></i> {contact.email}</div>
          {contact.dateOfBirth && (<div><i className="fa fa-birthday-cake me-1 fa-fw text-secondary"></i> {contact.dateOfBirth}</div>)}
          {contact.categories && (<div><i className="fa fa-tags me-1 fa-fw text-secondary"></i> {contact.categories?.map((category) => (<span key={category} className="badge text-bg-success me-1">{category}</span>))}</div>)}
        </div>
      </div>
    </div>
  )
}

export default ContactItem;