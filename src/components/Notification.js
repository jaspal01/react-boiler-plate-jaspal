import React from 'react';
import '../styles/Notification.css';

export function Notification({ type, message }) {
  if (!message) return null;

  return (
    <div className={`notification notification-${type}`}>
      {message}
    </div>
  );
}
