import { NextApiRequest, NextApiResponse } from 'next';

function isAuthenticated(req: NextApiRequest): boolean {
  const adminKey = process.env.ADMIN_KEY || 'changeme';
  const requestKey = req.headers['x-admin-key'];
  return requestKey === adminKey;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }

  if (!isAuthenticated(req)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    const { path } = req.body;

    if (!path) {
      return res.status(400).json({ error: 'Path is required' });
    }

    await res.revalidate(path);
    return res.json({ revalidated: true, path });
  } catch (err) {
    return res.status(500).json({ error: 'Error revalidating' });
  }
}
