import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import worker from './mocks';
import './index.css';
import App from './App.jsx';

worker.start()
  .then(() => {
    createRoot(document.getElementById('root')).render(
      <StrictMode>
        <App />
      </StrictMode>,
    )
  })
  .catch((error) => console.error(error));
