import { useEffect, useRef, useState } from 'react';

export default function FootnotePopover({ number, children, idPrefix = 'footnote', label = 'Footnote' }) {
  const markerRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 16 });
  const markerId = `${idPrefix}-reference-${number}`;
  const popoverId = `${idPrefix}-popover-${number}`;

  function showPopover() {
    const marker = markerRef.current;
    if (!marker) return;

    const rect = marker.getBoundingClientRect();
    const popoverWidth = Math.min(320, window.innerWidth - 32);
    const popoverHeight = Math.min(280, window.innerHeight * 0.5);
    const left = Math.max(16, Math.min(rect.left, window.innerWidth - popoverWidth - 16));
    let top = rect.bottom + 10;
    if (top + popoverHeight > window.innerHeight - 16) {
      top = Math.max(16, rect.top - popoverHeight - 10);
    }

    setPosition({ top, left });
    setIsOpen(true);
  }

  useEffect(() => {
    if (!isPinned) return undefined;

    function closeOnOutsideClick(event) {
      const marker = markerRef.current;
      if (marker && !marker.parentElement.contains(event.target)) {
        setIsPinned(false);
        setIsOpen(false);
      }
    }

    document.addEventListener('pointerdown', closeOnOutsideClick);
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick);
  }, [isPinned]);

  return (
    <span
      className="t-inline-footnote"
      id={markerId}
      onMouseEnter={showPopover}
      onMouseLeave={() => {
        if (!isPinned) setIsOpen(false);
      }}
      onFocus={showPopover}
      onBlur={event => {
        if (!isPinned && !event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
      }}
      onKeyDown={event => {
        if (event.key === 'Escape') {
          setIsPinned(false);
          setIsOpen(false);
        }
      }}
    >
      <button
        ref={markerRef}
        className="t-footnote-marker"
        type="button"
        aria-label={`${label} ${number}`}
        aria-describedby={popoverId}
        aria-controls={popoverId}
        aria-expanded={isOpen}
        onClick={() => {
          if (isPinned) {
            setIsPinned(false);
            setIsOpen(false);
          } else {
            showPopover();
            setIsPinned(true);
          }
        }}
      >
        {number}
      </button>
      <span
        className={`t-footnote-popover${isOpen ? ' is-open' : ''}`}
        id={popoverId}
        role="note"
        style={{ top: position.top, left: position.left }}
        aria-hidden={!isOpen}
      >
        {children}
      </span>
    </span>
  );
}
