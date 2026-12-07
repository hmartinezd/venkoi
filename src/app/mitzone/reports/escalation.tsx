'use client';

import {useId, useState} from 'react';
import {confirmedDestination} from './escalation-destinations';
import css from './reports.module.css';

export function Escalation() {
  const id = useId();
  const [channel, setChannel] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const destination = confirmedDestination(channel, confirmed);
  return <details className={css.escalation} onToggle={(e) => {
    if (!e.currentTarget.open) {
      setChannel('');
      setConfirmed(false);
    }
  }}>
    <summary>Prepare external escalation</summary>
    <p><strong>If a child is in immediate danger, contact local emergency services now.</strong> Do not wait for an online form.</p>
    <p>Use this for a real suspected child sexual exploitation case, not an internal test. Confirm which reporting process applies to Mitzone and the case; do not infer jurisdiction from a profile or from the reviewer’s location.</p>
    <label htmlFor={id}>Which reporting channel applies?</label>
    <select id={id} value={channel} onChange={(e) => {
      setChannel(e.target.value);
      setConfirmed(false);
    }}>
      <option value="">Choose a channel</option>
      <option value="us">United States · NCMEC/CyberTipline provider portal</option>
      <option value="other">Other jurisdiction · find a national hotline</option>
    </select>
    {channel === 'us' ? <p>Use Mitzone’s registered provider account if applicable. If the provider account is not set up, check NCMEC’s provider instructions promptly; do not assume the public form meets provider obligations.</p> : null}
    {channel === 'other' ? <p>The directory is for suspected child sexual abuse material; the directory itself does not take reports. For other concerns or an unclear jurisdiction, verify the appropriate local authority before sharing details.</p> : null}
    <p>Have the facts, incident time and time zone, relevant account or content references, and a work contact ready if requested. Keep case information in the private queue until you have verified the recipient. Do not copy or forward suspected material by email.</p>
    {channel ? <label className={css.acknowledge}>
      <input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} />
      I confirmed this is a real case and this is the appropriate reporting channel.
    </label> : null}
    {destination ? <a className={css.external} href={destination.href} target="_blank" rel="noopener noreferrer">{destination.label} (new tab)</a> : null}
    <p>Opening the channel sends no report, adds no case data to the link, and does not mark the case as reported. Submit only in the verified official channel and keep its reference privately.</p>
  </details>;
}
