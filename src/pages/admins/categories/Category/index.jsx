import { useEffect, useState } from "react";
// Import đúng API của category
import { getCategories } from "../../../../api/admins/category.api"; 
import { FiArrowLeftCircle } from "react-icons/fi";
import { GoSearch } from "react-icons/go";
import { Link } from "react-router-dom"; // Đảm bảo đúng thư viện router bạn dùng

function Category() {
  const [categories, setCategories] = useState([]);
  const [isLoading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const response = await getCategories();
        // Dựa trên logic BE bạn vừa sửa: return res.status(200).json({message: "...", data});
        if (response.status === 200) {
          setCategories(response.data.data);
        }
      } catch (error) {
        console.error("Lỗi khi lấy danh sách category:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchApi();
  }, []);

  if (isLoading) return <div className="p-4 text-center font-medium">Đang tải dữ liệu...</div>;

  return (
    <div>
      <div>
        <div className="w-full bg-white p-4">
          <div className="flex justify-between items-center py-2">
            <div className="flex items-center text-sm font-medium gap-x-1">
              <FiArrowLeftCircle className="mr-1 cursor-pointer" />
              <h2>Category</h2>
            </div>
            <Link to="/admin/categories/create" className="px-4 py-1 bg-orange-500 text-white rounded-md text-sm hover:bg-orange-600">
              + Thêm mới
            </Link>
          </div>
        </div>

        {/* Thanh tìm kiếm */}
        <div className="p-4 bg-white m-4 mb-0 rounded-md">
          <div className="flex items-center border border-gray-200 w-fit rounded-lg overflow-hidden">
            <input 
              type="text" 
              placeholder="Tìm kiếm danh mục..." 
              className="border-r border-gray-200 px-3 py-1 focus:outline-none w-64" 
            />
            <div className="p-2 bg-gray-200 cursor-pointer hover:bg-gray-300">
              <GoSearch />
            </div>
          </div>
        </div>

        <div className="p-4">
          <div className="p-2 bg-white rounded-md shadow-sm">
            <table className="w-full">
              <thead className="text-left">
                <tr className="bg-gray-100 border-b border-gray-200">
                  <th className="p-3 w-10"><input type="checkbox" /></th>
                  <th className="p-3 font-semibold text-sm">Hình ảnh</th>
                  <th className="p-3 font-semibold text-sm">Tên danh mục</th>
                  <th className="p-3 font-semibold text-sm">Mô tả</th>
                  <th className="p-3 font-semibold text-sm text-center">Trạng thái</th>
                  <th className="p-3 font-semibold text-sm text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {categories.length > 0 ? (
                  categories.map((item, index) => (
                    <tr className="hover:bg-orange-50 border-b border-gray-100 transition-colors" key={item._id || index}>
                      <td className="p-3">
                        <input type="checkbox" />
                      </td>
                      <td className="p-3">
                        {item.image ? (
                          <img 
                            src={item.image} 
                            alt={item.name} 
                            className="w-12 h-12 object-cover rounded-md border border-gray-200"
                          />
                        ) : (
                          <div className="w-12 h-12 bg-gray-200 rounded-md flex items-center justify-center text-[10px] text-gray-500">No Img</div>
                        )}
                      </td>
                      <td className="p-3 font-medium text-gray-800">
                        {item.name}
                      </td>
                      <td className="p-3 text-gray-600 text-sm max-w-xs truncate">
                        {item.description || "---"}
                      </td>
                      <td className="p-3 text-center">
                        <span className={`px-2 py-1 rounded-full text-xs ${item.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {item.isActive ? "Hoạt động" : "Ngừng hoạt động"}
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        <Link 
                          to={`/admin/categories/${item._id}`} 
                          className="text-orange-500 hover:text-orange-700 font-medium text-sm"
                        >
                          Xem chi tiết
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="p-10 text-center text-gray-500">
                      Không có dữ liệu danh mục nào.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Category;