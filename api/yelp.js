export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const { term, location, radius, limit } = req.query;

  try {
    const params = new URLSearchParams({ term, location, radius: radius || '40000', limit: limit || '50', sort_by: 'review_count' });
    const response = await fetch(`https://api.yelp.com/v3/businesses/search?${params}`, {
      headers: { 'Authorization': `Bearer ${process.env.YELP_API_KEY}` }
    });
    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
