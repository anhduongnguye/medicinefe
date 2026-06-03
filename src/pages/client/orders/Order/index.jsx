import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Footer from "../../../../layouts/public/PublicLayout/footer";
import { getOrders, updateOrderById } from "../../../../api/client/order.api";
import { message, Modal, Empty, Tag, Button } from 'antd';
import { 
  ShoppingOutlined, 
  ClockCircleOutlined, 
  CheckCircleOutlined, 
  CloseCircleOutlined, 
  CarOutlined,
  FileSyncOutlined,
  BoxPlotOutlined
} from '@ant-design/icons';

function Order() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const [isError, setError] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const response = await getOrders();
        if (response.status === 200) {
          setOrders(response?.data?.data || []);
        }
      } catch (error) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchApi();
  }, []);

  const handleCancelOrder = (orderId) => {
    Modal.confirm({
      title: 'Xác nhận hủy đơn hàng',
      content: 'Bạn có chắc chắn muốn hủy đơn hàng này? Thao tác này không thể hoàn tác.',
      okText: 'Hủy đơn',
      okType: 'danger',
      cancelText: 'Quay lại',
      centered: true,
      onOk: async () => {
        try {
          const response = await updateOrderById(orderId);
          if (response.status === 200) {
            setOrders((prev) =>
              prev.map((item) =>
                item._id === orderId ? { ...item, status: "Cancelled" } : item
              )
            );
            messageApi.success("Đã hủy đơn hàng thành công");
          }
        } catch (error) {
          messageApi.error("Không thể hủy đơn, vui lòng liên hệ CSKH");
        }
      },
    });
  };

  const getStatusConfig = (status) => {
    switch (status) {
      case "Pending": 
        return { text: "Chờ xác nhận", color: "orange", icon: <ClockCircleOutlined /> };
      case "Confirmed": 
        return { text: "Đã xác nhận", color: "blue", icon: <FileSyncOutlined /> };
      case "Shipping": 
        return { text: "Đang giao hàng", color: "purple", icon: <CarOutlined /> };
      case "Delivered": 
        return { text: "Giao thành công", color: "green", icon: <CheckCircleOutlined /> };
      case "Cancelled": 
        return { text: "Đã hủy", color: "default", icon: <CloseCircleOutlined /> };
      default: 
        return { text: status, color: "default", icon: <BoxPlotOutlined /> };
    }
  };

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1a4b32] mx-auto mb-4"></div>
            <p className="text-gray-500">Đang tải danh sách đơn hàng...</p>
        </div>
    </div>
  );

  if (isError) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center p-10 bg-white shadow rounded">
            <p className="text-red-500 font-bold">Có lỗi xảy ra khi tải dữ liệu!</p>
            <Button onClick={() => window.location.reload()} className="mt-4">Thử lại</Button>
        </div>
    </div>
  );

  return (
    <>
      {contextHolder}
      <div className="bg-[#f8f9fa] min-h-screen py-10 font-sans container max-w-[1340px] mx-auto">
        <div className="max-w-4xl mx-auto px-4">
          
          {/* Header & Breadcrumb */}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
                <h1 className="text-2xl font-black text-[#1a4b32] flex items-center gap-2 uppercase tracking-tight">
                <ShoppingOutlined /> Đơn hàng của tôi
                </h1>
                <p className="text-sm text-gray-500 mt-1">Quản lý và theo dõi trạng thái các đơn hàng của bạn</p>
            </div>
            <nav className="text-sm text-gray-400 bg-white px-4 py-2 rounded-full shadow-sm">
              <Link to="/" className="hover:text-[#1a4b32] transition-colors">Trang chủ</Link>
              <span className="mx-2">/</span>
              <span className="text-gray-800 font-medium">Lịch sử đơn hàng</span>
            </nav>
          </div>

          {orders.length === 0 ? (
            <div className="bg-white p-20 rounded-lg shadow-sm text-center border-2 border-dashed border-gray-200">
              <Empty 
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description={<span className="text-gray-400">Bạn chưa có đơn hàng nào trong danh sách</span>} 
              />
              <Link to="/" className="mt-6 inline-block bg-[#ff6200] hover:bg-[#e65900] text-white px-10 py-3 rounded-md uppercase font-bold text-sm transition-all shadow-lg shadow-orange-200">
                Mua sắm ngay
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => {
                const statusInfo = getStatusConfig(order.status);
                return (
                  <div key={order._id} className="bg-white shadow-sm border border-gray-100 rounded-lg overflow-hidden transition-all hover:shadow-md">
                    
                    {/* Top Bar: ID & Status */}
                    <div className="px-6 py-4 border-b flex flex-wrap justify-between items-center bg-gray-50/50 gap-3">
                      <div className="flex items-center gap-3">
                        <span className="bg-[#1a4b32] text-white text-[10px] px-2 py-0.5 rounded font-bold uppercase">Mã đơn</span>
                        <span className="font-bold text-gray-700 text-sm tracking-wider">#{order._id.slice(-8).toUpperCase()}</span>
                        <span className="text-gray-300">|</span>
                        <span className="text-gray-400 text-xs italic">{new Date(order.createdAt).toLocaleString("vi-VN")}</span>
                      </div>
                      <Tag icon={statusInfo.icon} color={statusInfo.color} className="font-bold uppercase px-3 py-1 rounded-full m-0 border-none shadow-sm">
                        {statusInfo.text}
                      </Tag>
                    </div>

                    {/* Body: Product Items */}
                    <div className="p-6">
                      <div className="space-y-6">
                        {order.orderItems.map((item) => (
                          <div key={item._id} className="flex gap-5 items-center group">
                            <div className="w-20 h-20 flex-shrink-0 border border-gray-100 rounded-lg overflow-hidden bg-white p-1 group-hover:border-[#1a4b32] transition-colors">
                              <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="text-sm md:text-base font-bold text-gray-800 line-clamp-1 hover:text-[#1a4b32] cursor-default transition-colors">
                                {item.name}
                              </h3>
                              <div className="flex items-center gap-4 mt-2">
                                <span className="text-xs font-semibold px-2 py-0.5 bg-gray-100 text-gray-500 rounded">x{item.quantity}</span>
                                <span className="text-xs text-gray-400 font-medium">Giá: {item.price ? item.price.toLocaleString("vi-VN") : "0"} ₫</span>
                              </div>
                            </div>
                            <div className="text-right hidden sm:block">
                              <span className="text-[#1a4b32] font-black text-sm">
                                {(item.price * item.quantity).toLocaleString("vi-VN")} ₫
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Bar: Action & Total */}
                    <div className="px-6 py-4 bg-[#fcfcfc] border-t flex flex-col sm:flex-row justify-between items-center gap-5">
                      <div className="flex items-center gap-3 w-full sm:w-auto">
                         {order.status === "Pending" && (
                            <Button 
                              danger 
                              onClick={() => handleCancelOrder(order._id)}
                              className="font-bold uppercase text-[10px] h-9 px-4 rounded shadow-sm"
                            >
                              Hủy đơn
                            </Button>
                         )}
                         <Link to={`/client/orders/${order._id}`} state={{ order }} className="flex-1 sm:flex-none">
                            <Button className="w-full border-[#1a4b32] text-[#1a4b32] hover:bg-[#1a4b32] hover:text-white font-bold uppercase text-[10px] h-9 px-6 rounded shadow-sm transition-all">
                                Chi tiết đơn hàng
                            </Button>
                         </Link>
                      </div>

                      <div className="flex items-baseline gap-3 ml-auto">
                        <span className="text-xs text-gray-500 font-medium uppercase tracking-widest">Tổng thanh toán:</span>
                        <span className="text-2xl font-black text-[#ff6200]">
                          {order.totalPrice.toLocaleString("vi-VN")} ₫
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
        <div className="h-20"></div> {/* Spacer */}
      </div>
      <Footer />
    </>
  );
}

export default Order;