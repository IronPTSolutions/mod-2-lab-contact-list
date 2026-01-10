import { http, HttpResponse } from 'msw';
import DefaultContacts from './data/contacts.json';

const baseApiURL = import.meta.env.VITE_API_BASE_URL;

const CONTACTS_LS_KEY = 'contacts-db';

let contacts = localStorage.getItem(CONTACTS_LS_KEY) ? JSON.parse(localStorage.getItem(CONTACTS_LS_KEY)) : DefaultContacts;

const storeContacts = () => localStorage.setItem(CONTACTS_LS_KEY, JSON.stringify(contacts));

export const handleList = http.get(`${baseApiURL}/contacts`, ({ request }) => {
  const url = new URL(request.url)
  const name = url.searchParams.get('name');

  let filteredContacts = contacts;
  if (name && name !== '') {
    filteredContacts = contacts.filter(({ firstName, lastName }) =>
      firstName.toLowerCase().includes(name) || lastName.toLowerCase().includes(name)
    );
  }

  const sortedContacts = filteredContacts.toSorted((a, b) => {
    if (a.favorite !== b.favorite) return b.favorite - a.favorite;
    return a.firstName.localeCompare(b.firstName);
  });

  return HttpResponse.json(sortedContacts);
});

export const handleDelete = http.delete(`${baseApiURL}/contacts/:id`, ({ params }) => {
  const { id } = params;
  contacts = contacts.filter((contact) => contact.id !== id);
  storeContacts();
  return HttpResponse.json({}, { status: 204 })
});

export const handleEdit = http.patch(`${baseApiURL}/contacts/:id`, async ({ params, request }) => {
  const { id } = params;
  const contactEditData = await request.clone().json();
  let editedContact;
  contacts = contacts.map((contact) => {
    if (contact.id === id) {
      contact = { ...contact, ...contactEditData }
      editedContact = contact;
    }
    return contact;
  });
  storeContacts();
  return HttpResponse.json(editedContact)
});

export const handleCreate = http.post(`${baseApiURL}/contacts`, async ({ request }) => {
  const contact = await request.clone().json();
  contact.id = self.crypto.randomUUID();
  contact.email = contact.email.trim().toLowerCase();
  contact.avatar = `https://i.pravatar.cc/150?u=${contact.email}`;
  contact.favorite = false;
  contacts.push(contact);
  storeContacts();
  return HttpResponse.json(contact, { status: 201 });
});
