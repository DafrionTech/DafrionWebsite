'use strict';
const form = document.querySelector('#contact-form');
const statusMessage = document.querySelector('#contact-status');
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  statusMessage.textContent = 'Sending your message…';
  const data = Object.fromEntries(new FormData(form));
  try {
    const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    if (!response.ok) throw new Error('Delivery failed');
    statusMessage.textContent = 'Thank you. Your message has been sent.';
    form.reset();
  } catch {
    statusMessage.textContent = 'We could not send your message. Please try again later.';
  } finally { button.disabled = false; }
});
