import { useNavigate, useParams } from "react-router"
import { useEffect, useState } from "react";
import { deleteCategoryById, getCategoryById } from "../../../../api/admins/category.api"
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { FiArrowLeftCircle } from "react-icons/fi";
import { Link } from "react-router-dom";
import { notification } from 'antd';
import { IoTrashBinOutline } from "react-icons/io5";
import { CiEdit } from "react-icons/ci";

function CategoryDetail() {
  const { id: categoryId } = useParams()
  const [category, setCategory] = useState({})
  const [isLoading, setLoading] = useState(true)
  const navigate = useNavigate()
  
  // Thông báo
  const [api, contextHolder] = notification.useNotification();

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const response = await getCategoryById(categoryId)
        if (response.status == 200) {
          console.log("gau")
          setCategory(response.data.data)
          setLoading(false)
        }
      } catch (error) {
        console.error("gi");
        console.error(error);
      }
    }
    fetchApi()
  }, [categoryId])

  const handleClick_delete = async () => {
    try {
      const response = await deleteCategoryById(categoryId)
      if (response.status === 200) {
        // Sau khi xoá thành công quay về trang danh sách
        navigate("/admin/categories")
      }
    } catch (error) {
       api.open({
        message: 'Delete Category',
        description: "Xoá không thành công!",
        duration: 2,
      });
    }
  }

  if (isLoading) return <div>Loading...</div>

  return (
    <>
      <div>
        {contextHolder}
        <div className="w-full bg-white p-4 pb-0 sticky top-0 left-0 right-0 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <div className="flex items-center text-sm font-medium gap-x-1">
              <Link className="flex items-center" to={"/admin/categories"}>
                <FiArrowLeftCircle className="mr-2" />
                <h2 >Categories</h2>
                <MdOutlineKeyboardArrowRight className="text-gray-500 text-lg" />
              </Link>
              <Link to={`/admin/categories/${categoryId}`}><h2 className="text-gray-500">Detail</h2></Link>
            </div>
          </div>
          <div className="w-fit px-4 py-2 mt-1 border-b-2 border-orange-500 ">
            Detail
          </div>
        </div>
        <div className="p-4">
          <div className="p-2 bg-white rounded-md text-sm">
            <table className="w-full border-collapse">
              <thead className="text-left">
                <tr className="bg-gray-200">
                  <th className="p-2 w-10"><input type="checkbox" name="" id="" /></th>
                  <th className="p-2 font-medium">Image</th>
                  <th className="p-2 font-medium">Name</th>
                  <th className="p-2 font-medium">Description</th>
                  <th className="p-2 font-medium">Trạng thái</th>
                  <th className="p-2 font-medium text-center">Chỉnh sửa</th>
                  <th className="p-2 font-medium text-center">Xoá</th>
                </tr>
              </thead>
              <tbody>
                <tr className="hover:bg-orange-200 border-b border-gray-100">
                  <td className="p-2">
                    <input type="checkbox" name="" id="" />
                  </td>
                  <td className="p-2">
                    {category.image ? (
                      <img src={category.image} alt={category.name} className="w-12 h-12 object-cover rounded-md border" />
                    ) : (
                      <div className="w-12 h-12 bg-gray-100 flex items-center justify-center text-gray-400">No img</div>
                    )}
                  </td>
                  <td className="p-2">
                    <div className="font-medium">{category.name}</div>
                  </td>
                  <td className="p-2">
                    <div className="max-w-xs">{category.description || "Không có mô tả"}</div>
                  </td>
                  <td className="p-2">
                    <div>{category.isActive ? "Hoạt động" : "Ngừng hoạt động"}</div>
                  </td>
                  <td className="p-2 text-center">
                    <Link className="inline-block" to={`/admin/categories/edit/${categoryId}`}><CiEdit size={24} /></Link>
                  </td>
                  <td className="p-2 text-center">
                    <div onClick={handleClick_delete} className="cursor-pointer text-red-500 flex justify-center"><IoTrashBinOutline size={22} /></div>
                  </td>
                </tr>
                <tr>
                   <td colSpan={7} className="p-4"></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}

export default CategoryDetail;