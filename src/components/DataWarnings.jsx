import { useEffect, useState } from "react";
import { dataReport } from "../utils/products.js";

// Only shown while you run `npm run dev` (never on the live website).
// Lists mistakes found in the data files so you can fix them quickly.
export default function DataWarnings() {
  const [missingImages, setMissingImages] = useState([]);
  const [open, setOpen] = useState(dataReport.errors.length > 0);

  useEffect(() => {
    const onMissing = (event) =>
      setMissingImages((list) => (list.includes(event.detail) ? list : [...list, event.detail]));
    window.addEventListener("nouran:missing-image", onMissing);
    return () => window.removeEventListener("nouran:missing-image", onMissing);
  }, []);

  const problems = [
    ...dataReport.errors.map((text) => ({ text, level: "error" })),
    ...missingImages.map((src) => ({ text: `Image not found: "${src}". Check the file name and folder.`, level: "error" })),
    ...dataReport.warnings.map((text) => ({ text, level: "warning" })),
  ];
  if (!problems.length) return null;

  return (
    <aside className="data-warnings" aria-label="Data file check">
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open}>
        {problems.length} note{problems.length === 1 ? "" : "s"} about your data files {open ? "▾" : "▸"}
      </button>
      {open && (
        <div className="data-warnings-body">
          <p>Only you see this while running <code>npm run dev</code>. It is never shown on the live website.</p>
          <ul>
            {problems.map((problem, i) => (
              <li key={i} className={problem.level}>
                {problem.text}
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}
