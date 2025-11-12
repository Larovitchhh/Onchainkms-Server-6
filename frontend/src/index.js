// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';

// Tailwind y estilos base
import './index.css';

// Si quieres que style-guide vaya después, quítalo ahora mientras revertimos
// import './styles/style-guide.css';

import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

reportWebVitals();
