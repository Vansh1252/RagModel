import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

// Usage: npm run make-admin -- you@example.com  (register that account in the app first)
async function makeAdmin() {
  const email = process.argv[2]?.toLowerCase();
  if (!email) throw new Error('Usage: npm run make-admin -- you@example.com');

  const pool = new Pool({ connectionString: process.env['DATABASE_URL'] });
  try {
    const { rowCount } = await pool.query("UPDATE users SET role = 'admin' WHERE email = $1", [email]);
    if (!rowCount) throw new Error(`No account for ${email}. Register it in the app first.`);
    console.log(`${email} is now an admin. Log in again to get admin access.`);
  } finally {
    await pool.end();
  }
}

makeAdmin().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
