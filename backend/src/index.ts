import express from 'express';
import cors from 'cors';
import { getAnomalies, getInsights, getMetrics, getRecommendations, getRecords } from './services/dataService';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'ai-data-processing-backend' });
});

app.get('/api/records', (_req, res) => res.json(getRecords()));
app.get('/api/metrics', (_req, res) => res.json(getMetrics()));
app.get('/api/anomalies', (_req, res) => res.json(getAnomalies()));
app.get('/api/insights', (_req, res) => res.json(getInsights()));
app.get('/api/recommendations', (_req, res) => res.json(getRecommendations()));

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});
