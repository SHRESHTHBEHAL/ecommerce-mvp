import { NextApiRequest, NextApiResponse } from 'next';
import { promises as fs } from 'fs';
import path from 'path';
import { Product, CreateProductInput } from '@/types/product';

const dataFilePath = path.join(process.cwd(), 'data', 'products.json');

async function readProducts(): Promise<Product[]> {
  const data = await fs.readFile(dataFilePath, 'utf-8');
  return JSON.parse(data);
}

async function writeProducts(products: Product[]): Promise<void> {
  await fs.writeFile(dataFilePath, JSON.stringify(products, null, 2));
}

function isAuthenticated(req: NextApiRequest): boolean {
  const adminKey = process.env.ADMIN_KEY || 'changeme';
  const requestKey = req.headers['x-admin-key'];
  return requestKey === adminKey;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === 'GET') {
    try {
      const products = await readProducts();
      res.status(200).json(products);
    } catch (error) {
      res.status(500).json({ error: 'Failed to read products' });
    }
  } else if (req.method === 'POST') {
    if (!isAuthenticated(req)) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    try {
      const products = await readProducts();
      const newProduct: CreateProductInput = req.body;

      // Generate new ID
      const maxId = products.reduce((max, p) => Math.max(max, parseInt(p.id)), 0);
      const product: Product = {
        id: String(maxId + 1),
        name: newProduct.name,
        slug: newProduct.slug,
        price: newProduct.price,
        description: newProduct.description,
        image: newProduct.image,
        category: newProduct.category,
        stock: newProduct.stock || 0,
        featured: newProduct.featured || false,
      };

      products.push(product);
      await writeProducts(products);

      res.status(201).json(product);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create product' });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
