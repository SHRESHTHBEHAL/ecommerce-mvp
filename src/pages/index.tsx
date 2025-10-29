import { useState } from 'react';
import { GetStaticProps } from 'next';
import Head from 'next/head';
import PageShell from '@/components/PageShell';
import ProductCard from '@/components/ProductCard';
import { Product } from '@/types/product';
import { promises as fs } from 'fs';
import path from 'path';

interface HomeProps {
  products: Product[];
}

export default function Home({ products }: HomeProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Head>
        <title>E-commerce Store - Home</title>
        <meta name="description" content="Browse our amazing product catalog" />
      </Head>

      <PageShell>
        <div className="container">
          <h1 style={{ marginBottom: '30px', color: 'var(--color-secondary)' }}>Welcome to Our Store</h1>
          
          <div className="search-section">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="product-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <p className="no-results">No products found</p>
            )}
          </div>
        </div>
      </PageShell>
    </>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  const dataFilePath = path.join(process.cwd(), 'data', 'products.json');
  const data = await fs.readFile(dataFilePath, 'utf-8');
  const products = JSON.parse(data);

  return {
    props: {
      products,
    },
  };
};
