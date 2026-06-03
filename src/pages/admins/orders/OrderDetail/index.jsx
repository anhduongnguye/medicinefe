import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { 
  FiArrowLeft, FiPackage, FiTruck, FiCheckCircle, 
  FiXCircle, FiUser, FiMapPin, FiPhone, FiCalendar 
} from "react-icons/fi";
import { Modal, message } from "antd"; // Import Ant Design components
import { getOrderById, updateOrderById } from "../../../../api/admins/order.api";

function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [isLoading, setLoading] = useState(true);
  const [isUpdating, setUpdating] = useState(false);

  useEffect(() => {
    const fetchOrderDetail = async () => {
      try {
        const response = await getOrderById(id);
        if (response.status === 200) {
          setOrder(response.data.data);
        }
      } catch (error) {
        console.error("Lỗi fetch đơn hàng:", error);
        message.error("Không thể tải thông tin đơn hàng");
      } finally {
        setLoading(false);
      }
    };
    fetchOrderDetail();
  }, [id]);

  // Logic cập nhật trạng thái tích hợp cả xác nhận và hủy đơn
  const handleUpdateStatus = (newStatus) => {
    const isCancel = newStatus === 'Cancelled';
    
    Modal.confirm({
      title: isCancel ? 'Xác nhận hủy đơn hàng' : 'Cập nhật trạng thái',
      content: isCancel 
        ? 'Bạn có chắc chắn muốn hủy đơn hàng này? Thao tác này không thể hoàn tác.' 
        : `Bạn có chắc chắn muốn chuyển đơn hàng sang trạng thái "${newStatus}"?`,
      okText: isCancel ? 'Hủy đơn' : 'Xác nhận',
      okType: isCancel ? 'danger' : 'primary',
      cancelText: 'Quay lại',
      centered: true,
      onOk: async () => {
        setUpdating(true);
        try {
          const response = await updateOrderById(id, { status: newStatus });
          if (response.status === 200) {
            setOrder((prev) => ({ ...prev, status: newStatus }));
            message.success(isCancel ? "Đã hủy đơn hàng thành công" : "Cập nhật thành công!");
          }
        } catch (error) {
          message.error(isCancel ? "Không thể hủy đơn, vui lòng thử lại" : "Lỗi cập nhật trạng thái");
        } finally {
          setUpdating(false);
        }
      },
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  if (isLoading) return <div className="p-10 text-center">Đang tải chi tiết đơn hàng...</div>;
  if (!order) return <div className="p-10 text-center text-red-500">Không tìm thấy đơn hàng!</div>;

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      {/* Header */}
      <div className="bg-white p-4 shadow-sm border-b">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <FiArrowLeft className="text-xl text-gray-600" />
            </button>
            <div>
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                Chi tiết đơn hàng <span className="text-orange-500 uppercase">#{order._id.slice(-8)}</span>
              </h2>
              <p className="text-xs text-gray-500 flex items-center gap-1">
                <FiCalendar /> Ngày đặt: {new Date(order.createdAt).toLocaleString('vi-VN')}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider
              ${order.status === 'Cancelled' ? 'bg-red-100 text-red-600' : 
                order.status === 'Delivered' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
              {order.status}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 px-4">
        
        {/* CỘT TRÁI: THÔNG TIN SẢN PHẨM & ĐỊA CHỈ */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-50 bg-gray-50/50 font-bold text-gray-700 flex items-center gap-2">
              <FiPackage className="text-orange-500" /> Danh sách sản phẩm ({order.orderItems.length})
            </div>
            <div className="divide-y divide-gray-100">
              {order.orderItems.map((item, index) => (
                <div key={index} className="p-4 flex items-center gap-4 hover:bg-gray-50 transition-colors">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg border border-gray-100" />
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-gray-800 line-clamp-1">{item.name}</h4>
                    <p className="text-xs text-gray-500 mt-1">SKU: {item.sku || 'N/A'}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-gray-800">{formatCurrency(item.price)}</div>
                    <div className="text-xs text-gray-500">Số lượng: x{item.quantity}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 bg-orange-50/50 border-t border-orange-100">
              <div className="flex justify-between items-center">
                <span className="text-gray-600 font-medium">Tổng thanh toán:</span>
                <span className="text-xl font-bold text-orange-600">{formatCurrency(order.totalPrice)}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <FiMapPin className="text-orange-500" /> Thông tin giao hàng
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="space-y-1">
                <p className="text-gray-500 text-[10px] font-bold uppercase">Người nhận</p>
                <p className="font-semibold text-gray-800 flex items-center gap-2"><FiUser className="text-gray-400" /> {order.shippingAddress.name}</p>
              </div>
              <div className="space-y-1">
                <p className="text-gray-500 text-[10px] font-bold uppercase">Số điện thoại</p>
                <p className="font-semibold text-gray-800 flex items-center gap-2"><FiPhone className="text-gray-400" /> {order.shippingAddress.phone}</p>
              </div>
              <div className="sm:col-span-2 space-y-1 pt-2 border-t border-gray-50">
                <p className="text-gray-500 text-[10px] font-bold uppercase">Địa chỉ</p>
                <p className="text-gray-700 italic">{order.shippingAddress.address}</p>
              </div>
            </div>
          </div>
        </div>

        {/* CỘT PHẢI: HÀNH ĐỘNG XỬ LÝ */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <h3 className="font-bold text-gray-800 mb-4">Xử lý đơn hàng</h3>
            
            <div className="space-y-3">
              {/* Nút Hủy Đơn: Ẩn nếu đã giao thành công hoặc đã hủy */}
              {!['Delivered', 'Cancelled'].includes(order.status) && (
                <button 
                  disabled={isUpdating}
                  onClick={() => handleUpdateStatus('Cancelled')}
                  className="w-full py-2.5 px-4 border-2 border-red-100 text-red-600 rounded-lg text-sm font-bold hover:bg-red-50 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <FiXCircle /> Hủy đơn hàng này
                </button>
              )}

              <div className="pt-4 border-t border-gray-100">
                <p className="text-[10px] font-bold text-gray-400 uppercase mb-3 tracking-widest">Quy trình vận chuyển</p>
                <div className="flex flex-col gap-2">
                  {order.status === 'Pending' && (
                    <button disabled={isUpdating} onClick={() => handleUpdateStatus('Confirmed')} className="btn-status bg-indigo-500 text-white">Xác nhận đơn hàng</button>
                  )}
                  {order.status === 'Confirmed' && (
                    <button disabled={isUpdating} onClick={() => handleUpdateStatus('Shipping')} className="btn-status bg-blue-500 text-white flex items-center justify-center gap-2"><FiTruck /> Giao cho đơn vị vận chuyển</button>
                  )}
                  {order.status === 'Shipping' && (
                    <button disabled={isUpdating} onClick={() => handleUpdateStatus('Delivered')} className="btn-status bg-green-500 text-white flex items-center justify-center gap-2"><FiCheckCircle /> Đã giao hàng</button>
                  )}
                  
                  {['Delivered', 'Cancelled'].includes(order.status) && (
                    <div className="p-4 bg-gray-50 rounded-lg text-center text-sm text-gray-500 italic border border-dashed border-gray-200">
                      Đơn hàng đã kết thúc luồng xử lý.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-orange-50 rounded-xl p-5 border border-orange-100">
             <h4 className="text-sm font-bold text-orange-800 mb-2">Ghi chú cho Admin:</h4>
             <ul className="text-[11px] text-orange-700 space-y-2 list-disc ml-4 leading-relaxed">
               <li>Kiểm tra kỹ số lượng tồn kho trước khi bấm <strong>Xác nhận</strong>.</li>
               <li>Thao tác <strong>Hủy đơn</strong> sẽ không thể hoàn tác trong bất kỳ trường hợp nào.</li>
               <li>Đảm bảo Đơn vị vận chuyển đã lấy hàng trước khi chuyển sang <strong>Giao cho ĐVVC</strong>.</li>
             </ul>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .btn-status {
          @apply w-full py-3 px-4 rounded-lg text-sm font-bold shadow-sm hover:opacity-90 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed;
        }
      `}} />
    </div>
  );
}

export default OrderDetail;