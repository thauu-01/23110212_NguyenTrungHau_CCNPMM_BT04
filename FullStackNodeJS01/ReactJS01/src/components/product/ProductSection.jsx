import ProductCard from "./ProductCard";
import { Link } from "react-router-dom";
import { Spin, Empty } from "antd";

const ProductSection = ({ title, products, loading = false }) => {
  return (
    <section className="pt-32 pb-20 px-4 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Title Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
              <span className="text-blue-600 font-black tracking-widest text-sm uppercase">Bộ sưu tập</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight">{title}</h2>
          </div>
          <Link to="/search" className="text-blue-600 font-bold flex items-center gap-2 hover:gap-3 transition-all group">
            Xem tất cả <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-32">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-blue-600">SHOE</div>
            </div>
          </div>
        ) : products && products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <div 
                key={product._id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="py-24 text-center bg-gray-50 rounded-[40px] border-2 border-dashed border-gray-200">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-white rounded-3xl shadow-xl mb-8 text-5xl">
              👟
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Chưa có sản phẩm nào</h3>
            <p className="text-gray-500 max-w-sm mx-auto">Chúng tôi đang cập nhật các mẫu giày mới nhất. Vui lòng quay lại sau nhé!</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductSection;
