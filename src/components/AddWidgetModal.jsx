import React, { useState, useEffect } from 'react';
import useStore from '../store';

export default function AddWidgetModal({ categoryId, onClose }) {
  const addWidget = useStore(state => state.addWidget);
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  function handleClose() {
    setName('');
    setText('');
    onClose();
  }

  function handleOverlayClick(e) {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  }

  function handleEscapeKey(e) {
    if (e.key === 'Escape') {
      handleClose();
    }
  }

  async function submit(e) {
    e.preventDefault();
    
    if (!name.trim()) {
      alert('Widget name required hai!');
      return;
    }

    if (!text.trim()) {
      alert('Widget text required hai!');
      return;
    }

    setIsLoading(true);
    
    try {
      const newWidget = {
        id: `widget_${Date.now()}`,
        name: name.trim(),
        text: text.trim(),
        type: 'text',
        createdAt: new Date().toISOString()
      };

      addWidget(categoryId, newWidget);
      handleClose();

    } catch (error) {
      console.error('Error adding widget:', error);
      alert('Widget add karne me error aaya, try again!');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    document.addEventListener('keydown', handleEscapeKey);
    return () => document.removeEventListener('keydown', handleEscapeKey);
  }, []);

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(2,6,23,0.4)',
        zIndex: 1000
      }}
      onClick={handleOverlayClick}
      role="dialog"
      aria-labelledby="modal-title"
      aria-modal="true"
    >
      <form 
        onSubmit={submit} 
        style={{
          background: 'white',
          padding: 24,
          borderRadius: 12,
          width: 400,
          maxWidth: '90vw',
          boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
        }}
        onClick={e => e.stopPropagation()}
      >
        <h3 id="modal-title" style={{ marginBottom: 20, color: '#1f2937' }}>
          Add New Widget
        </h3>
        
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', marginBottom: 6, fontWeight: '500' }}>
            Widget Name *
          </label>
          <input 
            value={name} 
            onChange={e => setName(e.target.value)} 
            placeholder="Enter widget name"
            style={{
              width: '100%',
              padding: 10,
              borderRadius: 8,
              border: '2px solid #e5e7eb',
              fontSize: 14,
              outline: 'none',
              transition: 'border-color 0.2s'
            }}
            onFocus={e => e.target.style.borderColor = '#3b82f6'}
            onBlur={e => e.target.style.borderColor = '#e5e7eb'}
            disabled={isLoading}
          />
        </div>
        
        <div style={{ marginBottom: 20 }}>
          <label style={{ display: 'block', marginBottom: 6, fontWeight: '500' }}>
            Widget Text *
          </label>
          <textarea 
            value={text} 
            onChange={e => setText(e.target.value)} 
            placeholder="Enter widget content or description"
            rows={4}
            style={{
              width: '100%',
              padding: 10,
              borderRadius: 8,
              border: '2px solid #e5e7eb',
              fontSize: 14,
              outline: 'none',
              transition: 'border-color 0.2s',
              resize: 'vertical',
              fontFamily: 'inherit'
            }}
            onFocus={e => e.target.style.borderColor = '#3b82f6'}
            onBlur={e => e.target.style.borderColor = '#e5e7eb'}
            disabled={isLoading}
          />
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
          <button 
            type="button" 
            onClick={handleClose} 
            style={{
              padding: '8px 16px',
              borderRadius: 6,
              border: '1px solid #d1d5db',
              background: 'white',
              cursor: 'pointer',
              fontSize: 14
            }}
            disabled={isLoading}
          >
            Cancel
          </button>
          <button 
            type="submit" 
            style={{
              padding: '8px 20px',
              borderRadius: 6,
              border: 'none',
              background: isLoading ? '#9ca3af' : '#3b82f6',
              color: 'white',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              fontSize: 14,
              fontWeight: '500',
              transition: 'background-color 0.2s'
            }}
            disabled={isLoading}
          >
            {isLoading ? 'Adding...' : 'Add Widget'}
          </button>
        </div>
        
        <p style={{ fontSize: 12, color: '#6b7280', marginTop: 12, textAlign: 'center' }}>
          Widget will be created with your custom text content
        </p>
      </form>
    </div>
  );
}