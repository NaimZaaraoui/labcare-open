import 'dotenv/config';
import mysql from 'mysql2/promise';

async function testConnection() {
  try {
    console.log('DATABASE_URL:', process.env.DATABASE_URL);
    
    if (!process.env.DATABASE_URL) {
      console.error('❌ DATABASE_URL is not set!');
      console.log('Current directory:', process.cwd());
      console.log('Looking for .env file...');
      return;
    }

    const connectionString = process.env.DATABASE_URL;
    console.log('Testing connection with:', connectionString);
    
    const url = new URL(connectionString);
    console.log('Parsed:', {
      host: url.hostname,
      user: url.username,
      password: '***',
      database: url.pathname.slice(1),
      port: parseInt(url.port) || 3306,
    });

    const pool = mysql.createPool({
      host: url.hostname,
      user: url.username,
      password: url.password,
      database: url.pathname.slice(1),
      port: parseInt(url.port) || 3306,
      connectionLimit: 5,
    });

    const connection = await pool.getConnection();
    console.log('✅ Connection successful!');
    
    const [rows] = await connection.query('SELECT 1 as test');
    console.log('✅ Query successful:', rows);
    
    connection.release();
    await pool.end();
  } catch (error) {
    console.error('❌ Connection failed:', error);
  }
}

testConnection();
