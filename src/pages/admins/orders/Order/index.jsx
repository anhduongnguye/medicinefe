import { useEffect, useState } from "react";
import { getOrders } from "../../../../api/admins/order.api";
import { FiArrowLeftCircle, FiEye, FiDownload } from "react-icons/fi";
import { GoSearch } from "react-icons/go";
import { Link } from "react-router-dom";

function Order() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const [isError, setError] = useState(false);

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const response = await getOrders();
        if (response.status === 200) {
          // Giả sử response.data.data là mảng các order bạn đã gửi ở trên
          setOrders(response.data.data);
        }
      } catch (error) {
        console.error("Lỗi khi lấy danh sách đơn hàng:", error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchApi();
  }, []);

  // Hàm helper để render Badge trạng thái
  const renderStatus = (status) => {
    const statusMap = {
      Pending: "bg-yellow-100 text-yellow-700 border-yellow-200",
      Processing: "bg-blue-100 text-blue-700 border-blue-200",
      Delivered: "bg-green-100 text-green-700 border-green-200",
      Cancelled: "bg-red-100 text-red-700 border-red-200",
    };
    return (
      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusMap[status] || "bg-gray-100 text-gray-700"}`}>
        {status}
      </span>
    );
  };

  // Hàm format tiền tệ VNĐ
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  if (isLoading) return <div className="p-10 text-center font-medium text-gray-500">Đang tải danh sách đơn hàng...</div>;
  if (isError) return <div className="p-10 text-center font-medium text-red-500">Đã có lỗi xảy ra khi tải dữ liệu!</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="w-full bg-white p-4 shadow-sm">
        <div className="flex justify-between items-center py-2">
          <div className="flex items-center text-sm font-medium gap-x-2">
            <FiArrowLeftCircle className="text-xl cursor-pointer text-gray-400 hover:text-orange-500 transition-colors" />
            <h2 className="text-lg font-bold text-gray-800">Quản lý đơn hàng</h2>
          </div>
          <button className="flex items-center gap-2 px-4 py-1.5 bg-white border border-gray-300 text-gray-700 rounded-md text-sm hover:bg-gray-50 transition-all shadow-sm">
            <FiDownload /> Xuất báo cáo
          </button>
        </div>
      </div>

      {/* Filter & Search Area */}
      <div className="p-4 bg-white m-4 mb-0 rounded-t-xl border-x border-t border-gray-100">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden focus-within:border-orange-400 transition-colors">
            <input 
              type="text" 
              placeholder="Tìm theo ID, tên khách hàng..." 
              className="px-4 py-2 focus:outline-none w-72 text-sm" 
            />
            <div className="p-2.5 bg-gray-50 border-l border-gray-200 cursor-pointer hover:bg-orange-50 hover:text-orange-600 transition-colors">
              <GoSearch />
            </div>
          </div>
          
          <div className="flex gap-2">
            {['Tất cả', 'Pending', 'Cancelled'].map((tab) => (
              <button key={tab} className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${tab === 'Tất cả' ? 'bg-orange-50 text-orange-600' : 'text-gray-500 hover:bg-gray-100'}`}>
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table Area */}
      <div className="px-4 pb-8">
        <div className="bg-white rounded-b-xl shadow-sm overflow-hidden border-x border-b border-gray-100">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-y border-gray-100">
                <th className="p-4 w-10"><input type="checkbox" className="rounded text-orange-500 focus:ring-orange-500" /></th>
                <th className="p-4 font-semibold text-xs uppercase text-gray-500 tracking-wider">Mã đơn / Ngày</th>
                <th className="p-4 font-semibold text-xs uppercase text-gray-500 tracking-wider">Khách hàng</th>
                <th className="p-4 font-semibold text-xs uppercase text-gray-500 tracking-wider">Sản phẩm</th>
                <th className="p-4 font-semibold text-xs uppercase text-gray-500 tracking-wider text-center">Tổng tiền</th>
                <th className="p-4 font-semibold text-xs uppercase text-gray-500 tracking-wider text-center">Trạng thái</th>
                <th className="p-4 font-semibold text-xs uppercase text-gray-500 tracking-wider text-right">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.length > 0 ? (
                orders.map((order) => (
                  <tr className="hover:bg-orange-50/30 transition-colors" key={order._id}>
                    <td className="p-4">
                      <input type="checkbox" className="rounded text-orange-500 focus:ring-orange-500" />
                    </td>
                    <td className="p-4">
                      <div className="text-sm font-bold text-gray-700 uppercase">#{order._id.slice(-6)}</div>
                      <div className="text-[11px] text-gray-400">{new Date(order.createdAt).toLocaleDateString('vi-VN')}</div>
                    </td>
                    <td className="p-4">
                      <div className="text-sm font-medium text-gray-800">{order.shippingAddress.name}</div>
                      <div className="text-xs text-gray-500 italic">{order.shippingAddress.phone}</div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center -space-x-3 overflow-hidden">
                        {order.orderItems.slice(0, 3).map((item, idx) => (
                          <img 
                            key={idx}
                            src={item.image} 
                            className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover" 
                            title={item.name}
                            alt="product"
                          />
                        ))}
                        {order.orderItems.length > 3 && (
                          <span className="flex items-center justify-center h-8 w-8 rounded-full bg-gray-100 text-[10px] font-bold text-gray-600 ring-2 ring-white">
                            +{order.orderItems.length - 3}
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] mt-1 text-gray-500 truncate max-w-[180px]">
                        {order.orderItems[0].name} {order.orderItems.length > 1 ? '...' : ''}
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <span className="text-sm font-bold text-orange-600">{formatCurrency(order.totalPrice)}</span>
                    </td>
                    <td className="p-4 text-center">
                      {renderStatus(order.status)}
                    </td>
                    <td className="p-4 text-right">
                      <Link 
                        to={`/admin/orders/${order._id}`} 
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-orange-500 text-white rounded-md text-xs font-bold hover:bg-orange-600 transition-all shadow-sm hover:shadow-orange-200"
                      >
                        <FiEye /> Chi tiết
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="p-20 text-center">
                    <div className="flex flex-col items-center justify-center text-gray-400">
                      <GoSearch className="text-4xl mb-2" />
                      <p>Không tìm thấy đơn hàng nào.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Order;