import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.NEON_DATABASE_URL);

export default async function handler(req, res) {
  // Add CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'PUT, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight OPTIONS request
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method === 'PUT') {
    try {
      const { id, title, thumbnail_url, link, quote, author, submission_date } = req.body;

      if (!id) {
        return res.status(400).json({ success: false, error: 'Blog ID is required' });
      }

      await sql`
        UPDATE blog_posts 
        SET 
          title = ${title},
          thumbnail_url = ${thumbnail_url},
          link = ${link},
          quote = ${quote},
          author = ${author},
          submission_date = ${submission_date}
        WHERE id = ${id}
      `;
      
      res.status(200).json({ success: true, message: 'Blog updated successfully' });
    } catch (error) {
      console.error('Database error:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
