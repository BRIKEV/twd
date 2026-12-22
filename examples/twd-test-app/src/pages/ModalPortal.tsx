import React, { useState } from 'react';
import { createPortal } from 'react-dom';

/**
 * A list whose Delete buttons open a confirmation modal rendered with
 * createPortal(..., document.body). The modal lives outside the app root, so
 * tests need screenDomGlobal to find it.
 */
const initialItems = ['Item 1', 'Item 2', 'Item 3'];

const ModalPortal: React.FC = () => {
  const [items, setItems] = useState<string[]>(initialItems);
  const [pending, setPending] = useState<string | null>(null);

  const confirmDelete = () => {
    setItems((current) => current.filter((item) => item !== pending));
    setPending(null);
  };

  return (
    <div style={{ maxWidth: 480, margin: '2rem auto', padding: '2rem' }}>
      <h2>Modal Portal</h2>
      <p>
        Deleting an item opens a confirmation modal rendered in a portal on{' '}
        <code>document.body</code>. Use <code>screenDomGlobal</code> to query it.
      </p>

      <ul>
        {items.map((item) => (
          <li key={item}>
            {item}{' '}
            <button type="button" aria-label={`Delete ${item}`} onClick={() => setPending(item)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      {pending !== null &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-portal-title"
            style={{
              position: 'fixed',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(0, 0, 0, 0.4)',
            }}
          >
            <div style={{ background: '#fff', padding: '1.5rem', borderRadius: 8 }}>
              <h3 id="modal-portal-title">Confirm deletion</h3>
              <p>Delete {pending}?</p>
              <button type="button" onClick={() => setPending(null)}>
                Cancel
              </button>{' '}
              <button type="button" onClick={confirmDelete}>
                Yes, delete
              </button>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
};

export default ModalPortal;
