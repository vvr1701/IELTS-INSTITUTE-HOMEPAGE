import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Reveal-on-scroll initializer (runs immediately and on load)
function initReveal(){
  if (typeof window === 'undefined') return;
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('is-revealed');
        obs.unobserve(e.target);
      }
    })
  },{threshold:0.12});
  document.querySelectorAll('.reveal-on-scroll').forEach(el=>obs.observe(el));
}

if (document.readyState === 'complete' || document.readyState === 'interactive') {
  setTimeout(initReveal, 10);
} else {
  window.addEventListener('DOMContentLoaded', initReveal);
}
