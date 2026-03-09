export type RecordItem = {
  recordId: number;
  department: string;
  region: string;
  processingTimeMs: number;
  errorRate: number;
  throughput: number;
  customerSatisfaction: number;
  status: string;
  date: string;
};

const records: RecordItem[] = [
  { recordId: 1001, department: 'Support', region: 'West', processingTimeMs: 380, errorRate: 0.02, throughput: 124, customerSatisfaction: 4.4, status: 'healthy', date: '2026-03-01' },
  { recordId: 1002, department: 'Support', region: 'West', processingTimeMs: 620, errorRate: 0.08, throughput: 91, customerSatisfaction: 3.7, status: 'warning', date: '2026-03-02' },
  { recordId: 1003, department: 'Finance', region: 'Central', processingTimeMs: 290, errorRate: 0.01, throughput: 160, customerSatisfaction: 4.8, status: 'healthy', date: '2026-03-02' },
  { recordId: 1004, department: 'Finance', region: 'East', processingTimeMs: 710, errorRate: 0.11, throughput: 88, customerSatisfaction: 3.2, status: 'critical', date: '2026-03-03' },
  { recordId: 1005, department: 'Operations', region: 'East', processingTimeMs: 340, errorRate: 0.03, throughput: 133, customerSatisfaction: 4.3, status: 'healthy', date: '2026-03-03' },
  { recordId: 1006, department: 'Operations', region: 'South', processingTimeMs: 355, errorRate: 0.02, throughput: 141, customerSatisfaction: 4.5, status: 'healthy', date: '2026-03-04' },
  { recordId: 1007, department: 'Sales', region: 'West', processingTimeMs: 420, errorRate: 0.04, throughput: 129, customerSatisfaction: 4.1, status: 'healthy', date: '2026-03-04' },
  { recordId: 1008, department: 'Sales', region: 'Central', processingTimeMs: 810, errorRate: 0.12, throughput: 76, customerSatisfaction: 3.1, status: 'critical', date: '2026-03-05' },
  { recordId: 1009, department: 'Support', region: 'South', processingTimeMs: 395, errorRate: 0.03, throughput: 121, customerSatisfaction: 4.2, status: 'healthy', date: '2026-03-05' },
  { recordId: 1010, department: 'Operations', region: 'West', processingTimeMs: 360, errorRate: 0.02, throughput: 148, customerSatisfaction: 4.6, status: 'healthy', date: '2026-03-06' }
];

export function getRecords() {
  return records;
}

export function getMetrics() {
  const total = records.length;
  const avgProcessingTime = Math.round(records.reduce((s, r) => s + r.processingTimeMs, 0) / total);
  const avgErrorRate = Number((records.reduce((s, r) => s + r.errorRate, 0) / total).toFixed(3));
  const totalThroughput = records.reduce((s, r) => s + r.throughput, 0);
  const avgCsat = Number((records.reduce((s, r) => s + r.customerSatisfaction, 0) / total).toFixed(2));

  return { totalRecords: total, avgProcessingTime, avgErrorRate, totalThroughput, avgCsat };
}

export function getAnomalies() {
  return records.filter(r => r.processingTimeMs > 600 || r.errorRate >= 0.08 || r.status === 'critical');
}

export function getInsights() {
  const metrics = getMetrics();
  const anomalies = getAnomalies();
  return [
    `Average processing time is ${metrics.avgProcessingTime}ms across ${metrics.totalRecords} records.`,
    `${anomalies.length} records were flagged for elevated latency, error rate, or critical status.`,
    `Customer satisfaction remains stable at ${metrics.avgCsat}/5, but East and Central regions need operational review.`
  ];
}

export function getRecommendations() {
  return [
    'Prioritize root-cause analysis for Finance East and Sales Central due to high latency and elevated error rates.',
    'Introduce validation rules before downstream processing to reduce repeat failures.',
    'Enable scheduled executive summaries so stakeholders receive actionable trend reports automatically.'
  ];
}
