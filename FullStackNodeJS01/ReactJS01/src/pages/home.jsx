import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Spin } from 'antd';
import HeroBanner from '../components/product/HeroBanner';
import ProductSection from '../components/product/ProductSection';
import {
  getNewProductsApi,
  getBestSellerProductsApi,
  getPromotionProductsApi,
  getAllProductsApi
} from '../util/api';

const HomePage = () => {
  const [newProducts, setNewProducts] = useState([]);
  const [bestSellerProducts, setBestSellerProducts] = useState([]);
  const [promotionProducts, setPromotionProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const [newRes, bestRes, promoRes] = await Promise.all([
          getNewProductsApi(),
          getBestSellerProductsApi(),
          getPromotionProductsApi()
        ]);

        if (newRes?.DT) setNewProducts(newRes.DT);
        if (bestRes?.DT) setBestSellerProducts(bestRes.DT);
        if (promoRes?.DT) setPromotionProducts(promoRes.DT);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col gap-20 pb-20">
      {/* Hero Banner */}
      <HeroBanner />

      <div className="flex flex-col gap-24">
        {/* Promotion Products */}
        <ProductSection
          title="🎉 Khuyến Mãi Đặc Biệt"
          products={promotionProducts}
          loading={loading}
        />

        {/* New Products */}
        <ProductSection
          title="✨ Sản Phẩm Mới Nhất"
          products={newProducts}
          loading={loading}
        />

        {/* Best Seller Products */}
        <ProductSection
          title="🔥 Bán Chạy Nhất"
          products={bestSellerProducts}
          loading={loading}
        />
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-20">
            {/* Brand Info */}
            <div className="md:col-span-4 space-y-6">
              <Link to="/" className="flex items-center gap-2 group">
                <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center text-xl shadow-lg">
                  👟
                </div>
                <h1 className="text-xl font-black tracking-tight text-gray-900">
                  ShoeShop
                </h1>
              </Link>
              <p className="text-gray-500 leading-relaxed max-w-sm">
                Chúng tôi mang đến những trải nghiệm tuyệt vời nhất cho đôi chân của bạn với bộ sưu tập giày chính hãng từ các thương hiệu hàng đầu thế giới.
              </p>
              <div className="flex gap-4">
                {['f', 't', 'i', 'y'].map((social) => (
                  <a key={social} href="#" className="w-10 h-10 border border-gray-100 rounded-xl flex items-center justify-center text-gray-400 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 transition-all">
                    <span className="text-sm font-bold uppercase">{social}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="md:col-span-2">
              <h3 className="font-black text-xs uppercase tracking-widest text-gray-900 mb-8">Sản phẩm</h3>
              <ul className="space-y-4 text-sm font-medium text-gray-500">
                <li><a href="#" className="hover:text-blue-600 transition">Giày Chạy Bộ</a></li>
                <li><a href="#" className="hover:text-blue-600 transition">Giày Bóng Rổ</a></li>
                <li><a href="#" className="hover:text-blue-600 transition">Giày Thời Trang</a></li>
                <li><a href="#" className="hover:text-blue-600 transition">Bộ Sưu Tập Mới</a></li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className="font-black text-xs uppercase tracking-widest text-gray-900 mb-8">Hỗ trợ</h3>
              <ul className="space-y-4 text-sm font-medium text-gray-500">
                <li><a href="#" className="hover:text-blue-600 transition">Giao Hàng</a></li>
                <li><a href="#" className="hover:text-blue-600 transition">Đổi Trả</a></li>
                <li><a href="#" className="hover:text-blue-600 transition">Thanh Toán</a></li>
                <li><a href="#" className="hover:text-blue-600 transition">Bảo Mật</a></li>
              </ul>
            </div>

            {/* Newsletter */}
            <div className="md:col-span-4 space-y-6">
              <h3 className="font-black text-xs uppercase tracking-widest text-gray-900 mb-8">Bản tin</h3>
              <p className="text-sm text-gray-500">Đăng ký để nhận thông tin về các mẫu giày mới nhất và ưu đãi đặc quyền.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Email của bạn..." 
                  className="flex-1 bg-gray-50 border-none rounded-2xl px-6 py-4 text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                />
                <button className="bg-black text-white px-6 py-4 rounded-2xl font-bold text-sm hover:bg-gray-800 transition-all">
                  GỬI
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="pt-12 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-sm text-gray-400 font-medium">&copy; 2024 ShoeShop. Design by AI Assistant.</p>
            <div className="flex gap-8 text-xs font-black uppercase tracking-tighter text-gray-300">
              <a href="#" className="hover:text-gray-900 transition">Privacy Policy</a>
              <a href="#" className="hover:text-gray-900 transition">Terms of Service</a>
              <a href="#" className="hover:text-gray-900 transition">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
