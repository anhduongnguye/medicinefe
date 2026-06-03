import { useEffect, useState } from "react";
import { GoSearch, GoPlus, GoPencil, GoTrash, GoEye } from "react-icons/go";
import { Link } from "react-router-dom";
import { getProducts } from "../../../../api/admins/product.api";

function Product() {
  const [products, setProducts] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const [isError, setError] = useState(false);

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const response = await getProducts();
        if (response.status === 200) {
          // Giả sử API trả về mảng nằm trong response.data.data
          setProducts(response.data.data);
        }
      } catch (error) {
        console.error("Lỗi:", error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchApi();
  }, []);

  // Hàm định dạng tiền tệ
  const formatVND = (price) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  };

  if (isLoading) return <div className="p-10 text-center font-medium text-gray-500">Đang tải danh sách sản phẩm...</div>;
  if (isError) return <div className="p-10 text-center font-medium text-red-500">Đã có lỗi xảy ra khi tải dữ liệu!</div>;

  return (
    <div className="p-6">
      {/* Header & Bộ lọc */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <h1 className="text-2xl font-bold text-gray-800">Quản lý sản phẩm</h1>

        <div className="flex items-center gap-3">
          <div className="relative">
            <GoSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Tìm kiếm sản phẩm..."
              className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-64"
            />
          </div>
          <Link
            to="/admin/products/create"
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <GoPlus /> Thêm mới
          </Link>
        </div>
      </div>

      {/* Danh sách sản phẩm dạng bảng */}
      <div className="bg-white rounded-xl shadow overflow-hidden border border-gray-200">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 text-gray-600 uppercase text-xs font-semibold">
            <tr>
              <th className="px-6 py-4">Sản phẩm</th>
              <th className="px-6 py-4">Thương hiệu</th>
              <th className="px-6 py-4">Giá bán</th>
              <th className="px-6 py-4">Tồn kho</th>
              <th className="px-6 py-4">Trạng thái</th>
              <th className="px-6 py-4 text-center">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {products.map((item) => (
              <tr key={item._id} className="hover:bg-gray-50 transition-colors">
                {/* Thông tin chính */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={item.images?.[0] || "https://via.placeholder.com/50"}
                      alt={item.name}
                      className="w-12 h-12 rounded-lg object-cover border"
                    />
                    <div>
                      <div className="font-medium text-gray-900 line-clamp-1">{item.name}</div>
                      <div className="text-xs text-gray-500">SKU: {item.variants?.[0]?.sku || "N/A"}</div>
                    </div>
                  </div>
                </td>

                {/* Thương hiệu */}
                <td className="px-6 py-4 text-gray-600 italic">
                  {item.specifications?.brand || "Không rõ"}
                </td>

                {/* Giá (Lấy variant đầu tiên) */}
                <td className="px-6 py-4">
                  <div className="text-sm font-semibold text-blue-600">
                    {formatVND(item.variants?.[0]?.price || 0)}
                  </div>
                  {item.variants?.[0]?.compare_at_price > 0 && (
                    <div className="text-xs text-gray-400 line-through">
                      {formatVND(item.variants[0].compare_at_price)}
                    </div>
                  )}
                </td>

                {/* Tồn kho */}
                <td className="px-6 py-4 text-sm text-gray-600">
                  {item.variants?.[0]?.stock_quantity || 0} sản phẩm
                </td>

                {/* Trạng thái */}
                <td className="px-6 py-4">
                  {item.isActive ? (
                    <span className="px-2 py-1 text-xs font-medium text-green-700 bg-green-100 rounded-full">Đang bán</span>
                  ) : (
                    <span className="px-2 py-1 text-xs font-medium text-red-700 bg-red-100 rounded-full">Ngừng bán</span>
                  )}
                </td>

                {/* Hành động */}
                <td className="px-6 py-4">
                  <div className="flex justify-center gap-2">
                    <Link
                      to={`/admin/products/${item._id}`} // Link đến trang chi tiết
                      className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                      title="Xem chi tiết"
                    >
                      <GoEye size={18} />
                    </Link>
                    <Link
                      to={`/admin/products/edit/${item._id}`}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Sửa"
                    >
                      <GoPencil size={18} />
                    </Link>
                    <button
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Xóa"
                      onClick={() => alert(`Xóa sản phẩm: ${item.name}?`)}
                    >
                      <GoTrash size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Nếu mảng trống */}
        {products.length === 0 && (
          <div className="p-10 text-center text-gray-500">
            Không có sản phẩm nào để hiển thị.
          </div>
        )}
      </div>
    </div>
  );
}

export default Product;