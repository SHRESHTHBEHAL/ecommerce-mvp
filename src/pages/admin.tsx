import { useState, useEffect } from 'react';
import Head from 'next/head';
import PageShell from '@/components/PageShell';
import ProductForm from '@/components/ProductForm';
import { Product, CreateProductInput } from '@/types/product';

export default function Admin() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authKey, setAuthKey] = useState('');

  const adminKey = process.env.NEXT_PUBLIC_ADMIN_KEY || 'changeme';

  useEffect(() => {
    if (isAuthenticated) {
      fetchProducts();
    }
  }, [isAuthenticated]);

  const handleLogin = () => {
    if (authKey === adminKey) {
      setIsAuthenticated(true);
      setMessage('');
    } else {
      setMessage('Invalid admin key');
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products');
      const data = await response.json();
      setProducts(data);
      setLoading(false);
    } catch (error) {
      setMessage('Error loading products');
      setLoading(false);
    }
  };

  const handleCreate = async (productData: CreateProductInput) => {
    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminKey,
        },
        body: JSON.stringify(productData),
      });

      if (response.ok) {
        setMessage('Product created successfully!');
        setShowForm(false);
        fetchProducts();
      } else {
        const error = await response.json();
        setMessage(`Error: ${error.error}`);
      }
    } catch (error) {
      setMessage('Error creating product');
    }
  };

  const handleUpdate = async (productData: CreateProductInput) => {
    if (!editingProduct) return;

    try {
      const response = await fetch(`/api/products/${editingProduct.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminKey,
        },
        body: JSON.stringify(productData),
      });

      if (response.ok) {
        setMessage('Product updated successfully!');
        setEditingProduct(null);
        setShowForm(false);
        fetchProducts();
      } else {
        const error = await response.json();
        setMessage(`Error: ${error.error}`);
      }
    } catch (error) {
      setMessage('Error updating product');
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleCancel = () => {
    setEditingProduct(null);
    setShowForm(false);
  };

  if (!isAuthenticated) {
    return (
      <>
        <Head>
          <title>Admin Login - E-commerce Store</title>
          <meta name="description" content="Admin authentication" />
        </Head>

        <PageShell>
          <div className="admin-login">
            <h2>Admin Authentication Required</h2>
            <p style={{ 
              color: '#7f8c8d', 
              marginBottom: '20px', 
              padding: '15px', 
              backgroundColor: '#f8f9fa', 
              borderRadius: '6px',
              border: '1px solid #e1e8ed'
            }}>
              <strong>Demo Mode:</strong> Use password "<strong>changeme</strong>" to access the admin panel
            </p>
            {message && <div className="message error">{message}</div>}
            <div className="login-form">
              <label htmlFor="authKey">Enter Admin Key:</label>
              <input
                type="password"
                id="authKey"
                value={authKey}
                onChange={(e) => setAuthKey(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                placeholder="Admin key"
                className="admin-key-input"
              />
              <button onClick={handleLogin} className="btn btn-primary">
                Login
              </button>
            </div>
          </div>
        </PageShell>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>Admin Panel - E-commerce Store</title>
        <meta name="description" content="Manage your products" />
      </Head>

      <PageShell>
        <div className="container">
          <div className="admin-section">
            <div className="admin-header">
              <h1 style={{ color: 'var(--color-secondary)' }}>Product Management</h1>
              {!showForm && (
                <button
                  className="btn btn-primary"
                  onClick={() => setShowForm(true)}
                >
                  Add New Product
                </button>
              )}
            </div>

            {message && (
              <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
                {message}
              </div>
            )}

            {showForm && (
              <div className="form-section">
                <h3>{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
                <ProductForm
                  product={editingProduct || undefined}
                  onSubmit={editingProduct ? handleUpdate : handleCreate}
                  onCancel={handleCancel}
                />
              </div>
            )}

            <div className="products-list">
              <h3>Existing Products</h3>
              {loading ? (
                <p>Loading...</p>
              ) : (
                <div className="table-container">
                  <table className="product-table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Slug</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map(product => (
                        <tr key={product.id}>
                          <td>{product.id}</td>
                          <td>{product.name}</td>
                          <td>{product.slug}</td>
                          <td>${product.price.toFixed(2)}</td>
                          <td>{product.stock}</td>
                          <td>
                            <button
                              className="btn btn-small"
                              onClick={() => handleEdit(product)}
                            >
                              Edit
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </PageShell>
    </>
  );
}
