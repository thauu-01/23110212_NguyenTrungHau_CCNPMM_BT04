import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Spin, Button, InputNumber, Tag, Row, Col, Empty, notification } from 'antd';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Thumbs } from 'swiper/modules';
import { ShoppingCartOutlined, HeartOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import ProductCard from '../components/product/ProductCard';
import { getProductByIdApi } from '../util/api';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/thumbs';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await getProductByIdApi(id);
        if (res?.DT) {
          setProduct(res.DT);
        }
      } catch (error) {
        notification.error({
          message: 'Lỗi',
          description: 'Không thể tải thông tin sản phẩm'
        });
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    notification.success({
      message: 'Thành công',
      description: `Đã thêm ${quantity} ${product?.name} vào giỏ hàng`
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-24">
        <Spin size="large" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-6xl mx-auto py-12">
        <Button 
          type="primary" 
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate(-1)}
          className="mb-4"
        >
          Quay lại
        </Button>
        <Empty description="Không tìm thấy sản phẩm" />
      </div>
    );
  }

  const discount = product.salePrice 
    ? Math.round(((product.price - product.salePrice) / product.price) * 100) 
    : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Back Button */}
        <Button 
          type="text"
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate(-1)}
          className="mb-6 text-lg hover:text-blue-600"
        >
          Quay lại
        </Button>

        {/* Product Detail */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <Row gutter={[32, 32]}>
            {/* Images */}
            <Col xs={24} md={12}>
              <div className="sticky top-20">
                {product.images && product.images.length > 0 ? (
                  <>
                    {/* Main Swiper */}
                    <Swiper
                      modules={[Navigation, Pagination, Thumbs]}
                      navigation
                      pagination={{ clickable: true }}
                      thumbs={{ swiper: thumbsSwiper }}
                      className="mb-4 rounded-lg overflow-hidden"
                      style={{ height: '400px' }}
                    >
                      {product.images.map((image, index) => (
                        <SwiperSlide key={index}>
                          <img
                            src={image}
                            alt={`${product.name} ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </SwiperSlide>
                      ))}
                    </Swiper>

                    {/* Thumbnail Swiper */}
                    {product.images.length > 1 && (
                      <Swiper
                        onSwiper={setThumbsSwiper}
                        slidesPerView={4}
                        spaceBetween={8}
                        modules={[Thumbs]}
                      >
                        {product.images.map((image, index) => (
                          <SwiperSlide key={index} className="cursor-pointer">
                            <img
                              src={image}
                              alt={`${product.name} ${index + 1}`}
                              className="w-full h-24 object-cover rounded border-2 border-gray-300 hover:border-blue-500"
                            />
                          </SwiperSlide>
                        ))}
                      </Swiper>
                    )}
                  </>
                ) : (
                  <div className="bg-gray-200 h-96 rounded flex items-center justify-center">
                    <span className="text-4xl">👟</span>
                  </div>
                )}
              </div>
            </Col>

            {/* Product Info */}
            <Col xs={24} md={12}>
              {/* Badges */}
              <div className="flex gap-2 mb-4">
                {product.isNew && <Tag color="blue">Mới</Tag>}
                {product.isBestSeller && <Tag color="red">Bán Chạy</Tag>}
                {product.isPromotion && <Tag color="green">Khuyến Mãi</Tag>}
                {discount > 0 && <Tag color="orange">Giảm {discount}%</Tag>}
              </div>

              {/* Title & Brand */}
              <h1 className="text-4xl font-bold mb-2 text-gray-800">{product.name}</h1>
              <p className="text-lg text-gray-600 mb-4">Hãng: <span className="font-bold">{product.brand}</span></p>

              {/* Rating */}
              <div className="flex items-center mb-6">
                <span className="text-yellow-400 text-lg">★★★★★</span>
                <span className="ml-2 text-gray-600">({product.rating} đánh giá)</span>
              </div>

              {/* Price */}
              <div className="mb-6 pb-6 border-b">
                {product.salePrice ? (
                  <div className="flex gap-4 items-center">
                    <span className="text-4xl font-bold text-red-600">${product.salePrice.toFixed(2)}</span>
                    <span className="text-2xl text-gray-400 line-through">${product.price.toFixed(2)}</span>
                    <span className="text-xl font-bold text-orange-600">-{discount}%</span>
                  </div>
                ) : (
                  <span className="text-4xl font-bold text-red-600">${product.price.toFixed(2)}</span>
                )}
              </div>

              {/* Stock Info */}
              <div className="mb-6 pb-6 border-b">
                <p className="text-lg">
                  Tình trạng: 
                  <span className={`ml-2 font-bold ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {product.stock > 0 ? `Còn ${product.stock} sản phẩm` : 'Hết hàng'}
                  </span>
                </p>
                <p className="text-lg text-gray-600 mt-2">Đã bán: {product.sold} sản phẩm</p>
              </div>

              {/* Description */}
              {product.description && (
                <div className="mb-6 pb-6 border-b">
                  <h3 className="text-lg font-bold mb-2">Mô tả</h3>
                  <p className="text-gray-600 leading-relaxed">{product.description}</p>
                </div>
              )}

              {/* Category */}
              {product.category && (
                <div className="mb-6 pb-6 border-b">
                  <p className="text-lg">
                    Danh mục: <span className="font-bold text-blue-600">{product.category}</span>
                  </p>
                </div>
              )}

              {/* Quantity Selector */}
              <div className="mb-6 flex items-center gap-4">
                <span className="text-lg font-bold">Số lượng:</span>
                <InputNumber
                  min={1}
                  max={product.stock}
                  value={quantity}
                  onChange={(val) => setQuantity(val)}
                  size="large"
                  className="w-24"
                  disabled={product.stock === 0}
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <Button
                  type="primary"
                  size="large"
                  icon={<ShoppingCartOutlined />}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 h-12 text-lg"
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                >
                  Thêm vào giỏ hàng
                </Button>
                <Button
                  size="large"
                  icon={<HeartOutlined />}
                  className="h-12 text-lg border-gray-300"
                >
                  Yêu thích
                </Button>
              </div>
            </Col>
          </Row>
        </div>

        {/* Related Products */}
        {product.relatedProducts && product.relatedProducts.length > 0 && (
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-3xl font-bold mb-2 text-gray-800">Sản Phẩm Tương Tự</h2>
            <p className="text-gray-600 mb-8 pb-4 border-b-2 border-blue-500 inline-block">
              Những sản phẩm bạn có thể quan tâm
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {product.relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct._id} product={relatedProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;
