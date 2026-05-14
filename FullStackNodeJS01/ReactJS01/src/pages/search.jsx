import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Spin, Button, Checkbox, InputNumber, Row, Col, Select, Radio } from 'antd';
import ProductCard from '../components/product/ProductCard';
import { searchAndFilterProductsApi } from '../util/api';

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter states
  const [keyword, setKeyword] = useState(searchParams.get('keyword') || '');
  const [selectedBrands, setSelectedBrands] = useState(
    searchParams.get('brand') ? [searchParams.get('brand')] : []
  );
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('category') || ''
  );
  const [priceRange, setPriceRange] = useState([0, 200]);
  const [filters, setFilters] = useState({
    isNew: searchParams.get('isNew') === 'true',
    isBestSeller: searchParams.get('isBestSeller') === 'true',
    isPromotion: searchParams.get('isPromotion') === 'true',
  });
  const [sortBy, setSortBy] = useState(searchParams.get('sortBy') || 'newest');

  useEffect(() => {
    fetchProducts();
  }, [keyword, selectedBrands, selectedCategory, priceRange, filters, sortBy]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const params = {
        keyword,
        brand: selectedBrands.length > 0 ? selectedBrands[0] : undefined,
        category: selectedCategory || undefined,
        minPrice: priceRange[0],
        maxPrice: priceRange[1],
        isNew: filters.isNew,
        isBestSeller: filters.isBestSeller,
        isPromotion: filters.isPromotion,
        sortBy,
      };

      // Remove undefined values
      Object.keys(params).forEach(
        key => params[key] === undefined && delete params[key]
      );

      const res = await searchAndFilterProductsApi(params);
      if (res?.DT) {
        setProducts(res.DT);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBrandChange = (brand) => {
    setSelectedBrands(
      selectedBrands.includes(brand)
        ? selectedBrands.filter(b => b !== brand)
        : [brand]
    );
  };

  const handleFilterChange = (filterName) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: !prev[filterName]
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-2">Tìm Kiếm Sản Phẩm</h1>
        {keyword && <p className="text-gray-600 mb-8">Kết quả tìm kiếm cho: <span className="font-bold">{keyword}</span></p>}

        <Row gutter={[24, 24]}>
          {/* Sidebar - Filters */}
          <Col xs={24} md={6}>
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24 max-h-96 overflow-y-auto">
              <h3 className="text-xl font-bold mb-6">Bộ Lọc</h3>

              {/* Brand Filter */}
              <div className="mb-6 pb-6 border-b">
                <h4 className="font-bold mb-3">Hãng</h4>
                <Checkbox.Group
                  options={[
                    { label: 'Nike', value: 'Nike' },
                    { label: 'Adidas', value: 'Adidas' },
                  ]}
                  value={selectedBrands}
                  onChange={(vals) => setSelectedBrands(vals)}
                />
              </div>

              {/* Category Filter */}
              <div className="mb-6 pb-6 border-b">
                <h4 className="font-bold mb-3">Danh Mục</h4>
                <Select
                  placeholder="Chọn danh mục"
                  value={selectedCategory || undefined}
                  onChange={setSelectedCategory}
                  className="w-full"
                  allowClear
                  options={[
                    { label: 'Running', value: 'Running' },
                    { label: 'Basketball', value: 'Basketball' },
                    { label: 'Casual', value: 'Casual' },
                    { label: 'Soccer', value: 'Soccer' },
                  ]}
                />
              </div>

              {/* Price Filter */}
              <div className="mb-6 pb-6 border-b">
                <h4 className="font-bold mb-3">Giá</h4>
                <div className="flex gap-2 items-center">
                  <InputNumber
                    min={0}
                    max={priceRange[1]}
                    value={priceRange[0]}
                    onChange={(val) => setPriceRange([val || 0, priceRange[1]])}
                    size="small"
                  />
                  <span>-</span>
                  <InputNumber
                    min={priceRange[0]}
                    max={500}
                    value={priceRange[1]}
                    onChange={(val) => setPriceRange([priceRange[0], val || 200])}
                    size="small"
                  />
                </div>
              </div>

              {/* Special Filters */}
              <div className="mb-6 pb-6 border-b">
                <h4 className="font-bold mb-3">Loại</h4>
                <Checkbox
                  checked={filters.isNew}
                  onChange={() => handleFilterChange('isNew')}
                >
                  Sản phẩm mới
                </Checkbox>
                <br />
                <Checkbox
                  checked={filters.isBestSeller}
                  onChange={() => handleFilterChange('isBestSeller')}
                >
                  Bán chạy nhất
                </Checkbox>
                <br />
                <Checkbox
                  checked={filters.isPromotion}
                  onChange={() => handleFilterChange('isPromotion')}
                >
                  Khuyến mãi
                </Checkbox>
              </div>

              {/* Sort */}
              <div>
                <h4 className="font-bold mb-3">Sắp xếp theo</h4>
                <Radio.Group value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <Radio value="newest">Mới nhất</Radio>
                  <br />
                  <Radio value="price_asc">Giá thấp → cao</Radio>
                  <br />
                  <Radio value="price_desc">Giá cao → thấp</Radio>
                  <br />
                  <Radio value="best_seller">Bán chạy nhất</Radio>
                </Radio.Group>
              </div>

              <Button
                type="primary"
                block
                className="mt-6 bg-blue-600 hover:bg-blue-700"
                onClick={() => {
                  setKeyword('');
                  setSelectedBrands([]);
                  setSelectedCategory('');
                  setPriceRange([0, 200]);
                  setFilters({ isNew: false, isBestSeller: false, isPromotion: false });
                  setSortBy('newest');
                }}
              >
                Xóa Bộ Lọc
              </Button>
            </div>
          </Col>

          {/* Products Grid */}
          <Col xs={24} md={18}>
            {loading ? (
              <div className="flex justify-center items-center py-24">
                <Spin size="large" />
              </div>
            ) : products && products.length > 0 ? (
              <>
                <div className="text-gray-600 mb-6">
                  Tìm thấy <span className="font-bold text-lg">{products.length}</span> sản phẩm
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>
              </>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <div className="text-4xl mb-4">🔍</div>
                <h3 className="text-2xl font-bold mb-2">Không tìm thấy sản phẩm</h3>
                <p className="text-gray-600">Hãy thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
              </div>
            )}
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default SearchPage;
