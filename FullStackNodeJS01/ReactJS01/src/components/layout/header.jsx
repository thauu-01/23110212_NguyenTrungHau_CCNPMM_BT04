import React, { useContext, useState } from 'react';
import { Menu, Input, Dropdown, Button, Badge } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/auth.context';
import { SearchOutlined, ShoppingCartOutlined, UserOutlined } from '@ant-design/icons';

const Header = () => {
  const navigate = useNavigate();
  const { auth, setAuth } = useContext(AuthContext);
  const [searchValue, setSearchValue] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    setAuth({
      isAuthenticated: false,
      user: {
        email: "",
        name: ""
      }
    });
    navigate("/");
  };

  const handleSearch = () => {
    if (searchValue) {
      navigate(`/search?keyword=${encodeURIComponent(searchValue)}`);
      setSearchValue("");
    }
  };

  const userMenuItems = [
    {
      label: <Link to="/user">Tài khoản của tôi</Link>,
      key: 'account',
    },
    {
      label: <span onClick={handleLogout}>Đăng xuất</span>,
      key: 'logout',
    },
  ];

  const mainMenuItems = [
    {
      label: <Link to="/" className="text-gray-700 hover:text-blue-600">Trang Chủ</Link>,
      key: 'home',
    },
    {
      label: "Danh Mục",
      key: 'category',
      children: [
        {
          label: <Link to="/category/Running">Nike Running</Link>,
          key: 'nike-running',
        },
        {
          label: <Link to="/category/Basketball">Nike Basketball</Link>,
          key: 'nike-basketball',
        },
        {
          label: <Link to="/category/Casual">Adidas Casual</Link>,
          key: 'adidas-casual',
        },
        {
          label: <Link to="/search?brand=Nike">Tất cả Nike</Link>,
          key: 'all-nike',
        },
        {
          label: <Link to="/search?brand=Adidas">Tất cả Adidas</Link>,
          key: 'all-adidas',
        },
      ],
    },
  ];

  return (
    <div className="sticky top-0 z-50 shadow-sm">
      {/* Promo Bar */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white">
        <div className="max-w-7xl mx-auto px-4 py-2.5 flex justify-between items-center">
          <div className="text-xs md:text-sm font-bold flex items-center gap-2">
            <span className="animate-pulse">🚀</span> Miễn phí vận chuyển cho đơn hàng từ $50
          </div>
          <div className="flex gap-6 text-xs md:text-sm font-bold tracking-tight">
            {auth.isAuthenticated ? (
              <span className="bg-white/20 px-3 py-1 rounded-full flex items-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                {auth.user.name || auth.user.email}
              </span>
            ) : (
              <div className="flex gap-4">
                <Link to="/login" className="hover:text-yellow-200 transition-colors uppercase">Đăng Nhập</Link>
                <Link to="/register" className="hover:text-yellow-200 transition-colors uppercase">Đăng Ký</Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white/95 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-5 flex items-center justify-between gap-8">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <div className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-black rounded-2xl flex items-center justify-center text-2xl shadow-xl group-hover:rotate-12 transition-all duration-500">
                👟
              </div>
              <h1 className="text-2xl font-black bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent tracking-tighter">
                ShoeShop
              </h1>
            </div>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl hidden md:block">
            <div className="relative group">
              <Input
                placeholder="Tìm kiếm sản phẩm..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onPressEnter={handleSearch}
                prefix={<SearchOutlined className="text-gray-400 text-lg mr-2" />}
                className="rounded-2xl border-none bg-gray-50 hover:bg-gray-100 focus:bg-white transition-all py-3 px-6 shadow-inner"
                size="large"
              />
            </div>
          </div>

          {/* Right Icons */}
          <div className="flex gap-3 items-center flex-shrink-0">
            <Badge count={0} showZero offset={[-5, 5]} color="#2563eb">
              <Button
                type="text"
                size="large"
                className="flex items-center justify-center w-12 h-12 rounded-2xl text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300"
                icon={<ShoppingCartOutlined className="text-2xl" />}
              />
            </Badge>

            {auth.isAuthenticated ? (
              <Dropdown menu={{ items: userMenuItems }} placement="bottomRight" arrow>
                <Button
                  type="text"
                  size="large"
                  className="flex items-center justify-center w-12 h-12 rounded-2xl text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300"
                  icon={<UserOutlined className="text-2xl" />}
                />
              </Dropdown>
            ) : (
              <Link to="/login" className="hidden sm:block">
                <Button 
                  type="primary" 
                  size="large" 
                  className="h-12 px-8 rounded-2xl font-black text-sm uppercase tracking-widest bg-black border-none hover:bg-gray-800 shadow-xl shadow-black/10 hover:scale-105 transition-all duration-300"
                >
                  Đăng Nhập
                </Button>
              </Link>
            )}
          </div>
        </div>

        {/* Navigation Menu */}
        <div className="max-w-7xl mx-auto px-4 border-t border-gray-50">
          <Menu 
            mode="horizontal" 
            items={mainMenuItems} 
            className="border-none bg-transparent h-14 flex items-center font-bold text-xs uppercase tracking-widest text-gray-500"
          />
        </div>
      </div>
    </div>
  );
};

export default Header;
