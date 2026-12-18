import { Link } from "react-router-dom";
import { useSeo } from "../components/useSeo";
import { useT, useLocalePath } from "../i18n/lang";
import { privacy } from "../content/privacy";
import { terms } from "../content/terms";
import { legal } from "../content/legal";
import { FACTS } from "../content/facts";
import { SITE } from "../site";

const DOCS = { privacy, terms };

// The company's legal details, shown under "Who we are" in both documents.
function CompanyDetails() {
  const t = useT(legal);
  const rows = [
    [t.company, FACTS.legalName],
    [t.tin, FACTS.tin],
    [t.licenceNo, FACTS.licence],
    [t.address, `${FACTS.street}, ${FACTS.city}, Uzbekistan`],
    ["Email", <a key="e" href={`mailto:${SITE.email}`}>{SITE.email}</a>],
    ["Tel.", <a key="p" href={SITE.phoneHref}>{SITE.phone}</a>],
  ];
  return (
    <dl className="legal-company">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

// Privacy policy and terms of use: same layout, content from content/privacy.js and content/terms.js.
export default function LegalPage({ doc }) {
  useSeo(doc);
  const t = useT(DOCS[doc]);
  const lp = useLocalePath();
  return (
    <>
      <section className="page-hero legal-hero">
        <h1 className="fade-up-1">{t.title}</h1>
        <p className="lead fade-up-2">{t.updated}</p>
      </section>
      <section className="section bg-white">
        <article className="legal-doc">
          <p className="legal-intro">{t.intro}</p>
          {t.sections.map((s) => (
            <section key={s.h}>
              <h2>{s.h}</h2>
              {s.list && (
                <ul>
                  {s.list.map((li) => <li key={li}>{li}</li>)}
                </ul>
              )}
              {s.p?.map((p) => <p key={p}>{p}</p>)}
              {s.company && <CompanyDetails />}
              {s.privacyLink && <p><Link to={lp("/privacy")}>{s.privacyLink}</Link></p>}
            </section>
          ))}
        </article>
      </section>
    </>
  );
}
