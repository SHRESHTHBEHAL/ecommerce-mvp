import { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';
import PageShell from '@/components/PageShell';
import { Product } from '@/types/product';
import { promises as fs } from 'fs';
import path from 'path';

interface ProductPageProps {
  product: Product;
}

export default function ProductPage({ product }: ProductPageProps) {
  return (
    <>
      <Head>
        <title>{product.name} - E-commerce Store</title>
        <meta name="description" content={product.description} />
      </Head>

      <PageShell>
        <div className="container">
          <div className="product-detail">
            <div className="product-detail-image">
              <img src={product.image} alt={product.name} />
            </div>
            <div className="product-detail-info">
              <h1>{product.name}</h1>
              <p className="product-detail-category">{product.category}</p>
              <p className="product-detail-price">${product.price.toFixed(2)}</p>
              <p className="product-detail-description">{product.description}</p>
              <p className="product-detail-stock">
                {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
              </p>
              {product.featured && (
                <span className="featured-badge">Featured Product</span>
              )}
              <button className="btn btn-primary">Add to Cart</button>
            </div>
          </div>
        </div>
      </PageShell>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const dataFilePath = path.join(process.cwd(), 'data', 'products.json');
  const data = await fs.readFile(dataFilePath, 'utf-8');
  const products: Product[] = JSON.parse(data);

  const paths = products.map(product => ({
    params: { slug: product.slug },
  }));

  return {
    paths,
    fallback: 'blocking',
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const dataFilePath = path.join(process.cwd(), 'data', 'products.json');
  const data = await fs.readFile(dataFilePath, 'utf-8');
  const products: Product[] = JSON.parse(data);

  const product = products.find(p => p.slug === params?.slug);

  if (!product) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      product,
    },
    revalidate: 60, // ISR: revalidate every 60 seconds
  };
};
