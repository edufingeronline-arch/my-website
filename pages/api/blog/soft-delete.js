import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.NEON_DATABASE_URL);

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'PUT, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method === 'PUT') {
    try {
      const { id } = req.body;

      if (!id) {
        return res.status(400).json({ success: false, error: 'Blog ID is required' });
      }

      await sql`
        UPDATE blog_posts 
        SET deleted_at = NOW()
        WHERE id = ${id}
      `;
      
      res.status(200).json({ success: true, message: 'Blog moved to trash successfully' });
    } catch (error) {
      console.error('Database error:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
