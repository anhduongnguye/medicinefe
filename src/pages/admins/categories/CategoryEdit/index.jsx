import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getCategoryById, updateCategoryById } from "../../../../api/admins/category.api"; // Giả định đường dẫn api của bạn
import { validateFormData } from "../../../../helpers/checkFormData";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { FiArrowLeftCircle } from "react-icons/fi";
import { message } from 'antd';

function CategoryEdit() {
  const { id: categoryId } = useParams();
  const [category, setCategory] = useState({});
  const [formData, setFormData] = useState({});
  const [isLoading, setLoading] = useState(true);
  const [messageApi, contextHolder] = message.useMessage();

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const response = await getCategoryById(categoryId);
        console.log(response.data.data)
        if (response.status === 200) {
          const data = response.data.data;
          setCategory(data);
          setFormData(data);
          setLoading(false);
        }
      } catch (error) {
        messageApi.error("Không thể tải thông tin danh mục!");
      }
    };
    fetchApi();
  }, [categoryId]);

  const handleChange_information = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: value === "true" ? true : value === "false" ? false : value 
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Kiểm tra dữ liệu thay đổi
    let data = validateFormData({ initFormData: category, formData });
    
    if (!Object.keys(data).length) {
      messageApi.warning('Vui lòng thay đổi thông tin trước khi lưu!');
      return;
    }

    try {
      const response = await updateCategoryById(categoryId, data);
      if (response.status === 200) {
        setCategory(response.data.data);
        messageApi.success('Cập nhật danh mục thành công!');
      }
    } catch (error) {
      messageApi.error('Cập nhật thất bại!');
    }
  };

  const handleClick_cancel = () => {
    setFormData(category);
    messageApi.success('Đã hoàn tác thay đổi!');
  };

  if (isLoading) return <div className="p-10">Loading...</div>;

  return (
    <div>
      {contextHolder}
      {/* Header & Breadcrumbs */}
      <div className="w-full bg-white p-4 pb-0 sticky top-0 left-0 right-0 border-b border-gray-200 z-10">
        <div className="flex justify-between items-center">
          <div className="flex items-center text-sm font-medium gap-x-1">
            <Link className="flex items-center text-orange-600" to={"/admin/categories"}>
              <FiArrowLeftCircle className="mr-2" />
              <h2>Categories</h2>
              <MdOutlineKeyboardArrowRight className="text-lg text-gray-400" />
            </Link>
            <Link to={`/admin/categories/${categoryId}`} className="flex items-center">
              <h2>Detail</h2>
              <MdOutlineKeyboardArrowRight className="text-gray-400 text-lg" />
            </Link>
            <span className="text-gray-500">Edit</span>
          </div>
        </div>
        <div className="w-fit px-4 py-2 mt-1 border-b-2 border-orange-500 font-semibold">
          Chỉnh sửa danh mục
        </div>
      </div>

      {/* Form Edit */}
      <div className="m-4 p-6 bg-white rounded-md shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-medium mb-1">Tên danh mục *</label>
            <input 
              type="text" 
              name="name" // Hoặc "name" tùy vào schema của bạn
              className="border border-gray-300 rounded-md w-full max-w-md px-3 py-2 focus:border-orange-500 outline-none" 
              value={formData.name || ""} 
              onChange={handleChange_information} 
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Mô tả</label>
            <textarea 
              name="description" 
              rows="4"
              className="border border-gray-300 rounded-md w-full max-w-md px-3 py-2 focus:border-orange-500 outline-none" 
              value={formData.description || ""} 
              onChange={handleChange_information}
            ></textarea>
          </div>

          <div>
            <label className="block font-medium mb-1">Trạng thái *</label>
            <select 
              name="isActive" 
              className="border border-gray-300 rounded-md w-full max-w-md px-3 py-2 focus:border-orange-500 outline-none"
              value={formData.isActive} 
              onChange={handleChange_information}
            >
              <option value={true}>Hoạt động</option>
              <option value={false}>Dừng hoạt động</option>
            </select>
          </div>

          <div className="pt-4 flex gap-x-3">
            <button 
              type="button"
              onClick={handleClick_cancel} 
              className="px-6 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
            >
              Hủy thay đổi
            </button>
            <button 
              type="submit" 
              className="px-6 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition-colors"
            >
              Lưu cập nhật
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CategoryEdit;