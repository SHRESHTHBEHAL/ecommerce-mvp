import { promises as fs } from 'fs';
import path from 'path';
import Link from 'next/link';

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  description: string;
  image: string;
  category: string;
  stock: number;
  featured: boolean;
}

async function getRecommendations(): Promise<Product[]> {
  const dataFilePath = path.join(process.cwd(), 'data', 'products.json');
  const data = await fs.readFile(dataFilePath, 'utf-8');
  const products: Product[] = JSON.parse(data);
  return products.slice(0, 3);
}

export default async function RecommendationsPage() {
  const recommendations = await getRecommendations();

  return (
    <div className="container">
      <header className="header">
        <h1>Recommended Products</h1>
        <nav className="nav">
          <Link href="/">Home</Link>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/admin">Admin</Link>
          <Link href="/recommendations">Recommendations</Link>
        </nav>
      </header>

      <main className="main">
        <p style={{ marginBottom: '30px', color: '#7f8c8d' }}>
          Check out these hand-picked products just for you!
        </p>
        
        <div className="product-grid">
          {recommendations.map((product) => (
            <div key={product.id} className="product-card">
              <Link href={`/products/${product.slug}`}>
                <div className="product-image-container">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="product-image"
                  />
                  {product.featured && (
                    <span className="featured-badge">Featured</span>
                  )}
                </div>
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-category">{product.category}</p>
                  <p className="product-price">${product.price.toFixed(2)}</p>
                  <p className="product-stock">
                    {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </main>

      <footer className="footer">
        <p>© 2025 E-commerce Store. Built with App Router (Server Components)</p>
      </footer>
    </div>
  );
}
