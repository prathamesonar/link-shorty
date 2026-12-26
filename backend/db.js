const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false // REQUIRED for Neon/Render
    },
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000
});

// Test the connection and ensure lookup indexes exist on startup
pool.connect(async (err, client, release) => {
    if (err) {
        return console.error('Error acquiring client', err.stack);
    }
    console.log('Database connected successfully');
    try {
        await client.query('CREATE INDEX IF NOT EXISTS idx_links_created_at ON links (created_at DESC)');
        await client.query('CREATE INDEX IF NOT EXISTS idx_links_short_code ON links (short_code)');
    } catch (indexErr) {
        console.warn('Index initialization skipped:', indexErr.message);
    } finally {
        release();
    }
});

module.exports = pool;