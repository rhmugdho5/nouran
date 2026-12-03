import Link from "./Link.jsx";

export default function SectionHeading({ title, linkTo, linkText }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {linkTo && (
        <Link to={linkTo} className="text-link">
          {linkText}
        </Link>
      )}
    </div>
  );
}
