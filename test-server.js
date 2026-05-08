// Quick test to see if server can start
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config({ path: './server/.env' });

const app = express();

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));

app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Test server is running' });
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`✅ Test server running on port ${PORT}`);
  console.log(`🔗 http://localhost:${PORT}/api/health`);
});
