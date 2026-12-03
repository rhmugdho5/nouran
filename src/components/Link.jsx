import { toHref } from "../utils/router.js";

// Use <Link to="/shop"> for pages on this website.
// Full web addresses (https://...) open in a new tab.
export default function Link({ to, children, ...rest }) {
  const href = toHref(to);
  if (/^https?:/.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}
