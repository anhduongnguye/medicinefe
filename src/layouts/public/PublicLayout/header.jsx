
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { IoSearchOutline } from "react-icons/io5";
import { Modal } from 'antd';
// import { message, Modal, Empty, Tag, Button } from 'antd';
const ICON_USER = "https://media.hcdn.vn/hsk/icon/icon_header__login.png";
const ICON_STORE = "https://media.hcdn.vn/hsk/icon/icon_header__customer.png";
const ICON_WARRANTY = "https://media.hcdn.vn/hsk/icon/icon_header__guarantee.png";
const ICON_SUPPORT = "https://media.hcdn.vn/hsk/icon/icon_header__phone.png";
const ICON_CART = "https://media.hcdn.vn/hsk/icon/icon_header__cart.png";
const LOGO_URL = "https://media.hcdn.vn/hsk/icon/logo-hsk-v3.png?v=2026050416";


function Header() {
  // const [messageApi, contextHolder] = message.useMessage();
  const user = useSelector((state) => state.user?.information);
  const quantityCart = useSelector((state) => state?.cart?.quantityCart)
  const navigator = useNavigate()
  const handleSubmit = (e) => {
    e.preventDefault()
    const saerchValue = e.target?.search?.value
    navigator(`/categorySearchs?q=${saerchValue}`)
  }

    const handleClick_auths  = () => {
    Modal.confirm({
      title: 'Thông tin tài khoản',
      content: 'Rất vui được gặp bạn, có khó khăn hay không hài lòng về bất cứ cái gì. Bạn có thể liên hệ 0981237417 để chúng tôi có thể giúp bạn.',
      okText: 'Đăng xuất',
      okType: 'danger',
      cancelText: 'Quay lại',
      centered: true,
      onOk: async () => {
        navigator("/client/auths/logout")
      },
    });
  };



  return (
    <header id="v3_header" className="w-full bg-[#326e51] sticky top-0 z-[10] font-['Inter_var',_sans-serif] pb-[15px]">
      <div id="top-bar-banner" className="h-[50px] w-full relative z-[2] bg-[#B2DAB8]">
        <div className="mx-auto h-full max-w-[1340px] px-[10px]">
          <a href="#" className="block h-full w-full">
            <img 
              src="https://media.hcdn.vn/hsk/1743413617banner-event-nowfree3-1320x50-3103.jpg" 
              alt="Promotion Banner"
              className="h-full w-full object-contain"
            />
          </a>
        </div>
      </div>
      {/* {contextHolder} */}

      {/* 2. Main Header Container */}
      <div className="container relative mx-auto w-[1340px] px-[10px] flex items-center justify-between">
        
        {/* Logo - Căn chỉnh margin chính xác */}
        <div className="logo_site mt-[17px] mr-[30px] flex-shrink-0 w-[180px]">
          <a href="/">
            <img 
              src={LOGO_URL} 
              alt="Hasaki Logo" 
              className="h-[41px] w-auto object-contain"
            />
          </a>
        </div>

        {/* Search Section - Thêm margin-top để cân bằng với Logo */}
        <div id="search_site" className="w-[505px] mt-[12px]">
          {/* Trending Searches */}
          <div className="flex gap-[12px] mb-[6px] text-[12px] text-white overflow-hidden whitespace-nowrap opacity-90 font-light">
            {["Kem Chống Nắng", "Tẩy Trang", "Sữa Rửa Mặt", "Tẩy tế bào chết", "Ariel", "Nước Giặt"].map((item) => (
              <a key={item} href="#" className="hover:text-[#ffed00] transition-colors">{item}</a>
            ))}
          </div>

          {/* Search Input Box */}
          <form className="relative flex items-center h-[36px] bg-white rounded-[4px] shadow-sm" onSubmit={(e) => handleSubmit(e)}>
            <input
              type="text"
              name="search"
              className="flex-grow h-full px-[15px] text-[13px] text-[#333] outline-none placeholder:text-[#999] bg-transparent"
              placeholder="Săn Deal 2k - Mua là có quà"
            />
            <button className="w-[45px] h-full flex items-center justify-center text-[#333] hover:text-[#326e51]">
              <IoSearchOutline size={22} />
            </button>
          </form>
        </div>

        {/* Right Navigation - Chỉnh sang Flex Center để icon và text đều nhau */}
        <div className="v4_inf_right_header flex items-center justify-between flex-1 pl-[30px] mt-[20px] text-white">
          
          {/* Item Account */}
          <div className="item_header flex items-center gap-[8px] cursor-pointer group">
            <img src={ICON_USER} alt="User" className="w-[32px] h-[32px]" />
            <div className="text-[12px] leading-[1.4]">
              {!user ? (
                <>
                  <div className="opacity-90">
                    <a href="/client/auths/login">Đăng nhập</a>
                  </div>
                   <div className="opacity-90">
                    <a href="/client/auths/register">Đăng ký</a>

                  </div>
                </>
              ) : (
                <>
                 <div onClick={handleClick_auths} >
                  <div className="opacity-90 text-ellipsis overflow-hidden">Xin chào!</div>
                  <div className="opacity-90 text-ellipsis overflow-hidden">{user.name}</div>
                </div>
                </>
              )}
            </div>
          </div>

          {/* Cửa hàng */}
          <Link className="item_header flex items-center gap-[8px] cursor-pointer" to={"/client/orders"}>
             <img src={ICON_STORE} alt="Store" className="w-[32px] h-[32px]" />
             <span className="text-[12px] leading-[1.2] font-medium">Đơn hàng<br/>đã mua</span>
          </Link>

          {/* Hỗ trợ */}
          <Link to={"/client/chat-bots"} className="item_header flex items-center gap-[8px] cursor-pointer">
             <img src={ICON_SUPPORT} alt="Support" className="w-[32px] h-[32px]" />
             <span className="text-[12px] leading-[1.2] font-medium">Tư vấn<br/>chat bot</span>
          </Link>

          {/* Giỏ hàng */}
          <Link to="/client/carts" className="item_header flex items-center ml-[10px] relative">
            <div className="relative">
              <img src={ICON_CART} alt="Cart" className="w-[35px] h-[35px]" />
              <span className="absolute -top-[5px] -right-[5px] bg-[#ff5e15] text-white text-[10px] font-bold h-[18px] w-[18px] flex items-center justify-center rounded-full border-[1.5px] border-white">
                {quantityCart}
              </span>
            </div>
          </Link>

        </div>
      </div>
    </header>
  );
}



export default Header;