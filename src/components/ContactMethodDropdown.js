"use client";

import { useState, useRef, useEffect } from 'react';

const options = [
  { value: 'WhatsApp', label: 'WhatsApp' },
  { value: 'Phone Call', label: 'Phone Call' },
];

export default function ContactMethodDropdown() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const ref = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      {/* Hidden native input so FormSubmit picks up the value */}
      <input
        type="hidden"
        name="contact_method"
        value={selected?.value ?? ''}
        required
      />

      {/* Trigger button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        style={{
          width: '100%',
          padding: '1rem',
          borderRadius: '12px',
          background: '#fff',
          border: open
            ? '1px solid var(--secondary)'
            : '1px solid var(--border-light)',
          color: selected ? 'var(--text-main)' : 'var(--text-muted)',
          fontFamily: 'inherit',
          fontSize: 'inherit',
          textAlign: 'left',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          outline: 'none',
          transition: 'border-color 0.25s ease',
        }}
      >
        <span>{selected ? selected.label : 'Select an option'}</span>

        {/* Chevron */}
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          style={{
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.25s ease',
            flexShrink: 0,
            marginLeft: '0.75rem',
          }}
        >
          <path
            d="M4 6l4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Dropdown panel */}
      <div
        style={{
          position: 'absolute',
          top: 'calc(100% + 6px)',
          left: 0,
          width: '100%',
          borderRadius: '12px',
          background: 'rgba(255, 255, 255, 0.98)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid var(--border-light)',
          boxShadow: '0 12px 40px rgba(37, 99, 235, 0.12)',
          overflow: 'hidden',
          zIndex: 50,
          opacity: open ? 1 : 0,
          transform: open ? 'translateY(0)' : 'translateY(-8px)',
          pointerEvents: open ? 'auto' : 'none',
          transition: 'opacity 0.2s ease, transform 0.2s ease',
        }}
      >
        {options.map((opt) => {
          const isActive = selected?.value === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => {
                setSelected(opt);
                setOpen(false);
              }}
              style={{
                width: '100%',
                padding: '0.85rem 1rem',
                background: isActive
                  ? 'rgba(37, 99, 235, 0.15)'
                  : 'transparent',
                border: 'none',
                color: isActive ? 'var(--secondary)' : 'var(--text-main)',
                fontFamily: 'inherit',
                fontSize: 'inherit',
                textAlign: 'left',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                transition: 'background 0.15s ease',
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.background = 'rgba(37, 99, 235, 0.06)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = isActive
                  ? 'rgba(37, 99, 235, 0.15)'
                  : 'transparent';
              }}
            >
              {/* Check icon for selected */}
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                style={{
                  opacity: isActive ? 1 : 0,
                  flexShrink: 0,
                }}
              >
                <path
                  d="M2 7.5L5.5 11L12 3"
                  stroke="var(--secondary)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
