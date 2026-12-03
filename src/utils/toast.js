// Shows a short message at the bottom of the screen (see components/Toast.jsx).
export function showToast(message) {
  window.dispatchEvent(new CustomEvent("nouran:toast", { detail: message }));
}
