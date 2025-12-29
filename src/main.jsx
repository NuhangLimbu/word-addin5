import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Start the app - Office.js will load when in Word
const startApp = () => {
  const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}

// If Office.js is available, wait for it
if (window.Office) {
  Office.onReady(() => {
    console.log('Office.js ready');
    startApp();
  });
} else {
  console.log('Running in browser (Office.js will load in Word)');
  startApp();
}