import authRouter from './auth.js';
import mediaRouter from './media.js';
import express from 'express';
import cors from 'cors';
import {supabase } from './lib/supabase.js';
const app = express();

const PORT = 4000;

app.use(
  cors({
    origin: 'http://localhost:5173',
  }),
);

app.use(express.json());
app.use('/api/auth', authRouter);
app.use('/api/media', mediaRouter);
app.get('/api/health', async (_req, res) => {
  try {
    const { error } = await supabase
      .from('lifeos_connection_test')
      .select('*')
      .limit(1);

    if (error) {
      return res.status(500).json({
        status: 'error',
        service: 'LifeOS API',
        supabase: 'offline',
        message: error.message,
      });
    }

    return res.json({
      status: 'ok',
      service: 'LifeOS API',
      supabase: 'online',
    });
  } catch (error) {
    return res.status(500).json({
      status: 'error',
      service: 'LifeOS API',
      supabase: 'offline',
      message:
        error instanceof Error
          ? error.message
          : 'Unknown error',
    });
  }
});
app.listen(PORT, () => {
  console.log(
    `LifeOS API running at http://localhost:${PORT}`,
  );
});
