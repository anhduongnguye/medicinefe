
import { Link } from "react-router-dom";
import { getCategories } from "../../../../api/public/category";
import { useEffect, useState } from "react";

function Category() {
  const [categories, setCategories] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const [isError, setError] = useState(false);

  const bgColors = [
    "bg-[#f1f1f5]", "bg-[#fcfdcd]", "bg-[#e9ebff]", "bg-[#d4f5ff]", 
    "bg-[#f7dfdf]", "bg-[#e2f6f7]", "bg-[#ffebf9]", "bg-[#e8f1ea]", "bg-[#f9e9e1]"
  ];

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const response = await getCategories();
        if (response.status === 200) {
          setCategories(response.data.data);
        }
      } catch (error) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchApi();
  }, []);

  if (isLoading) return <div className="p-4 text-center">Đang tải...</div>;
  if (isError) return <div className="p-4 text-center text-red-500">Lỗi tải dữ liệu...</div>;

  return (
    <div className="bg-white rounded-[10px] p-[5px_10px_10px] shadow-sm max-w-[1340px] mx-auto mb-5">
      {/* Tiêu đề */}
      <div className="py-[10px] px-0 border-b border-[#f1f1f1] mb-3">
        <h2 className="text-[15px] font-bold uppercase text-[#333]">Danh mục quan tâm</h2>
      </div>

      {/* Danh sách danh mục - Ép 1 hàng và cho phép cuộn ngang */}
      <div className="flex flex-nowrap overflow-x-auto gap-[10px] pb-2 scrollbar-hide no-scrollbar custom-scroll">
        {categories.map((category, index) => (
          <div
            key={category.id || index}
            className={`flex-none w-[124px] rounded-[10px] p-2 transition-transform duration-300 hover:shadow-md ${
              bgColors[index % bgColors.length]
            }`}
          >
            <Link
              to={`/categories/${category.id || index}`}
              className="flex flex-col items-center group"
            >
              {/* Khung ảnh */}
              <div className="w-[90px] h-[90px] mb-2 flex items-center justify-center rounded-lg overflow-hidden">
                <img
                  src={category.image || "https://media.hcdn.vn/catalog/category/cham-soc-da-mat-250x250-1774237921_img_120x120_17b03c_fit_center.jpg"}
                  alt={category.name}
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              
              {/* Tên danh mục */}
              <h3 className="text-[13px] text-[#333] text-center leading-[16px] font-medium line-clamp-2 min-h-[32px] group-hover:text-green-700">
                {category.name}
              </h3>
            </Link>
          </div>
        ))}
      </div>

      {/* Thêm CSS inline để ẩn thanh scrollbar nếu muốn giao diện mượt như slider */}
      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scroll::-webkit-scrollbar {
          height: 4px;
        }
        .custom-scroll::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        .custom-scroll::-webkit-scrollbar-thumb {
          background: #ccc;
          border-radius: 10px;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </div>
  );
}

export default Category;