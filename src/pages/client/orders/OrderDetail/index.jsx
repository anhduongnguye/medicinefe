import { Link, useLocation, Navigate } from "react-router-dom";
import Footer from "../../../../layouts/public/PublicLayout/footer";
import { Steps, Tag, Button, Divider } from "antd";
import { 
  ArrowLeftOutlined, 
  EnvironmentOutlined, 
  CreditCardOutlined, 
  ClockCircleOutlined,
  ShoppingOutlined 
} from "@ant-design/icons";

function OrderDetail() {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return <Navigate to="/client/orders" />;
  }

  const formatPrice = (price) => {
    return price.toLocaleString("vi-VN") + " ₫";
  };

  // Xác định current step cho thanh tiến trình
  const getStepCurrent = (status) => {
    switch (status) {
      case "Pending": return 1;
      case "Confirmed": return 2;
      case "Shipping": return 3;
      case "Delivered": return 4;
      default: return 1;
    }
  };

  const getStatusInfo = (status) => {
    switch (status) {
      case "Pending": return { color: "orange", text: "Chờ xác nhận" };
      case "Confirmed": return { color: "blue", text: "Đã xác nhận" };
      case "Shipping": return { color: "purple", text: "Đang giao hàng" };
      case "Delivered": return { color: "green", text: "Giao thành công" };
      case "Cancelled": return { color: "error", text: "Đã hủy" };
      default: return { color: "default", text: status };
    }
  };

  return (
    <>
      <div className="bg-[#f8f9fa] py-10 font-sans container max-w-[1340px] mx-auto">
        <div className="max-w-5xl mx-auto px-4">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div className="flex items-center gap-4">
              <Link to="/client/orders">
                <Button icon={<ArrowLeftOutlined />} shape="circle" size="large" className="border-none shadow-sm" />
              </Link>
              <div>
                <h1 className="text-2xl font-black text-gray-800 uppercase tracking-tight">Chi tiết đơn hàng</h1>
                <p className="text-gray-500 text-sm">Mã đơn: <span className="font-bold text-[#1a4b32]">#{order._id.toUpperCase()}</span></p>
              </div>
            </div>
            <div className="text-right">
              <Tag color={getStatusInfo(order.status).color} className="font-bold uppercase px-4 py-1 m-0 rounded-full">
                {getStatusInfo(order.status).text}
              </Tag>
            </div>
          </div>

          {/* Progress Steps - Chỉ hiện nếu không phải đơn đã hủy */}
          {order.status !== "Cancelled" && (
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 mb-8">
              <Steps
                current={getStepCurrent(order.status)}
                items={[
                  { title: 'Đặt hàng', icon: <ClockCircleOutlined /> },
                  { title: 'Xác nhận', icon: <FileSyncOutlined /> },
                  { title: 'Đang giao', icon: <CarOutlined /> },
                  { title: 'Thành công', icon: <CheckCircleOutlined /> },
                ]}
              />
            </div>
          )}

          <div className="grid md:grid-cols-3 gap-8">
            {/* Cột trái: Thông tin sản phẩm */}
            <div className="md:col-span-2 space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 border-b bg-gray-50/50 flex items-center gap-2">
                  <ShoppingOutlined className="text-[#1a4b32]" />
                  <span className="font-bold text-gray-700 uppercase text-xs tracking-wider">Danh sách sản phẩm</span>
                </div>
                <div className="p-6 divide-y">
                  {order.orderItems.map((item) => (
                    <div key={item._id} className="py-4 first:pt-0 last:pb-0 flex gap-4">
                      <img src={item.image} alt={item.name} className="w-20 h-20 object-contain border rounded-lg bg-white" />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-gray-800 text-sm md:text-base line-clamp-2">{item.name}</h4>
                        <p className="text-gray-400 text-xs mt-1 italic">SKU: {item.sku || "N/A"}</p>
                        <div className="flex justify-between items-end mt-2">
                          <p className="text-sm text-gray-500 font-medium">x{item.quantity}</p>
                          <p className="font-bold text-[#1a4b32]">{formatPrice(item.price)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ghi chú đơn hàng (Nếu có) */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                 <h3 className="font-bold text-gray-700 mb-2 flex items-center gap-2 text-sm uppercase">
                    <FileSyncOutlined /> Ghi chú đơn hàng
                 </h3>
                 <p className="text-gray-500 text-sm italic">
                    {order.note || "Không có ghi chú nào cho đơn hàng này."}
                 </p>
              </div>
            </div>

            {/* Cột phải: Thông tin nhận hàng & Thanh toán */}
            <div className="space-y-6">
              {/* Thông tin người nhận */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2 text-sm uppercase tracking-widest">
                  <EnvironmentOutlined className="text-[#1a4b32]" /> Địa chỉ nhận hàng
                </h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-gray-400 text-xs uppercase font-semibold">Người nhận</p>
                    <p className="font-bold text-gray-800">{order.shippingAddress.name}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs uppercase font-semibold">Số điện thoại</p>
                    <p className="text-gray-800">{order.shippingAddress.phone}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs uppercase font-semibold">Địa chỉ</p>
                    <p className="text-gray-800 leading-relaxed">{order.shippingAddress.address}</p>
                  </div>
                </div>
              </div>

              {/* Tổng kết thanh toán */}
              <div className="bg-[#1a4b32] rounded-xl shadow-lg p-6 text-white">
                <h3 className="font-bold mb-4 flex items-center gap-2 text-sm uppercase tracking-widest text-gray-200">
                  <CreditCardOutlined /> Tổng kết thanh toán
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-gray-300">
                    <span>Tạm tính ({order.orderItems.length} món)</span>
                    <span>{formatPrice(order.totalPrice)}</span>
                  </div>
                  <div className="flex justify-between text-gray-300">
                    <span>Phí vận chuyển</span>
                    <span>0 ₫</span>
                  </div>
                  <Divider className="border-gray-500 my-2" />
                  <div className="flex justify-between items-end">
                    <span className="font-medium text-gray-200">Tổng cộng</span>
                    <span className="text-2xl font-black text-[#ff6200]">
                      {formatPrice(order.totalPrice)}
                    </span>
                  </div>
                  <p className="text-[10px] text-gray-400 italic mt-4 text-center">
                    (Giá đã bao gồm thuế VAT nếu có)
                  </p>
                </div>
              </div>

              <Button block size="large" className="rounded-xl font-bold uppercase text-xs h-12 shadow-sm">
                Xuất hóa đơn (PDF)
              </Button>
            </div>
          </div>
        </div>
        <div className="h-20"></div>
      </div>
      <Footer />
    </>
  );
}

// Lưu ý: Đảm bảo bạn đã import đủ icon từ @ant-design/icons
import { 
  FileSyncOutlined, 
  CarOutlined, 
  CheckCircleOutlined 
} from "@ant-design/icons";

export default OrderDetail;