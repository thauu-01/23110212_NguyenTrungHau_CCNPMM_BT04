import { Link } from 'react-router-dom';

const HeroBanner = () => {
  return (
    <div className="relative min-h-[600px] flex items-center overflow-hidden bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-600 text-white">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-400/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute -bottom-24 -left-24 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[120px]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-10 bg-[radial-gradient(circle,white_1px,transparent_1px)] bg-[length:40px_40px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 w-full grid md:grid-cols-2 gap-12 items-center relative z-10 py-20">
        {/* Left Content */}
        <div className="space-y-8 text-center md:text-left">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 animate-fade-in">
            <span className="flex h-2 w-2 rounded-full bg-yellow-400"></span>
            <span className="text-sm font-bold tracking-wide uppercase">New Arrival 2026</span>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-black leading-[1.1] tracking-tight animate-slide-up">
            Nâng Tầm <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-orange-200 to-yellow-300">Phong Cách</span>
          </h1>
          
          <p className="text-lg md:text-xl text-blue-50/90 max-w-xl leading-relaxed animate-fade-in opacity-80">
            Khám phá bộ sưu tập giày Nike & Adidas độc quyền. Thiết kế hiện đại, công nghệ vượt trội mang lại sự thoải mái tối đa.
          </p>
          
          <div className="flex flex-wrap gap-5 justify-center md:justify-start pt-4">
            <Link 
              to="/search"
              className="px-10 py-5 bg-white text-indigo-700 rounded-2xl font-black text-lg hover:shadow-[0_20px_50px_rgba(255,255,255,0.2)] hover:-translate-y-1 transition-all duration-300"
            >
              MUA NGAY
            </Link>
            <Link
              to="/search?isPromotion=true"
              className="px-10 py-5 border-2 border-white/30 backdrop-blur-md rounded-2xl font-black text-lg hover:bg-white hover:text-indigo-700 transition-all duration-300"
            >
              ƯU ĐÃI %
            </Link>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-3 gap-8 pt-10 border-t border-white/10 max-w-md mx-auto md:mx-0">
            <div>
              <div className="text-3xl font-black">1.2k+</div>
              <div className="text-xs font-medium text-blue-200/60 uppercase tracking-widest">Sản phẩm</div>
            </div>
            <div>
              <div className="text-3xl font-black">45k+</div>
              <div className="text-xs font-medium text-blue-200/60 uppercase tracking-widest">Khách hàng</div>
            </div>
            <div>
              <div className="text-3xl font-black">4.9★</div>
              <div className="text-xs font-medium text-blue-200/60 uppercase tracking-widest">Tin dùng</div>
            </div>
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative group perspective-1000 hidden md:block">
          <div className="relative z-20 animate-float drop-shadow-[0_35px_35px_rgba(0,0,0,0.5)] scale-110">
            <span className="text-[250px] select-none">👟</span>
          </div>
          
          {/* Decorative Circles */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-tr from-yellow-400 to-orange-500 rounded-full opacity-20 blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-white/10 rounded-full animate-spin-slow"></div>
          
          {/* Floating Badges */}
          <div className="absolute -top-4 right-10 bg-white/10 backdrop-blur-xl p-4 rounded-3xl border border-white/20 animate-bounce-slow">
            <div className="text-2xl font-bold">🔥 100%</div>
            <div className="text-[10px] uppercase tracking-tighter opacity-60">Chính hãng</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
