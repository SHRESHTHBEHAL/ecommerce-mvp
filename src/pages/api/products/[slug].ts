import { NextApiRequest, NextApiResponse } from 'next';
import { promises as fs } from 'fs';
import path from 'path';
import { Product, UpdateProductInput } from '@/types/product';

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
  const { slug } = req.query;
  
  if (req.method === 'GET') {
    try {
      const products = await readProducts();
      const product = products.find(p => p.slug === slug || p.id === slug);

      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }

      res.status(200).json(product);
    } catch (error) {
      res.status(500).json({ error: 'Failed to read product' });
    }
  } else if (req.method === 'PUT') {
    if (!isAuthenticated(req)) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    try {
      const updates: UpdateProductInput = req.body;
      const products = await readProducts();
      const index = products.findIndex(p => p.id === slug || p.slug === slug);

      if (index === -1) {
        return res.status(404).json({ error: 'Product not found' });
      }

      const updatedProduct = { ...products[index], ...updates };
      products[index] = updatedProduct;
      await writeProducts(products);

      // Trigger ISR revalidation for the product page
      try {
        await res.revalidate(`/products/${updatedProduct.slug}`);
        console.log(`✓ Revalidated /products/${updatedProduct.slug}`);
      } catch (revalidateError) {
        console.error('Revalidation failed:', revalidateError);
      }

      res.status(200).json(updatedProduct);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update product' });
    }
  } else {
    res.setHeader('Allow', ['GET', 'PUT']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
