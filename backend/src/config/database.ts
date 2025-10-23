// For development without PostgreSQL, we use mock database
// In production with PostgreSQL, comment out the mock import and uncomment pg Pool

// MOCK DATABASE (for demo without PostgreSQL)
import { mockQuery, getClient as getMockClient } from './mockDatabase';

export const query = mockQuery;
export const getClient = getMockClient;

console.log('⚠️  Using MOCK database (in-memory). For production, use PostgreSQL.');

/*
// REAL DATABASE (uncomment for production with PostgreSQL)
import { Pool } from 'pg';

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME || 'wildapost',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

pool.on('connect', () => {
  console.log('✅ Database connected successfully');
});

pool.on('error', (err) => {
  console.error('❌ Unexpected error on idle client', err);
  process.exit(-1);
});

export const query = async (text: string, params?: any[]) => {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    console.log('Executed query', { text, duration, rows: res.rowCount });
    return res;
  } catch (error) {
    console.error('Query error', { text, error });
    throw error;
  }
};

export const getClient = () => {
  return pool.connect();
};

export default pool;
*/
