'use client';

import { useState, type MouseEvent } from 'react';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import publicStyles from '@/components/growth/PublicPage.module.css';
import styles from './Sprint.module.css';

const steps = [
  {
    label: 'Tenant intake',
    action: 'Log the tenant request',
    status: 'Request logged. Waiting for owner approval.',
    record: 'Unit 204 reported water under the kitchen sink. The property manager flagged the request for same-day review.',
  },
  {
    label: 'Owner approval',
    action: 'Record owner approval',
    status: 'Owner approval recorded. Ready to dispatch.',
    record: 'The owner approved replacing the leaking drain seal and testing the sink.',
  },
  {
    label: 'Contractor dispatch',
    action: 'Dispatch the work order',
    status: 'Work order assigned. Waiting for repair notes.',
    record: 'The manager assigned a plumber and shared the appointment window with the tenant.',
  },
  {
    label: 'Documented completion',
    action: 'Save the repair notes',
    status: 'Repair closed. The work order now has a complete record.',
    record: 'The plumber replaced the seal, ran water for five minutes, and found no further leaks. The manager reviewed the notes and closed the request.',
  },
] as const;

const formatTime = new Intl.DateTimeFormat(undefined, { timeStyle: 'medium' });

export default function MaintenanceWorkflowDemo() {
  const [recordedAt, setRecordedAt] = useState<string[]>([]);
  const nextStep = steps[recordedAt.length];
  const previousStep = steps[recordedAt.length - 1];
  const ActionIcon = nextStep ? ArrowRight : RotateCcw;

  function advance(event: MouseEvent<HTMLButtonElement>) {
    if (event.detail > 1) return;
    const timestamp = new Date().toISOString();
    setRecordedAt((current) => current.length === steps.length ? [] : [...current, timestamp]);
  }

  return (
    <div className={`${publicStyles.card} ${styles.demo}`}>
      <h3>Leaking kitchen sink</h3>
      <p role="status">{previousStep?.status ?? 'Ready to log the tenant’s report.'}</p>
      <button type="button" className={publicStyles.secondary} onClick={advance}>
        {nextStep?.action ?? 'Reset demo'}<ActionIcon aria-hidden="true" />
      </button>
      <ol className={styles.demoLog} role="list" aria-label="Sample work order">
        {steps.map(({ label, record }, index) => {
          const timestamp = recordedAt[index];
          return (
            <li key={label} aria-current={index === recordedAt.length ? 'step' : undefined}>
              <div className={styles.demoStep}>
                <strong>{label}</strong>
                {timestamp && (
                  <time dateTime={timestamp}><Check aria-hidden="true" />{formatTime.format(new Date(timestamp))}</time>
                )}
              </div>
              {timestamp && <p>{record}</p>}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
