import { useRef, useState } from "react";
import { createCategory } from "../../../../api/admins/category.api";
import { validateFormData } from "../../../../helpers/checkFormData";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { FiArrowLeftCircle } from "react-icons/fi";
import { notification } from 'antd';

function CategoryCreate() {
  const formRef = useRef(null);
  
  const initFormData = { 
    name: "", 
    description: "", 
    image: "", 
    isActive: true 
  };
  
  const [formData, setFormData] = useState(initFormData);
  const [notif, setNotification] = useState("");
  
  // Thông báo Ant Design
  const [api, contextHolder] = notification.useNotification();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Kiểm tra dữ liệu
    const data = validateFormData({ initFormData, formData });
    
    if (!formData.name.trim()) {
      setNotification("Vui lòng nhập tên danh mục!");
      setTimeout(() => setNotification(""), 2000);
      return;
    }

    try {
      const response = await createCategory(formData); // Gửi toàn bộ formData hoặc data đã validate
      
      if (response.status === 201 || response.status === 200) {
        setFormData(initFormData);
        api.success({
          message: 'Thành công',
          description: "Tạo danh mục mới thành công!",
          duration: 2,
        });
      }
    } catch (error) {
      console.error(error);
      api.error({
        message: 'Lỗi',
        description: error.response?.data?.message || "Tạo thất bại, vui lòng thử lại!",
        duration: 2,
      });
    }
  };

  const handleChange_formData = (e) => {
    const { name, value } = e.target;
    const finalValue = name === "isActive" ? (value === "true") : value;
    setFormData(prev => ({ ...prev, [name]: finalValue }));
  };

  return (
    <div>
      {contextHolder}
      {/* Header hướng dẫn */}
      <div className="w-full bg-white p-4 pb-0">
        <div className="flex justify-between items-center">
          <div className="flex items-center text-sm font-medium gap-x-1">
            <FiArrowLeftCircle className="mr-1" />
            <h2>Categories</h2>
            <MdOutlineKeyboardArrowRight className="text-gray-500 text-lg" />
            <h2 className="text-gray-500">Create</h2>
          </div>
          <div className="px-5 py-1 bg-orange-500 w-fit rounded-md cursor-pointer">
            <h2 className="text-black">View All</h2>
          </div>
        </div>
        <div className="w-fit px-4 py-2 border-b-2 border-orange-500 mt-2">
          Create
        </div>
      </div>

      {/* Form nhập liệu */}
      <div className="bg-white border border-gray-200 w-full mt-4 p-4 rounded-md m-4">
        <form ref={formRef} onSubmit={handleSubmit}>
          {/* Tên Category */}
          <div>
            <label htmlFor="cat-name" className="block my-2 font-medium">Tên danh mục *</label>
            <input 
              type="text" 
              id="cat-name" 
              name="name" 
              className="border border-gray-500 rounded-md my-2 w-72 px-3 py-2 focus:outline-none focus:border-orange-500" 
              placeholder="Ví dụ: Điện thoại, Laptop..." 
              value={formData.name} 
              onChange={handleChange_formData} 
              required
            />
          </div>

          {/* Mô tả */}
          <div>
            <label htmlFor="cat-description" className="block my-2 font-medium">Mô tả</label>
            <input 
              type="text" 
              id="cat-description" 
              name="description" 
              className="border border-gray-500 rounded-md my-2 w-72 px-3 py-2 focus:outline-none focus:border-orange-500" 
              placeholder="Mô tả ngắn gọn" 
              value={formData.description} 
              onChange={handleChange_formData} 
            />
          </div>

          {/* Đường dẫn ảnh (Image URL) */}
          <div>
            <label htmlFor="cat-image" className="block my-2 font-medium">Đường dẫn ảnh (URL)</label>
            <input 
              type="text" 
              id="cat-image" 
              name="image" 
              className="border border-gray-500 rounded-md my-2 w-72 px-3 py-2 focus:outline-none focus:border-orange-500" 
              placeholder="https://example.com/image.png" 
              value={formData.image} 
              onChange={handleChange_formData} 
            />
          </div>

          {/* Trạng thái */}
          <div>
            <label htmlFor="cat-isActive" className="block my-2 font-medium">Trạng thái *</label>
            <select 
              name="isActive" 
              id="cat-isActive" 
              value={formData.isActive} 
              className="border border-gray-500 w-72 px-3 py-2 rounded-md my-2 focus:outline-none focus:border-orange-500" 
              onChange={handleChange_formData}
            >
              <option value={true}>Hoạt động</option>
              <option value={false}>Không hoạt động</option>
            </select>
          </div>

          {/* Thông báo lỗi nhanh */}
          {notif && (
            <div>
              <h3 className="text-red-500 text-md my-2">{notif}</h3>
            </div>
          )}

          <div>
            <button 
              type="submit" 
              className="px-6 py-2 border border-gray-500 mt-3 cursor-pointer rounded-md bg-white hover:bg-orange-500 hover:text-white transition-all"
            >
              Thêm mới
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CategoryCreate;