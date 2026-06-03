import { useState } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import { message } from 'antd';
import { createOrder } from "../../../api/client/order.api";
import Footer from "../../../layouts/public/PublicLayout/footer";

function Checkout() {
    const location = useLocation();
    const navigator = useNavigate()
    const carts = location.state?.carts || [];
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        address: ''
    });
    const [messageApi, contextHolder] = message.useMessage();

    // Tính tổng tiền
    const totalAmount = carts.reduce((total, item) => {
        const price = item?.product?.variants?.price || 0;
        return total + (price * item.quantity);
    }, 0);

    const handleChange_formData = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const validateForm = () => {
        if (!formData?.name?.trim()) {
            messageApi.warning('Vui lòng nhập họ và tên!');
            return false;
        }
        if (!formData?.phone?.trim()) {
            messageApi.warning('Vui lòng nhập số điện thoại!');
            return false;
        }
        const phoneRegex = /(84|0[3|5|7|8|9])+([0-9]{8})\b/g;
        if (!phoneRegex.test(formData.phone)) {
            messageApi.warning('Số điện thoại không đúng định dạng!');
            return false;
        }
        if (!formData.address?.trim()) {
            messageApi.warning('Vui lòng nhập địa chỉ giao hàng!');
            return false;
        }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (validateForm()) {
            try {
                // Thêm thông tin giỏ hàng vào formData nếu API yêu cầu
                const response = await createOrder(formData);
                if (response.status === 201) {
                    messageApi.success('Đơn hàng đã đặt thành công!');
                    navigator("/client/orders")
                }
            } catch (error) {
                messageApi.error('Hệ thống đang lỗi vui lòng thử lại sau!');
            }
        }
    };

    return (
        <>
            {contextHolder}
            <div className="bg-gray-50 py-8 font-sans text-[#333] min-h-screen container max-w-[1340px] mx-auto">
                <div className="max-w-6xl mx-auto px-4">
                    {/* Breadcrumb */}
                    <nav className="text-sm text-gray-500 mb-6">
                        <Link to="/" className="hover:text-[#1a4b32]">Trang chủ</Link>
                        <span className="mx-2 text-gray-400 font-light">&gt;</span>
                        <Link to="/cart" className="hover:text-[#1a4b32]">Giỏ hàng</Link>
                        <span className="mx-2 text-gray-400 font-light">&gt;</span>
                        <span className="text-gray-800 font-medium">Thanh toán</span>
                    </nav>

                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Cột trái: Thông tin giao hàng */}
                        <div className="flex-1">
                            <div className="bg-white p-6 rounded-sm shadow-sm border-t-4 border-[#1a4b32]">
                                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                                    <span className="bg-[#1a4b32] text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">1</span>
                                    Thông tin giao hàng
                                </h2>
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Họ và tên *</label>
                                        <input
                                            type="text"
                                            name="name"
                                            placeholder="Nhập họ tên người nhận"
                                            value={formData.name}
                                            onChange={handleChange_formData}
                                            className="w-full border border-gray-300 p-3 rounded-md focus:ring-1 focus:ring-[#1a4b32] focus:border-[#1a4b32] outline-none transition-all"
                                        />
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Số điện thoại *</label>
                                            <input
                                                type="text"
                                                name="phone"
                                                placeholder="Ví dụ: 0912345678"
                                                value={formData.phone}
                                                onChange={handleChange_formData}
                                                className="w-full border border-gray-300 p-3 rounded-md focus:ring-1 focus:ring-[#1a4b32] focus:border-[#1a4b32] outline-none transition-all"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Địa chỉ nhận hàng *</label>
                                        <textarea
                                            name="address"
                                            rows="3"
                                            placeholder="Số nhà, tên đường, phường/xã, quận/huyện, tỉnh/thành phố"
                                            value={formData.address}
                                            onChange={handleChange_formData}
                                            className="w-full border border-gray-300 p-3 rounded-md focus:ring-1 focus:ring-[#1a4b32] focus:border-[#1a4b32] outline-none transition-all"
                                        ></textarea>
                                    </div>
                                    
                                    <div className="pt-4 border-t mt-6">
                                        <button 
                                            type="submit" 
                                            className="w-full bg-[#ff6200] hover:bg-[#e65900] text-white font-bold py-4 rounded-md transition-colors uppercase shadow-md tracking-wider"
                                        >
                                            Xác nhận đặt hàng
                                        </button>
                                        <p className="text-center text-[12px] text-gray-500 mt-3 italic">
                                            (Vui lòng kiểm tra lại thông tin trước khi đặt hàng)
                                        </p>
                                    </div>
                                </form>
                            </div>
                        </div>

                        {/* Cột phải: Tóm tắt đơn hàng */}
                        <div className="w-full lg:w-[400px]">
                            <div className="bg-white p-5 rounded-sm shadow-sm sticky top-4">
                                <h2 className="text-lg font-bold mb-4 pb-2 border-b">Đơn hàng của bạn ({carts.length} sản phẩm)</h2>
                                
                                {/* Danh sách sản phẩm rút gọn */}
                                <div className="max-h-[400px] overflow-y-auto mb-4 pr-2 custom-scrollbar">
                                    {carts.map((item) => (
                                        <div key={item._id} className="flex gap-3 py-3 border-b last:border-none">
                                            <div className="w-16 h-16 flex-shrink-0 border rounded-md overflow-hidden bg-white">
                                                <img 
                                                    src={item?.product?.images[0]} 
                                                    alt={item.product.name} 
                                                    className="w-full h-full object-contain"
                                                />
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="text-sm font-medium line-clamp-2 leading-tight mb-1">
                                                    {item.product.name}
                                                </h4>
                                                <div className="flex justify-between items-center">
                                                    <span className="text-xs text-gray-500">SL: {item.quantity}</span>
                                                    <span className="text-sm font-bold text-[#1a4b32]">
                                                        {(item?.product?.variants?.price * item.quantity).toLocaleString('vi-VN')} ₫
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Chi tiết thanh toán */}
                                <div className="space-y-3 pt-2 border-t">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Tạm tính:</span>
                                        <span className="font-semibold">{totalAmount.toLocaleString('vi-VN')} ₫</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Phí vận chuyển:</span>
                                        <span className="text-green-600 font-medium">Miễn phí</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Giảm giá:</span>
                                        <span className="font-semibold">0 ₫</span>
                                    </div>
                                    <div className="border-t pt-4 mt-2 flex justify-between items-center">
                                        <span className="font-bold text-base">Tổng cộng:</span>
                                        <div className="text-right">
                                            <div className="text-[#ff6200] text-2xl font-black">
                                                {totalAmount.toLocaleString('vi-VN')} ₫
                                            </div>
                                            <div className="text-[11px] text-gray-400">(Đã bao gồm VAT)</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-6 bg-gray-50 p-3 rounded border border-dashed border-gray-300">
                                    <p className="text-[12px] text-gray-600 leading-relaxed">
                                        <span className="font-bold text-[#1a4b32]">Lưu ý:</span> Sản phẩm mỹ phẩm không được đổi trả sau khi đã khui seal trừ trường hợp lỗi từ nhà sản xuất.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}

export default Checkout;