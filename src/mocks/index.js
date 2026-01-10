
import { setupWorker } from 'msw/browser';
import * as ContactsHandlers from './contacts';
import * as AuthHandlers from './auth';

const worker = setupWorker(
  ...Object.values(ContactsHandlers),
  ...Object.values(AuthHandlers),
);

export default worker;

