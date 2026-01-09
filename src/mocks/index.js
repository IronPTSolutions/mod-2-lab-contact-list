
import { setupWorker } from 'msw/browser';
import { handleList } from './contacts';

const worker = setupWorker(handleList);

export default worker;

