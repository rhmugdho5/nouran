import { policies } from "../data/policies.js";
import FormattedText from "../components/FormattedText.jsx";
import { usePageMeta } from "../utils/seo.js";
import NotFoundPage from "./NotFoundPage.jsx";

export default function PolicyPage({ policyKey }) {
  const policy = Object.prototype.hasOwnProperty.call(policies, policyKey) ? policies[policyKey] : null;
  usePageMeta(policy ? policy.title : "Page not found");
  if (!policy) return <NotFoundPage />;
  return (
    <section className="section">
      <div className="wrap narrow">
        <h1>{policy.title}</h1>
        <FormattedText text={policy.content} />
      </div>
    </section>
  );
}
