import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Spin } from 'antd';
import ProductSection from '../components/product/ProductSection';
import { getProductsByCategoryApi } from '../util/api';

const CategoryPage = () => {
  const { category } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await getProductsByCategoryApi(category);
        if (res?.DT) {
          setProducts(res.DT);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    if (category) fetchProducts();
  }, [category]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <ProductSection
        title={`Danh Mục: ${category}`}
        products={products}
        loading={loading}
      />
    </div>
  );
};

export default CategoryPage;
