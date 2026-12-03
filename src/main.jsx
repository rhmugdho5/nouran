import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { CartProvider } from "./utils/cart.jsx";
import { dataReport } from "./utils/products.js";
import "./styles/global.css";

// Mistakes in the data files are listed in the browser console (F12).
const { errors, warnings } = dataReport;
if (errors.length || warnings.length) {
  console.groupCollapsed(`NOURAN data check: ${errors.length} error(s), ${warnings.length} note(s)`);
  errors.forEach((text) => console.error(text));
  warnings.forEach((text) => console.warn(text));
  console.groupEnd();
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CartProvider>
      <App />
    </CartProvider>
  </StrictMode>,
);
