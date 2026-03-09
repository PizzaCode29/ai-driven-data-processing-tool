import { useMemo } from 'react';

const metrics = [
  { label: 'Records Processed', value: '10,240' },
  { label: 'Avg Processing Time', value: '468ms' },
  { label: 'Error Rate', value: '4.8%' },
  { label: 'Insight Confidence', value: '92%' }
];

const anomalies = [
  'Finance East latency spike detected',
  'Sales Central error rate breached threshold',
  'Support West throughput decline observed'
];

const recommendations = [
  'Review Finance East workflow handoff and queue time',
  'Tighten validation on Sales Central ingest path',
  'Schedule automated executive summaries every morning'
];

export function App() {
  const trend = useMemo(() => [52, 61, 58, 70, 74, 68, 82], []);

  return (
    <div className="page">
      <aside className="sidebar">
        <div className="brand">AI Data Ops</div>
        <nav>
          <a>Overview</a>
          <a>Processing</a>
          <a>Anomalies</a>
          <a>Insights</a>
          <a>Reports</a>
        </nav>
      </aside>
      <main className="main">
        <header className="hero">
          <div>
            <h1>AI-Driven Data Processing Tool</h1>
            <p>Process business data, detect risks, and generate grounded insights for faster decision-making.</p>
          </div>
          <button>Generate Report</button>
        </header>

        <section className="metrics-grid">
          {metrics.map((item) => (
            <div className="card" key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </section>

        <section className="content-grid">
          <div className="panel large">
            <h2>Weekly Insight Trend</h2>
            <div className="sparkline">
              {trend.map((v, i) => (
                <div key={i} className="bar" style={{ height: `${v * 1.5}px` }} />
              ))}
            </div>
          </div>
          <div className="panel">
            <h2>Active Anomalies</h2>
            <ul>
              {anomalies.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </section>

        <section className="panel">
          <h2>Recommended Actions</h2>
          <ul>
            {recommendations.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
      </main>
    </div>
  );
}
