import React, { useEffect, useRef, useState } from 'react';

const TOAST_DURATION_MS = 1000;

/**
 * Minimal auto-dismissing toast example rendered inline with local state and
 * setTimeout (no portal, no network requests).
 *
 * Used to demonstrate waiting for transient UI to appear with findBy* and
 * disappear with twd.waitFor() instead of fixed waits.
 */
const Toast: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const timerRef = useRef<number | null>(null);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearTimer();
    };
  }, []);

  const handleSave = () => {
    clearTimer();
    setVisible(true);
    timerRef.current = window.setTimeout(() => {
      setVisible(false);
      timerRef.current = null;
    }, TOAST_DURATION_MS);
  };

  const handleDismiss = () => {
    clearTimer();
    setVisible(false);
  };

  return (
    <div style={{ maxWidth: 480, margin: '2rem auto', padding: '2rem' }}>
      <h2>Toast</h2>
      <p>
        Shows an inline notification for 1 second after saving, or closes
        immediately when dismissed.
      </p>

      <button type="button" onClick={handleSave}>
        Save
      </button>

      {visible && (
        <div
          role="status"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            marginTop: '1rem',
            padding: '0.75rem 1rem',
            borderRadius: '0.375rem',
            backgroundColor: '#1f2937',
            color: '#f9fafb',
          }}
        >
          <span>Changes saved</span>
          <button type="button" onClick={handleDismiss}>
            Dismiss
          </button>
        </div>
      )}
    </div>
  );
};

export default Toast;
