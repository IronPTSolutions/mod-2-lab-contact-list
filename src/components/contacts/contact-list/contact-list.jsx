import { useEffect, useState } from "react";
import * as ContactsService from "../../../services/contacts-service";
import ContactItem from "../contact-item/contact-item";
import { useReload } from "../../../hooks";

function ContactList({ nameOrLastName }) {
  const [contacts, setContacts] = useState();
  const { reload, toggleReload } = useReload();

  useEffect(() => {
    async function fetch() {
      const contacts = await ContactsService.list(nameOrLastName);
      setContacts(contacts);
    }

    fetch();
  }, [reload, nameOrLastName]);

  const handleDeleteContact = async (id) => {
    await ContactsService.remove(id);
    toggleReload();
  }

  const handleToggleFavContact = async (id, favorite) => {
    await ContactsService.edit(id, { favorite });
    toggleReload();
  }

  if (!contacts) return null;
  else return (
    <div className="accordion" id="contact-list">
      {contacts.map((contact) => (
        <ContactItem 
          key={contact.id} 
          contact={contact} 
          accordionParentId="contact-list" 
          onDelete={() => handleDeleteContact(contact.id)} 
          onToggleFav={() => handleToggleFavContact(contact.id, !contact.favorite)} />
      ))}
    </div>
  )
}

export default ContactList;