const companies = [
  { name: 'Splunk', logo: 'https://assets.21st.dev/42nd/studio/d633f896391e40d16f3731acc05895e074dcdc974fa5eaf5beaec19043b9aebc/assets/splunk.svg', href: 'https://axiom.co/compare-to/splunk', description: 'Same query power. Modern infrastructure. No renewal-cycle math.' },
  { name: 'Datadog', logo: 'https://assets.21st.dev/42nd/studio/d633f896391e40d16f3731acc05895e074dcdc974fa5eaf5beaec19043b9aebc/assets/datadog.svg', href: 'https://axiom.co/compare-to/datadog', description: 'One dial across every signal. No per-host, no Standard Indexing SKU.' },
  { name: 'ClickHouse', logo: 'https://assets.21st.dev/42nd/studio/d633f896391e40d16f3731acc05895e074dcdc974fa5eaf5beaec19043b9aebc/assets/clickhouse.svg', href: 'https://axiom.co/compare-to/clickhouse', description: 'A managed data platform, not a query engine you assemble.' },
  { name: 'Elastic', logo: 'https://assets.21st.dev/42nd/studio/d633f896391e40d16f3731acc05895e074dcdc974fa5eaf5beaec19043b9aebc/assets/elastic.svg', href: 'https://axiom.co/compare-to/elastic', description: 'Columnar storage for observability volumes. No cluster to run.' },
];
function ComparisonCard({ company }) {
  return <a className="comparison-card" href={company.href}>
    <div className="card-top">
      <img src={company.logo} alt="" />
      <svg className="arrow" width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M.5 9 8.82.68M9 5.25V.5H4.25" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </div>
    <div className="card-copy"><p className="company-name">{company.name}</p><p className="description">{company.description}</p></div>
  </a>;
}
export default function App() {
  return <main><section className="compare-section" aria-labelledby="compare-heading">
    <div className="section-inner">
      <div className="intro"><h2 id="compare-heading">Compare Axiom with</h2><p>See how Axiom compares to leading observability platforms across performance, pricing, scalability, and ease of operation.</p></div>
      <div className="comparison-grid">{companies.map(company => <ComparisonCard key={company.name} company={company} />)}</div>
    </div>
  </section></main>;
}
