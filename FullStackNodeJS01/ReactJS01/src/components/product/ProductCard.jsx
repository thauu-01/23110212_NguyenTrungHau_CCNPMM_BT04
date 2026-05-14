import { ShoppingCartOutlined, HeartOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  const discount = product.salePrice ? Math.round(((product.price - product.salePrice) / product.price) * 100) : 0;

  return (
    <Link to={`/product/${product._id}`} className="block group h-full">
      <div className="bg-white rounded-[32px] border border-gray-100 hover:border-blue-100 shadow-sm hover:shadow-[0_20px_50px_rgba(59,130,246,0.12)] transition-all duration-500 overflow-hidden h-full flex flex-col relative">
        {/* Image Container */}
        <div className="relative aspect-[4/5] overflow-hidden bg-gray-50 p-4">
          <img
            src={product.images?.[0] || '/placeholder.jpg'}
            alt={product.name}
            className="w-full h-full object-cover rounded-2xl group-hover:scale-110 transition-transform duration-700"
          />

          {/* Discount Badge */}
          {discount > 0 && (
            <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1.5 rounded-2xl text-xs font-black shadow-lg z-10">
              -{discount}%
            </div>
          )}

          {/* Quick Actions */}
          <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 z-10">
            <button className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-gray-400 hover:text-red-500 shadow-lg transition-colors">
              <HeartOutlined />
            </button>
            <button className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-gray-400 hover:text-blue-600 shadow-lg transition-colors">
              <ShoppingCartOutlined />
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="px-8 py-7 flex-1 flex flex-col">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em]">
              {product.brand}
            </span>
            <div className="flex items-center gap-1">
              <span className="text-yellow-400 text-xs">★</span>
              <span className="text-[10px] font-bold text-gray-400">{product.rating}</span>
            </div>
          </div>

          <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 leading-[1.4] mb-6 min-h-[2.8rem] text-lg">
            {product.name}
          </h3>

          <div className="mt-auto pt-6 border-t border-gray-50 flex items-center justify-between">
            <div className="flex flex-col gap-1">
              {product.salePrice ? (
                <>
                  <span className="text-xl font-black text-gray-900">${product.salePrice.toFixed(2)}</span>
                  <span className="text-sm text-gray-400 line-through decoration-red-400/50">${product.price.toFixed(2)}</span>
                </>
              ) : (
                <span className="text-xl font-black text-gray-900">${product.price.toFixed(2)}</span>
              )}
            </div>

            <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tight ${product.stock > 0 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
              }`}>
              {product.stock > 0 ? 'Còn hàng' : 'Hết hàng'}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
