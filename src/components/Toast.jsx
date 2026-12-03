import { useEffect, useState } from "react";

// Short message at the bottom of the screen, e.g. "Added to your cart".
export default function Toast() {
  const [message, setMessage] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let timer;
    function onToast(event) {
      setMessage(event.detail);
      setVisible(true);
      clearTimeout(timer);
      timer = setTimeout(() => setVisible(false), 2600);
    }
    window.addEventListener("nouran:toast", onToast);
    return () => {
      window.removeEventListener("nouran:toast", onToast);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className={visible ? "toast is-visible" : "toast"} role="status" aria-live="polite">
      {message}
    </div>
  );
}
