import { GetServerSideProps } from 'next';
import Head from 'next/head';
import { Product } from '@/types/product';
import { promises as fs } from 'fs';
import path from 'path';

interface DashboardProps {
  products: Product[];
  stats: {
    totalProducts: number;
    totalValue: number;
    averagePrice: number;
    featuredCount: number;
  };
}

export default function Dashboard({ products, stats }: DashboardProps) {
  return (
    <>
      <Head>
        <title>Dashboard - E-commerce Store</title>
        <meta name="description" content="Store dashboard and analytics" />
      </Head>

      <div className="container">
        <header className="header">
          <h1>Dashboard</h1>
          <nav className="nav">
            <a href="/">Home</a>
            <a href="/dashboard">Dashboard</a>
            <a href="/admin">Admin</a>
          </nav>
        </header>

        <main className="main">
          <div className="dashboard">
            <h2>Store Statistics</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Total Products</h3>
                <p className="stat-value">{stats.totalProducts}</p>
              </div>
              <div className="stat-card">
                <h3>Total Inventory Value</h3>
                <p className="stat-value">${stats.totalValue.toFixed(2)}</p>
              </div>
              <div className="stat-card">
                <h3>Average Price</h3>
                <p className="stat-value">${stats.averagePrice.toFixed(2)}</p>
              </div>
              <div className="stat-card">
                <h3>Featured Products</h3>
                <p className="stat-value">{stats.featuredCount}</p>
              </div>
            </div>

            <h2>Product Inventory</h2>
            <div className="table-container">
              <table className="product-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Featured</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map(product => (
                    <tr key={product.id}>
                      <td>{product.id}</td>
                      <td>{product.name}</td>
                      <td>{product.category}</td>
                      <td>${product.price.toFixed(2)}</td>
                      <td>{product.stock}</td>
                      <td>{product.featured ? '✓' : '✗'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>

        <footer className="footer">
          <p>© 2025 E-commerce Store. Built by Shreshth Behal</p>
        </footer>
      </div>
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  const dataFilePath = path.join(process.cwd(), 'data', 'products.json');
  const data = await fs.readFile(dataFilePath, 'utf-8');
  const products: Product[] = JSON.parse(data);

  const stats = {
    totalProducts: products.length,
    totalValue: products.reduce((sum, p) => sum + p.price * p.stock, 0),
    averagePrice: products.reduce((sum, p) => sum + p.price, 0) / products.length,
    featuredCount: products.filter(p => p.featured).length,
  };

  return {
    props: {
      products,
      stats,
    },
  };
};
