function Footer() {
  return (
    <>
      <div className="w-full bg-white border-t-2 border-gray-100 pt-[15px] pb-[10px] text-[#333] font-['Inter_var',_sans-serif]">
        <div className="max-w-[1320px] mx-auto px-4">
          <div className="flex flex-wrap -mx-2">
            <div className="w-full lg:w-7/12 flex flex-wrap mb-6 lg:mb-0">
              <div className="w-1/2 sm:w-1/4 px-2 mb-4 sm:mb-0">
                <a href="#" className="flex flex-col items-center text-center text-[#326e51] font-medium text-[15px] hover:opacity-80 transition-opacity">
                  <div className="mb-2.5">
                    <img src="https://media.hcdn.vn/hsk/icons/icon_footer_1.png" alt="Thanh toán" className="h-12 w-auto object-contain" />
                  </div>
                  <div className="leading-[1.4]">Thanh toán<br />khi nhận hàng</div>
                </a>
              </div>
              <div className="w-1/2 sm:w-1/4 px-2 mb-4 sm:mb-0">
                <a href="#" className="flex flex-col items-center text-center text-[#326e51] font-medium text-[15px] hover:opacity-80 transition-opacity">
                  <div className="mb-2.5">
                    <img src="https://media.hcdn.vn/hsk/icons/icon_footer_2.png" alt="Giao nhanh" className="h-12 w-auto object-contain" />
                  </div>
                  <div className="leading-[1.4]">Giao nhanh<br />miễn phí 2H</div>
                </a>
              </div>
              <div className="w-1/2 sm:w-1/4 px-2">
                <a href="#" className="flex flex-col items-center text-center text-[#326e51] font-medium text-[15px] hover:opacity-80 transition-opacity">
                  <div className="mb-2.5">
                    <img src="https://media.hcdn.vn/hsk/icons/icon_footer_3_200x200.png" alt="Đổi trả" className="h-12 w-auto object-contain" />
                  </div>
                  <div className="leading-[1.4]">30 ngày đổi trả<br />miễn phí</div>
                </a>
              </div>
              <div className="w-1/2 sm:w-1/4 px-2">
                <a href="#" className="flex flex-col items-center text-center text-[#326e51] font-medium text-[15px] hover:opacity-80 transition-opacity">
                  <div className="mb-2.5">
                    <img src="https://media.hcdn.vn/hsk/icons/icon_footer_4.png" alt="Uy tín" className="h-12 w-auto object-contain" />
                  </div>
                  <div className="leading-[1.4]">Thương hiệu uy tín<br />toàn cầu</div>
                </a>
              </div>
            </div>

            <div className="w-full lg:w-5/12">
              <div className="flex flex-col sm:flex-row justify-center lg:justify-end gap-6 lg:mt-[25px]">
                <div className="flex flex-col items-center text-[#306e51]">
                  <div className="flex items-center gap-2 mb-2.5 text-base font-normal uppercase">
                    <img src="https://media.hcdn.vn/hsk/icons/icons_hotline_kn.png" alt="Hotline" className="w-5 h-5" />
                    HOTLINE CSKH
                  </div>
                  <a href="tel:18006324" className="bg-[#326e51] text-white text-2xl font-bold py-1 px-5 rounded hover:bg-[#285a42] transition-colors">
                    1800 6324
                  </a>
                </div>
                <div className="flex flex-col items-center text-[#306e51]">
                  <div className="flex items-center gap-2 mb-2.5 text-base font-normal uppercase">
                    <img src="https://media.hcdn.vn/hsk/icons/icon_timchinhanh.png" alt="Chi nhánh" className="w-5 h-5" />
                    Tìm chi nhánh
                  </div>
                  <a href="#" className="bg-[#326e51] text-white text-2xl font-bold py-1 px-5 rounded hover:bg-[#285a42] transition-colors">
                    Hệ thống Hasaki
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#306e51] text-white p-5 pt-[15px] pl-5 font-['Inter_var',_sans-serif] text-[13px] w-full">
        <div className="container mx-auto">
          <div className="flex flex-wrap -mx-[10px]">
            <div className="w-full lg:w-2/3 px-[10px]">
              <div className="flex flex-wrap -mx-[10px]">
                <div className="w-full sm:w-1/3 px-[10px] mb-6 sm:mb-0">
                  <h4 className="uppercase font-bold mb-3 text-sm">Hỗ trợ khách hàng</h4>
                  <div className="mb-2">
                    <div className="text-[#ffc107] font-bold">Hotline: 1800 6324</div>
                    <span className="text-xs opacity-80">(miễn phí, 08-22h kể cả T7, CN)</span>
                  </div>
                  <ul className="space-y-1">
                    <li><a href="#" className="hover:underline opacity-90">Các câu hỏi thường gặp</a></li>
                    <li><a href="#" className="hover:underline opacity-90">Gửi yêu cầu hỗ trợ</a></li>
                    <li><a href="#" className="hover:underline opacity-90">Hướng dẫn đặt hàng</a></li>
                    <li><a href="#" className="hover:underline opacity-90">Phương thức vận chuyển</a></li>
                    <li><a href="#" className="hover:underline opacity-90">Chính sách đổi trả</a></li>
                  </ul>
                </div>

                <div className="w-full sm:w-1/4 px-[10px] mb-6 sm:mb-0">
                  <h4 className="uppercase font-bold mb-3 text-sm">Về Hasaki.vn</h4>
                  <ul className="space-y-1">
                    <li><a href="#" className="hover:underline opacity-90">Giới thiệu Hasaki.vn</a></li>
                    <li><a href="#" className="hover:underline opacity-90">Chính sách bảo mật</a></li>
                    <li><a href="#" className="hover:underline opacity-90">Điều khoản sử dụng</a></li>
                    <li><a href="#" className="hover:underline opacity-90">Hasaki cẩm nang</a></li>
                    <li><a href="#" className="hover:underline opacity-90">Tuyển dụng</a></li>
                    <li><a href="#" className="hover:underline opacity-90">Liên hệ</a></li>
                  </ul>
                </div>

                <div className="w-full sm:w-5/12 px-[10px]">
                  <h4 className="uppercase font-bold mb-3 text-sm">Hợp tác & Liên kết</h4>
                  <ul className="space-y-1 mb-4">
                    <li><a href="#" className="hover:underline opacity-90">Hasaki Clinic</a></li>
                    <li><a href="#" className="hover:underline opacity-90">DermaHair</a></li>
                  </ul>

                  <div className="flex space-x-3 mb-6">
                    <a href="#"><img src="https://media.hcdn.vn/hsk/icons/icon_fb_2025.png" className="w-6 h-6" alt="FB" /></a>
                    <a href="#"><img src="https://media.hcdn.vn/hsk/icons/icon_tiktok_2025.png" className="w-6 h-6" alt="Tiktok" /></a>
                    <a href="#"><img src="https://media.hcdn.vn/hsk/icons/icon_ig_2025.png" className="w-6 h-6" alt="IG" /></a>
                  </div>

                  <h4 className="uppercase font-bold mb-3 text-sm">Thanh toán</h4>
                  <div className="flex space-x-2">
                    <img src="https://media.hcdn.vn/hsk/icons/icon_master_card_2025.png" className="h-6" alt="MasterCard" />
                    <img src="https://media.hcdn.vn/hsk/icons/icon_atm_2025.png" className="h-6" alt="ATM" />
                    <img src="https://media.hcdn.vn/hsk/icons/icon_visa_2025.png" className="h-6" alt="Visa" />
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-1/3 px-[10px] mt-8 lg:mt-0 lg:ml-auto" style={{ maxWidth: '320px' }}>
              <div className="mb-6">
                <h4 className="uppercase font-bold mb-3 text-sm">Cập nhật thông tin khuyến mãi</h4>
                <form className="flex">
                  <input type="email" placeholder="Email của bạn" className="flex-1 p-2 text-black rounded-l outline-none text-sm" />
                  <button type="button" className="bg-[#2a5d45] px-4 py-2 rounded-r font-bold hover:bg-[#1e4533] transition-colors">Đăng ký</button>
                </form>
              </div>

              <div className="flex items-center space-x-4">
                <div className="bg-white p-1 rounded">
                  <img src="https://media.hcdn.vn/hsk/icons/qr_download_app_150x150.png" className="w-16 h-16" alt="QR Code" />
                </div>
                <div className="flex flex-col space-y-2">
                  <a href="#"><img src="https://media.hcdn.vn/hsk/icons/dl_apple.png" className="h-6" alt="App Store" /></a>
                  <a href="#"><img src="https://media.hcdn.vn/hsk/icons/dl_google.png" className="h-6" alt="Google Play" /></a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-white/20">
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-80 grayscale hover:grayscale-0 transition-all">
              <img src="https://media.hcdn.vn/hsk/icons/logo_hsk_clinic.png" className="h-10" alt="Hasaki Clinic" />
              <img src="https://media.hcdn.vn/hsk/icons/logo_dermahair.png" className="h-10" alt="DermaHair" />
              <img src="https://media.hcdn.vn/hsk/icons/logo_synctives.png" className="w-8 h-10" alt="Synctives" />
              <img src="https://media.hcdn.vn/hsk/icons/logo_mastige.png" className="h-10" alt="Mastige" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;