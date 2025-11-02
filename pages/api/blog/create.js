import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.NEON_DATABASE_URL);

export default async function handler(req, res) {
  // Add CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight OPTIONS request
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method === 'POST') {
    try {
      const { title, thumbnail_url, link, quote, author, submission_date } = req.body;
      
      await sql`
        INSERT INTO blog_posts (title, thumbnail_url, link, quote, author, submission_date)
        VALUES (${title}, ${thumbnail_url}, ${link}, ${quote}, ${author}, ${submission_date})
      `;
      
      res.status(201).json({ success: true, message: 'Blog created successfully' });
    } catch (error) {
      console.error('Database error:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
