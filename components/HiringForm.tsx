'use client';

import { useState, type FormEvent } from 'react';

export default function HiringForm({ whatsapp }: { whatsapp: string }) {
  const [applicationUrl, setApplicationUrl] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const preferredLocation = data.get('Preferred job location');
    if (preferredLocation !== 'Nagpur' && preferredLocation !== 'Pune') return;

    const message = [
      'Hello Sarvatra Security Services, I would like to apply for a security job.',
      '',
      ...Array.from(data.entries(), ([label, value]) => `${label}: ${String(value).trim() || 'Not specified'}`),
    ].join('\n');
    const url = new URL(whatsapp);
    url.searchParams.set('text', message);
    setApplicationUrl(url.toString());
    window.open(url.toString(), '_blank', 'noopener,noreferrer');
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          Full name
          <input name="Name" required autoComplete="name" placeholder="Your full name" maxLength={100} />
        </label>
        <label>
          Mobile number
          <input name="Mobile number" required type="tel" inputMode="tel" autoComplete="tel" placeholder="Enter your mobile number" pattern="[+]?[0-9]{10,15}" title="Enter 10 to 15 digits, optionally starting with +." />
        </label>
        <label>
          Current location
          <input name="Current location" required autoComplete="address-level2" placeholder="City or area where you live" maxLength={150} />
        </label>
        <label>
          Preferred job location
          <select name="Preferred job location" required defaultValue="">
            <option value="" disabled>Select job location</option>
            <option value="Nagpur">Nagpur</option>
            <option value="Pune">Pune</option>
          </select>
        </label>
        <label className="wide">
          Remarks (optional)
          <textarea name="Remarks" rows={4} maxLength={1000} placeholder="Experience, availability, or anything else you would like to share" />
        </label>
      </div>
      <button type="submit" className="button gold">Apply on WhatsApp <span aria-hidden="true">↗</span></button>
      {applicationUrl && (
        <div role="status" className="form-status">
          <p>Your application is ready. Review the message and tap Send in WhatsApp.</p>
          <a className="text-link" href={applicationUrl} target="_blank" rel="noreferrer">Open application in WhatsApp ↗</a>
        </div>
      )}
    </form>
  );
}
