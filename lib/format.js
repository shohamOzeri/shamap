import React from 'react';

// Plain text where *text* is shown bold, so editors can use bold in simple text fields.
export function formatText(text) {
  if (typeof text !== 'string') return text;
  return text.split(/\*([^*\n]+)\*/g).map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part));
}
