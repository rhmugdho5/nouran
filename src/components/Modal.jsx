import { useEffect, useRef } from "react";

// A pop-up window used by Quick view and the image zoom.
// Escape or a click outside closes it; keyboard focus stays inside.
export default function Modal({ label, onClose, className = "", children }) {
  const boxRef = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const previousFocus = document.activeElement;
    const box = boxRef.current;
    const focusable = () =>
      [...box.querySelectorAll("a[href], button:not([disabled]), select, input, textarea")].filter(
        (el) => el.offsetParent !== null,
      );
    focusable()[0]?.focus();

    function onKeyDown(event) {
      if (event.key === "Escape") closeRef.current();
      if (event.key !== "Tab") return;
      const items = focusable();
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    document.body.classList.add("no-scroll");
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("no-scroll");
      if (previousFocus && document.contains(previousFocus)) previousFocus.focus();
    };
  }, []);

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className={`modal ${className}`.trim()} role="dialog" aria-modal="true" aria-label={label} ref={boxRef}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        {children}
      </div>
    </div>
  );
}
