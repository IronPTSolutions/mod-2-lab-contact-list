import axios from 'axios';

const http = axios.create({
  baseURL: 'https://mycontactslabs.org/api/v1'
})

http.interceptors.response.use(
  ({ data }) => data,
  (error) => Promise.reject(error)
);

export const list = () => http.get('/contacts');

export const create = (contact) => http.post('/contacts', contact);

export const edit = (id, contact) => http.patch(`/contacts/${id}`, contact);

export const remove = (id) => http.delete(`/contacts/${id}`);
