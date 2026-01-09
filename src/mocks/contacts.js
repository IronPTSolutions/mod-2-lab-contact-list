import { http, HttpResponse } from 'msw';
import DefaultContacts from './data/contacts.json';

const baseApiURL = 'https://mycontactslabs.org/api/v1';

const CONTACTS_LS_KEY = 'contacts-db';

const contacts = localStorage.getItem(CONTACTS_LS_KEY) ? JSON.parse(localStorage.getItem(CONTACTS_LS_KEY)) : DefaultContacts;

export const handleList = http.get(`${baseApiURL}/contacts`, () => HttpResponse.json(contacts));
