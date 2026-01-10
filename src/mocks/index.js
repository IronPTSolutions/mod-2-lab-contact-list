
import { setupWorker } from 'msw/browser';
import * as ContactsHandlers from './contacts';

const worker = setupWorker(...Object.values(ContactsHandlers));

export default worker;

